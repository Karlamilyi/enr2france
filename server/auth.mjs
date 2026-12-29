import { scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { HttpError, hash, token, requireOrigin, readBody, clientIp, escapeHtml as esc, html, redirect } from './http.mjs';
import { transaction } from './db.mjs';
const derive=promisify(scrypt);
const opts={N:32768,r:8,p:1,maxmem:64*1024*1024};
const cookieName=(config)=>config.cookieSecure?'__Host-enr_admin':'enr_admin_dev';
export function parsePasswordHash(value) {
  const match=/^scrypt\$32768\$8\$1\$([a-f0-9]{32})\$([a-f0-9]{128})$/i.exec(value||'');
  if(!match)throw new Error('ADMIN_PASSWORD_HASH absent ou invalide. Lance npm run hash-password.');
  return {salt:Buffer.from(match[1],'hex'),key:Buffer.from(match[2],'hex')};
}
export function createAuth(config,db) {
  const {salt,key}=parsePasswordHash(config.adminHash);
  const fingerprint=hash(config.adminUsername+'\0'+config.adminHash);
  let inFlight=0;
  const sessionFrom=req=>{
    const cookie=String(req.headers.cookie||'').split(';').map(v=>v.trim()).find(v=>v.startsWith(cookieName(config)+'='));
    const raw=cookie?.split('=')[1];
    if(!/^[a-f0-9]{64}$/.test(raw||''))return null;
    const digest=hash(raw);
    const session=db.prepare('SELECT * FROM admin_sessions WHERE token_hash=? AND expires>? AND admin_fingerprint=?').get(digest,Date.now(),fingerprint);
    return session?digest:null;
  };
  const cookie=(value,maxAge)=>cookieName(config)+'='+value+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+maxAge+(config.cookieSecure?'; Secure':'');
  function page(message='') {
    return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Connexion administrateur · ENR 2 FRANCE</title><link rel="stylesheet" href="/admin.css"></head><body class="login"><main class="login-card"><a href="/"><img src="/assets/logo.png" alt="ENR 2 FRANCE" width="210"></a><h1>Espace administrateur</h1><p>Connectez-vous pour consulter les dossiers d’audit.</p>'+(message?'<p role="alert" class="alert">'+esc(message)+'</p>':'')+'<form method="post" action="/api/auth/login"><label>Identifiant<input name="username" autocomplete="username" required maxlength="180"></label><label>Mot de passe<input name="password" type="password" autocomplete="current-password" required maxlength="256"></label><button class="primary" type="submit">Se connecter</button></form><a class="back" href="/">Retour au site</a></main></body></html>';
  }
  return {
    sessionFrom,
    requireAdmin(req){const session=sessionFrom(req);if(!session)throw new HttpError(403,'Accès réservé à l’administrateur.');return session;},
    loginPage(req,res){if(sessionFrom(req))return redirect(res,'/dossiers');html(res,200,page());},
    async login(req,res){
      requireOrigin(req,config);
      if(!String(req.headers['content-type']||'').startsWith('application/x-www-form-urlencoded'))throw new HttpError(415,'Formulaire attendu.');
      const body=new URLSearchParams((await readBody(req,8192)).toString('utf8'));
      const username=body.get('username')||'',password=body.get('password')||'';
      if(username.length>180||password.length>256||!username||!password)return html(res,400,page('Identifiant ou mot de passe incorrect.'));
      const now=Date.now(),ip=hash(clientIp(req,config)+'\0'+fingerprint),cut=now-15*60000;
      const allowed=transaction(db,()=>{
        db.prepare('DELETE FROM login_attempts WHERE created<?').run(cut);
        const ipCount=db.prepare('SELECT COUNT(*) AS n FROM login_attempts WHERE ip_key=? AND created>=?').get(ip,cut).n;
        const global=db.prepare('SELECT COUNT(*) AS n FROM login_attempts WHERE created>=?').get(cut).n;
        if(ipCount>=8||global>=80||inFlight>=3)return false;
        db.prepare('INSERT INTO login_attempts VALUES (?,?)').run(ip,now);return true;
      });
      if(!allowed){res.setHeader('Retry-After','900');return html(res,429,page('Trop de tentatives. Réessayez dans 15 minutes.'));}
      inFlight++;
      let verified;
      try{verified=timingSafeEqual(await derive(password,salt,64,opts),key)&&timingSafeEqual(Buffer.from(hash(username)),Buffer.from(hash(config.adminUsername)));}
      finally{inFlight--;}
      if(!verified)return html(res,401,page('Identifiant ou mot de passe incorrect.'));
      const previous=sessionFrom(req),raw=token(),expiry=now+config.sessionHours*3600e3;
      transaction(db,()=>{
        if(previous)db.prepare('DELETE FROM admin_sessions WHERE token_hash=?').run(previous);
        db.prepare('DELETE FROM admin_sessions WHERE expires<=? OR admin_fingerprint<>?').run(now,fingerprint);
        db.prepare('DELETE FROM login_attempts WHERE ip_key=?').run(ip);
        db.prepare('INSERT INTO admin_sessions VALUES (?,?,?)').run(hash(raw),fingerprint,expiry);
      });
      res.setHeader('Set-Cookie',cookie(raw,Math.floor(config.sessionHours*3600)));
      redirect(res,'/dossiers');
    },
    logout(req,res){
      requireOrigin(req,config);
      const session=sessionFrom(req);
      if(session)db.prepare('DELETE FROM admin_sessions WHERE token_hash=?').run(session);
      res.setHeader('Set-Cookie',cookie('',0));redirect(res,'/connexion');
    },
    cleanup(){db.prepare('DELETE FROM admin_sessions WHERE expires<=? OR admin_fingerprint<>?').run(Date.now(),fingerprint);db.prepare('DELETE FROM login_attempts WHERE created<?').run(Date.now()-15*60000);}
  };
}
