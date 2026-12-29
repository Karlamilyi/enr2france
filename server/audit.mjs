import {randomUUID} from 'node:crypto';
import {createReadStream, statfsSync} from 'node:fs';
import {open,stat,unlink} from 'node:fs/promises';
import {join} from 'node:path';
import {pipeline} from 'node:stream/promises';
import {HttpError,hash,token,uuid,field,requireOrigin,readJson,readBody,clientIp,fmtSize,escapeHtml as esc,json,html,redirect} from './http.mjs';
import {transaction} from './db.mjs';

export const MAX_FILES=50, MAX_FILE=100_000_000, PART=10_000_000, MAX_TOTAL=MAX_FILES*MAX_FILE;
const TTL=24*3600e3;
const CATS={electricite:'Factures électricité',gaz:'Factures gaz',contrats:'Contrats fournisseur',autres:'Autres documents'};
const MIME={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png'};
function magic(buffer,mime){
  if(mime==='application/pdf')return buffer.subarray(0,5).toString() === '%PDF-';
  if(mime==='image/jpeg')return buffer[0]===255&&buffer[1]===216&&buffer[2]===255;
  return [137,80,78,71,13,10,26,10].every((v,i)=>buffer[i]===v);
}
function capacity(uploads){const st=statfsSync(uploads,{bigint:true});return st.bavail*st.bsize;}
function dataPath(uploads,id){if(!uuid(id))throw new Error('Invalid internal file ID');return join(uploads,id+'.bin');}
const date=n=>new Date(n).toLocaleString('fr-FR',{timeZone:'Europe/Paris'});
const basePage=(title,body)=>'<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(title)+' · ENR 2 FRANCE</title><link rel="stylesheet" href="/admin.css"><script defer src="/admin.js"></script></head><body><main class="dashboard">'+body+'</main></body></html>';

export function createAudit(config,db,uploads,auth){
  const locks=new Set();let activeChunks=0;
  // A single Node process owns the database and storage. Locks serialize mutations per dossier.
  async function locked(id,operation){
    if(locks.has(id))throw new HttpError(409,'Une opération est déjà en cours pour ce dossier.');
    locks.add(id);try{return await operation();}finally{locks.delete(id);}
  }
  const getRequest=id=>db.prepare('SELECT * FROM audit_requests WHERE id=?').get(id);
  const files=id=>db.prepare('SELECT * FROM audit_files WHERE request_id=? ORDER BY rowid').all(id);
  function authorize(req,id){
    const raw=req.headers['x-upload-token'];
    if(!uuid(id)||typeof raw!=='string'||!/^[a-f0-9]{64}$/.test(raw))throw new HttpError(403,'Dépôt non autorisé.');
    const row=db.prepare('SELECT * FROM audit_requests WHERE id=? AND token_hash=?').get(id,hash(raw));
    if(!row||row.created<=Date.now()-TTL)throw new HttpError(403,'Dépôt expiré ou non autorisé.');
    return row;
  }
  async function remove(id){
    await locked(id,async()=>{
      if(!getRequest(id))return;
      db.prepare("UPDATE audit_requests SET state='deleting' WHERE id=?").run(id);
      // Mark before deleting; failed removals get retried by cleanup.
      for(const f of files(id)){try{await unlink(dataPath(uploads,f.id));}catch(e){if(e.code!=='ENOENT')throw e;}}
      db.prepare('DELETE FROM audit_requests WHERE id=?').run(id);
    });
  }
  async function cleanup(){
    const stale=db.prepare("SELECT id FROM audit_requests WHERE (state='pending' AND created<?) OR state='deleting' ORDER BY created LIMIT 100").all(Date.now()-TTL);
    for(const row of stale){if(!locks.has(row.id))try{await remove(row.id);}catch{console.warn('Nettoyage à réessayer pour un dossier.');}}
  }
  async function start(req,res){
    requireOrigin(req,config);
    const d=await readJson(req);
    if(!d||typeof d!=='object'||Array.isArray(d))throw new HttpError(400,'Données du formulaire invalides.');
    const name=field(d.name,180,2),org=field(d.org,180,2),email=field(d.email,254,5),phone=field(d.phone??'',80),interest=field(d.interest,120,1),message=field(d.message,5000,3);
    if(!name||!org||!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||phone===null||!interest||!message||d.consent!==true)throw new HttpError(400,'Complétez les champs obligatoires et acceptez le traitement de votre demande.');
    if(!Array.isArray(d.files)||d.files.length>MAX_FILES)throw new HttpError(400,'50 fichiers maximum par demande.');
    const descriptor=[];let total=0;
    for(const f of d.files){
      if(!f||typeof f!=='object'||Array.isArray(f))throw new HttpError(400,'Descripteur de fichier invalide.');
      const category=field(f.category,30),name=field(f.name,240,1),size=f.size,ext=name?.split('.').pop()?.toLowerCase();
      if(!category||!Object.hasOwn(CATS,category)||!name||/[\/\\\x00-\x1f\x7f]/.test(name)||!Object.hasOwn(MIME,ext||'')||!Number.isSafeInteger(size)||size<=0||size>MAX_FILE)throw new HttpError(400,'PDF, JPG ou PNG ; 100 Mo maximum par fichier.');
      total+=size;
      if(total>MAX_TOTAL)throw new HttpError(400,'5 Go maximum par demande.');
      descriptor.push({id:randomUUID(),category,name,size,mime:MIME[ext]});
    }
    const now=Date.now(),origin=hash(clientIp(req,config)+'\0'+config.adminHash),id=randomUUID(),raw=token();
    transaction(db,()=>{
      const count=db.prepare('SELECT COUNT(*) AS n FROM audit_requests WHERE origin_key=? AND created>?').get(origin,now-3600e3).n;
      const global=db.prepare('SELECT COUNT(*) AS n FROM audit_requests WHERE created>?').get(now-3600e3).n;
      if(count>=15||global>=200)throw new HttpError(429,'Trop de demandes récentes. Réessayez plus tard.');
      const reserved=db.prepare('SELECT COALESCE(SUM(size),0) AS n FROM audit_files').get().n;
      if(reserved+total>config.quotaBytes)throw new HttpError(507,'Le stockage est momentanément saturé. Contactez notre équipe.');
      // Pending files reserve their remaining bytes, so simultaneous dossiers cannot overbook disk.
      const remaining=db.prepare(`SELECT COALESCE(SUM(f.size-COALESCE(p.received,0)),0) AS n FROM audit_files f JOIN audit_requests a ON a.id=f.request_id LEFT JOIN (SELECT file_id,SUM(bytes) received FROM audit_parts GROUP BY file_id) p ON p.file_id=f.id WHERE a.state='pending'`).get().n;
      if(capacity(uploads)<BigInt(remaining)+BigInt(total)+BigInt(config.minFreeBytes))throw new HttpError(507,'Espace de stockage insuffisant. Contactez notre équipe.');
      db.prepare('INSERT INTO audit_requests (id,token_hash,name,org,email,phone,interest,message,state,created,origin_key,consent_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)').run(id,hash(raw),name,org,email,phone,interest,message,'pending',now,origin,now);
      const insert=db.prepare('INSERT INTO audit_files (id,request_id,category,name,size,mime) VALUES (?,?,?,?,?,?)');
      for(const f of descriptor)insert.run(f.id,id,f.category,f.name,f.size,f.mime);
    });
    json(res,201,{id,token:raw,partSize:PART,files:descriptor.map(f=>({id:f.id}))});
  }
  async function part(req,res,id,fileId,partNo){
    requireOrigin(req,config);
    if(!uuid(fileId)||!Number.isSafeInteger(partNo)||partNo<1)throw new HttpError(400,'Segment invalide.');
    if(activeChunks>=6){req.resume();throw new HttpError(503,'Transferts momentanément saturés. Réessayez.');}
    activeChunks++;
    try{await locked(id,async()=>{
      const a=authorize(req,id);
      if(a.state!=='pending')throw new HttpError(409,'Dossier déjà finalisé ou indisponible.');
      const f=db.prepare('SELECT * FROM audit_files WHERE id=? AND request_id=?').get(fileId,id);
      if(!f)throw new HttpError(404,'Fichier inconnu.');
      const count=Math.ceil(f.size/PART),expected=partNo===count?f.size-(count-1)*PART:PART;
      if(partNo>count)throw new HttpError(400,'Segment invalide.');
      if(String(req.headers['content-type']||'').split(';')[0]!=='application/octet-stream')throw new HttpError(415,'Segment binaire attendu.');
      const previous=db.prepare('SELECT * FROM audit_parts WHERE file_id=? AND part=?').get(fileId,partNo);
      const last=db.prepare('SELECT COALESCE(MAX(part),0) AS n FROM audit_parts WHERE file_id=?').get(fileId).n;
      if(!previous&&partNo!==last+1)throw new HttpError(409,'Les segments doivent être envoyés dans l’ordre.');
      const content=await readBody(req,expected);
      if(content.length!==expected)throw new HttpError(400,'Taille du segment incorrecte.');
      if(partNo===1&&!magic(content,f.mime))throw new HttpError(400,'Le contenu du fichier ne correspond pas au format annoncé.');
      const digest=hash(content);
      if(previous){
        if(previous.digest!==digest)throw new HttpError(409,'Un segment déjà reçu ne peut être modifié.');
        return json(res,200,{ok:true});
      }
      if(capacity(uploads)<BigInt(config.minFreeBytes)+BigInt(content.length))throw new HttpError(507,'Stockage momentanément saturé.');
      const path=dataPath(uploads,fileId);
      let handle;
      try{
        try{handle=await open(path,'r+');}catch(e){if(e.code!=='ENOENT')throw e;handle=await open(path,'wx+',0o600);}
        let written=0;
        while(written<content.length){const result=await handle.write(content,written,content.length-written,(partNo-1)*PART+written);if(!result.bytesWritten)throw new Error('Écriture incomplète');written+=result.bytesWritten;}
        await handle.sync();
      }finally{if(handle)await handle.close();}
      db.prepare('INSERT INTO audit_parts VALUES (?,?,?,?)').run(fileId,partNo,content.length,digest);
      json(res,200,{ok:true});
    });}finally{activeChunks--;}
  }
  async function finish(req,res,id){
    requireOrigin(req,config);
    await locked(id,async()=>{
      const a=authorize(req,id);
      if(a.state==='submitted')return json(res,200,{ok:true,reference:id});
      if(a.state!=='pending')throw new HttpError(409,'Dossier indisponible.');
      for(const f of files(id)){
        const parts=db.prepare('SELECT part,bytes FROM audit_parts WHERE file_id=? ORDER BY part').all(f.id);
        const expected=Math.ceil(f.size/PART);
        if(parts.length!==expected||parts.some((p,i)=>p.part!==i+1||p.bytes!==(i===expected-1?f.size-i*PART:PART)))throw new HttpError(409,'Des documents sont encore incomplets.');
        let s;try{s=await stat(dataPath(uploads,f.id));}catch{throw new HttpError(409,'Document incomplet.');}
        if(!s.isFile()||s.size!==f.size)throw new HttpError(409,'Document incomplet.');
      }
      db.prepare("UPDATE audit_requests SET state='submitted',submitted=? WHERE id=?").run(Date.now(),id);
      json(res,200,{ok:true,reference:id});
    });
  }
  function admin(req,res,url){
    if(!auth.sessionFrom(req))return redirect(res,'/connexion');
    const page=Math.max(0,Math.min(10000,Number.parseInt(url.searchParams.get('page')||'0',10)||0)),limit=30;
    const rows=db.prepare("SELECT * FROM audit_requests WHERE state='submitted' ORDER BY submitted DESC LIMIT ? OFFSET ?").all(limit,page*limit);
    const total=db.prepare("SELECT COUNT(*) AS n FROM audit_requests WHERE state='submitted'").get().n;
    let markup='<header class="admin-header"><a href="/"><img src="/assets/logo.png" width="210" alt="ENR 2 FRANCE"></a><form method="post" action="/api/auth/logout"><button class="secondary" type="submit">Se déconnecter</button></form></header><section class="admin-lead"><div><p class="eyebrow">ESPACE ADMINISTRATEUR</p><h1>Dossiers d’audit reçus</h1><p>'+total+' dossier(s) confirmé(s). Les documents ne sont pas publics.</p></div><a class="back" href="/">Retour au site</a></section>';
    if(!rows.length)markup+='<p class="empty">Aucun dossier sur cette page.</p>';
    for(const d of rows){
      const fs=files(d.id);
      markup+='<details class="dossier"><summary><span><b>'+esc(d.org)+'</b><small>'+esc(d.name)+' · '+esc(date(d.submitted))+'</small></span><span class="count">'+fs.length+' document(s)</span></summary><div class="dossier-body"><p><b>Référence :</b> '+esc(d.id)+'</p><p><b>E-mail :</b> <a href="mailto:'+esc(d.email)+'">'+esc(d.email)+'</a> · <b>Téléphone :</b> '+esc(d.phone||'Non renseigné')+'</p><p><b>Besoin :</b> '+esc(d.interest)+'</p><p><b>Message :</b></p><p class="message">'+esc(d.message)+'</p><h2>Pièces jointes</h2>';
      if(!fs.length)markup+='<p>Aucun document transmis.</p>';
      for(const cat of Object.keys(CATS)){
        const group=fs.filter(f=>f.category===cat);
        if(!group.length)continue;
        markup+='<h3>'+esc(CATS[cat])+' ('+group.length+')</h3><ul class="files">';
        for(const f of group)markup+='<li><span>'+esc(f.name)+' <small>'+esc(fmtSize(f.size))+'</small></span><a href="/dossiers/fichier/'+esc(f.id)+'" download>Télécharger</a></li>';
        markup+='</ul>';
      }
      markup+='<form class="delete-form" method="post" action="/dossiers/supprimer/'+esc(d.id)+'"><button class="danger" type="submit">Supprimer définitivement</button></form></div></details>';
    }
    markup+='<nav class="pagination" aria-label="Pagination">'+(page>0?'<a href="/dossiers?page='+(page-1)+'">Précédent</a>':'')+'<span>Page '+(page+1)+'</span>'+(total>(page+1)*limit?'<a href="/dossiers?page='+(page+1)+'">Suivant</a>':'')+'</nav>';
    html(res,200,basePage('Dossiers d’audit',markup));
  }
  async function download(req,res,id){
    auth.requireAdmin(req);
    if(!uuid(id))throw new HttpError(404,'Fichier inconnu.');
    const f=db.prepare("SELECT f.* FROM audit_files f JOIN audit_requests a ON a.id=f.request_id WHERE f.id=? AND a.state='submitted'").get(id);
    if(!f)throw new HttpError(404,'Fichier inconnu.');
    const path=dataPath(uploads,id);
    let s;try{s=await stat(path);}catch{throw new HttpError(404,'Fichier introuvable.');}
    if(!s.isFile()||s.size!==f.size)throw new HttpError(404,'Fichier indisponible.');
    const filename=encodeURIComponent(f.name).replace(/['()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
    res.writeHead(200,{'Content-Type':'application/octet-stream','Content-Length':String(f.size),'Content-Disposition':"attachment; filename*=UTF-8''"+filename});
    try{await pipeline(createReadStream(path),res);}catch{if(!res.destroyed)res.destroy();}
  }
  return {start,part,finish,admin,download,cleanup,async delete(req,res,id){
    auth.requireAdmin(req);requireOrigin(req,config);
    if(!uuid(id)||!getRequest(id))throw new HttpError(404,'Dossier inconnu.');
    await remove(id);redirect(res,'/dossiers');
  }};
}
