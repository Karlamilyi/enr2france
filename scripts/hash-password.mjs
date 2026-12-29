import {randomBytes,scryptSync} from 'node:crypto';
import {readFileSync} from 'node:fs';
// Read password from stdin, not a command argument or env; see README for hidden prompt.
const password=readFileSync(0,'utf8').replace(/\r?\n$/,'');
if(password.length<16||password.length>256){console.error('Choisis un mot de passe de 16 à 256 caractères, unique.');process.exit(1);}
const salt=randomBytes(16),key=scryptSync(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024});
console.log('scrypt$32768$8$1$'+salt.toString('hex')+'$'+key.toString('hex'));
