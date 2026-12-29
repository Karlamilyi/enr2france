import { createHash, randomBytes } from 'node:crypto';
import { isIP } from 'node:net';

export class HttpError extends Error {
  constructor(status, message) {super(message); this.status=status;}
}
export const hash = value => createHash('sha256').update(value).digest('hex');
export const token = () => randomBytes(32).toString('hex');
export const uuid = value => typeof value==='string' && /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(value);
export const escapeHtml = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const fmtSize = n => n>=1e9 ? (n/1e9).toLocaleString('fr-FR',{maximumFractionDigits:2})+' Go' : n>=1e6 ? (n/1e6).toLocaleString('fr-FR',{maximumFractionDigits:1})+' Mo' : Math.ceil(n/1000)+' Ko';
export const clientIp = (req, config) => {
  const trusted = config.trustProxy && (req.socket.remoteAddress==='127.0.0.1' || req.socket.remoteAddress==='::ffff:127.0.0.1');
  const forwarded = req.headers['x-real-ip'];
  return trusted && typeof forwarded==='string' && isIP(forwarded) ? forwarded : req.socket.remoteAddress || 'unknown';
};
export function securityHeaders(res,secure) {
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');
  res.setHeader('Content-Security-Policy',"default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; form-action 'self'; font-src 'self'");
  res.setHeader('Cache-Control','no-store');
  if(secure)res.setHeader('Strict-Transport-Security','max-age=31536000');
}
export function json(res,status,body) {
  const data=JSON.stringify(body);
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Content-Length':Buffer.byteLength(data)});
  res.end(data);
}
export function html(res,status,body) {
  res.writeHead(status,{'Content-Type':'text/html; charset=utf-8','Content-Length':Buffer.byteLength(body)});
  res.end(body);
}
export function redirect(res,url) {res.writeHead(303,{'Location':url});res.end();}
export function requireOrigin(req,config) {
  const origin=req.headers.origin;
  if (typeof origin!=='string' || !config.origins.has(origin) || new URL(origin).host.toLowerCase()!==String(req.headers.host).toLowerCase()) {
    throw new HttpError(403,'Origine non autorisée.');
  }
}
export async function readBody(req,limit) {
  const contentLength=req.headers['content-length'];
  if (contentLength!==undefined && (!/^\d+$/.test(contentLength)||Number(contentLength)>limit)) {
    req.resume();throw new HttpError(413,'Requête trop volumineuse.');
  }
  const chunks=[];let total=0;
  // Do not destroy the connection on overflow; stop keeping bytes and drain it.
  for await (const chunk of req) {
    total+=chunk.length;
    if(total>limit){req.destroy();throw new HttpError(413,'Requête trop volumineuse.');}
    chunks.push(chunk);
  }
  return Buffer.concat(chunks,total);
}
export async function readJson(req,limit=131072) {
  if(!String(req.headers['content-type']||'').toLowerCase().startsWith('application/json'))throw new HttpError(415,'JSON attendu.');
  const body=await readBody(req,limit);
  try{return JSON.parse(body.toString('utf8'));}catch{throw new HttpError(400,'JSON invalide.');}
}
export const field = (v,max,min=0) => typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max?v.trim():null;
