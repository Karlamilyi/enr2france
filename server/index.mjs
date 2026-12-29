import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {resolve,dirname,join,extname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {pipeline} from 'node:stream/promises';
import {initDb} from './db.mjs';
import {createAuth,parsePasswordHash} from './auth.mjs';
import {createAudit} from './audit.mjs';
import {HttpError,securityHeaders,json} from './http.mjs';
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..'),PUBLIC=join(ROOT,'public');
const TYPES={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon'};
function number(value,fallback,min,max,name){const n=value===undefined||value===''?fallback:Number(value);if(!Number.isSafeInteger(n)||n<min||n>max)throw new Error(name+' invalide.');return n;}
export function configFromEnv(env){
  const raw=String(env.PUBLIC_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
  if(!raw.length)throw new Error('PUBLIC_ORIGINS doit contenir au moins une origine.');
  const origins=new Set(raw.map(x=>{const url=new URL(x);if(url.origin!==x||!['https:','http:'].includes(url.protocol))throw new Error('PUBLIC_ORIGINS : origines exactes sans slash final.');return url.origin;}));
  const cookieSecure=env.COOKIE_SECURE!=='false';
  if([...origins].some(x=>x.startsWith('http:')&&!/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(x)))throw new Error('HTTP uniquement autorisé en développement local.');
  if(!cookieSecure&&[...origins].some(x=>x.startsWith('https:')))throw new Error('COOKIE_SECURE doit être true pour HTTPS.');
  const adminUsername=String(env.ADMIN_USERNAME||'').trim(),adminHash=String(env.ADMIN_PASSWORD_HASH||'');
  if(!adminUsername||adminUsername.length>180)throw new Error('ADMIN_USERNAME invalide.');
  parsePasswordHash(adminHash);
  const dataDir=resolve(env.DATA_DIR||join(ROOT,'data'));
  return {origins,hosts:new Set([...origins].map(x=>new URL(x).host.toLowerCase())),cookieSecure,adminUsername,adminHash,dataDir,trustProxy:env.TRUST_APACHE_PROXY==='true',
    port:number(env.PORT,10000,1,65535,'PORT'),sessionHours:number(env.SESSION_HOURS,8,1,24,'SESSION_HOURS'),
    quotaBytes:number(env.STORAGE_QUOTA_BYTES,20_000_000_000,100_000_000,Number.MAX_SAFE_INTEGER,'STORAGE_QUOTA_BYTES'),
    minFreeBytes:number(env.MIN_FREE_BYTES,2_000_000_000,0,Number.MAX_SAFE_INTEGER,'MIN_FREE_BYTES')};
}
async function serveStatic(req,res,path){
  if(path==='/')path='/index.html';
  // Intentionally allow only named public assets. No path for .env, database or stored files.
  if(!/^\/(?:index\.html|style\.css|script\.js|admin\.css|admin\.js|favicon\.svg|assets\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_.-]+)$/.test(path))return false;
  const full=join(PUBLIC,path),type=TYPES[extname(full).toLowerCase()];
  if(!type)return false;
  let s;try{s=await stat(full);}catch{return false;}
  if(!s.isFile())return false;
  res.setHeader('Cache-Control',path==='/index.html'?'no-cache':path.startsWith('/assets/')?'public, max-age=86400':'public, max-age=3600');
  res.writeHead(200,{'Content-Type':type,'Content-Length':String(s.size),'Last-Modified':s.mtime.toUTCString()});
  if(req.method==='HEAD'){res.end();return true;}
  try{await pipeline(createReadStream(full),res);}catch{if(!res.destroyed)res.destroy();}
  return true;
}
export function createApp(config){
  const {db,uploads}=initDb(config.dataDir,PUBLIC);
  const auth=createAuth(config,db),audit=createAudit(config,db,uploads,auth);
  let cleanupRunning=false;
  async function cleanup(){if(cleanupRunning)return;cleanupRunning=true;try{auth.cleanup();await audit.cleanup();}catch{console.warn('Nettoyage périodique à réessayer.');}finally{cleanupRunning=false;}}
  const timer=setInterval(cleanup,10*60000);timer.unref();void cleanup();
  const server=createServer(async(req,res)=>{
    securityHeaders(res,config.cookieSecure);
    try{
      const host=String(req.headers.host||'').toLowerCase();
      if(!config.hosts.has(host))throw new HttpError(421,'Hôte non autorisé.');
      if(!req.url?.startsWith('/')||req.url.startsWith('//'))throw new HttpError(400,'Requête invalide.');
      const url=new URL(req.url,'http://localhost'),path=url.pathname,method=req.method;
      if(path==='/healthz'&&method==='GET')return json(res,200,{status:'ok'});
      if(path==='/connexion'&&method==='GET')return auth.loginPage(req,res);
      if(path==='/api/auth/login'&&method==='POST')return await auth.login(req,res);
      if(path==='/api/auth/logout'&&method==='POST')return auth.logout(req,res);
      if(path==='/api/audit/start'&&method==='POST')return await audit.start(req,res);
      let match=path.match(/^\/api\/audit\/([a-f0-9-]+)\/file\/([a-f0-9-]+)\/(\d+)$/i);
      if(match&&method==='PUT')return await audit.part(req,res,match[1],match[2],Number(match[3]));
      match=path.match(/^\/api\/audit\/([a-f0-9-]+)\/finish$/i);
      if(match&&method==='POST')return await audit.finish(req,res,match[1]);
      if(path==='/dossiers'&&method==='GET')return audit.admin(req,res,url);
      match=path.match(/^\/dossiers\/fichier\/([a-f0-9-]+)$/i);
      if(match&&method==='GET')return await audit.download(req,res,match[1]);
      match=path.match(/^\/dossiers\/supprimer\/([a-f0-9-]+)$/i);
      if(match&&method==='POST')return await audit.delete(req,res,match[1]);
      if((method==='GET'||method==='HEAD')&&await serveStatic(req,res,path))return;
      throw new HttpError(404,'Page introuvable.');
    }catch(error){
      if(!req.complete&&!req.destroyed)req.resume();
      if(res.headersSent||res.destroyed)return;
      if(error instanceof HttpError)return json(res,error.status,{error:error.message});
      // Avoid recording customer names, tokens, file contents or request bodies.
      console.error('Erreur serveur:',error?.code||error?.name||'unknown');
      json(res,503,{error:'Service temporairement indisponible. Réessayez ou contactez-nous.'});
    }
  });
  server.requestTimeout=240000;server.headersTimeout=15000;server.keepAliveTimeout=5000;
  server.maxHeadersCount=60;server.maxConnections=150;
  server.once('close',()=>{clearInterval(timer);db.close();});
  return server;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  process.umask(0o077);
  try{
    const config=configFromEnv(process.env),server=createApp(config);
    server.listen(config.port,'127.0.0.1',()=>console.log('ENR 2 FRANCE écoute sur 127.0.0.1:'+config.port));
    server.on('error',error=>{console.error('Impossible de démarrer:',error.code||error.message);process.exit(1);});
    for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{server.close(()=>process.exit(0));setTimeout(()=>process.exit(1),30000).unref();});
  }catch(error){console.error('Configuration invalide:',error.message);process.exit(1);}
}
