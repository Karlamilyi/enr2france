const menu=document.querySelector('.navtoggle'),nav=document.getElementById('nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Ouvrir le menu');nav.classList.remove('open')}
menu.addEventListener('click',()=>{let open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fermer le menu');nav.classList.add('open')}});nav.querySelectorAll('a').forEach(el=>el.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelectorAll('[data-interest]').forEach(a=>a.addEventListener('click',()=>document.querySelector('select[name="interest"]').value=a.dataset.interest));
document.querySelector('[data-legal]').addEventListener('click',()=>document.getElementById('legal-dialog').showModal());
const supplierBanner=document.querySelector('.supplier-banner');
if(supplierBanner){
  supplierBanner.querySelectorAll('.supplier-track').forEach(track=>{
    const copy=track.querySelector('.supplier-logos').cloneNode(true);
    copy.setAttribute('aria-hidden','true');
    track.append(copy);
  });
  const button=supplierBanner.querySelector('.supplier-motion');
  supplierBanner.classList.add('is-animated');
  button.addEventListener('click',()=>{
    const paused=supplierBanner.classList.toggle('is-paused');
    button.setAttribute('aria-pressed',String(paused));
    button.setAttribute('aria-label',paused?'Reprendre le défilement des fournisseurs':'Mettre en pause le défilement des fournisseurs');
    button.querySelector('.motion-icon').textContent=paused?'▶':'Ⅱ';
    button.querySelector('.motion-label').textContent=paused?'Reprendre':'Pause';
  });
}

const prescriptionBanner=document.querySelector('.prescription-banner');
if(prescriptionBanner){
  const track=prescriptionBanner.querySelector('.prescription-track');
  const copy=track.querySelector('.prescription-message').cloneNode(true);
  copy.setAttribute('aria-hidden','true');
  track.append(copy);
  const control=prescriptionBanner.querySelector('.prescription-control');
  prescriptionBanner.classList.add('is-animated');
  control.addEventListener('click',()=>{
    const paused=prescriptionBanner.classList.toggle('is-paused');
    control.setAttribute('aria-pressed',String(paused));
    control.setAttribute('aria-label',paused?'Reprendre le défilement du bandeau de prescription':'Arrêter le défilement et lire le texte complet');
    control.querySelector('.motion-icon').textContent=paused?'▶':'Ⅱ';
    control.querySelector('.prescription-label').textContent=paused?'Reprendre':'Pause';
  });
}

/* Audit requests and resumable, sequential document upload (50 files total). */
(() => {
  const form=document.getElementById('lead-form');
  const status=document.getElementById('form-status');
  const total=document.getElementById('upload-total');
  const countLabel=document.getElementById('upload-count');
  const capacity=document.getElementById('upload-capacity');
  const feedback=document.getElementById('upload-feedback');
  const progress=document.getElementById('upload-progress');
  const submit=form.querySelector('button[type="submit"]');
  const categories=['electricite','gaz','contrats','autres'];
  const selected=new Map(categories.map(c=>[c,[]]));
  const MAX_FILES=50, MAX_FILE=100000000, MAX_TOTAL=5000000000;
  let busy=false,pending=null;
  function invalidateDraft(){pending=null;if(!busy)submit.textContent='Demander mon audit gratuit';}
  const docs=()=>categories.flatMap(category=>selected.get(category).map(file=>({category,file})));
  const sizeLabel=n=>n>=1e9?(n/1e9).toLocaleString('fr-FR',{maximumFractionDigits:2})+' Go':n>=1e6?(n/1e6).toLocaleString('fr-FR',{maximumFractionDigits:1})+' Mo':n?Math.ceil(n/1000)+' Ko':'0 Mo';
  function message(text,error=false){status.textContent=text;status.classList.toggle('form-status-error',error);status.classList.add('form-status-active');}
  function selectionMessage(text,error=false){feedback.textContent=text;feedback.hidden=!text;feedback.classList.toggle('has-error',error);}
  function render(){
    const all=docs(),bytes=all.reduce((sum,d)=>sum+d.file.size,0);
    for(const category of categories){
      const list=form.querySelector('[data-file-list="'+category+'"]');
      const items=selected.get(category);
      list.replaceChildren();
      form.querySelector('[data-file-count="'+category+'"]').textContent=items.length;
      form.querySelector('[data-clear-category="'+category+'"]').hidden=!items.length;
      for(const [i,file] of items.entries()){
        const li=document.createElement('li'),detail=document.createElement('span'),name=document.createElement('b'),size=document.createElement('small'),remove=document.createElement('button');
        name.textContent=file.name;name.title=file.name;size.textContent=sizeLabel(file.size);
        detail.className='upload-file-detail';detail.append(name,size);
        remove.type='button';remove.textContent='×';remove.className='remove-file';remove.setAttribute('aria-label','Retirer '+file.name);
        remove.disabled=busy;remove.addEventListener('click',()=>{if(busy)return;items.splice(i,1);invalidateDraft();render();selectionMessage('');});
        li.append(detail,remove);list.append(li);
      }
    }
    countLabel.textContent=all.length+' / '+MAX_FILES+' fichiers';
    total.textContent=sizeLabel(bytes)+' / 5 Go';
    capacity.value=all.length;
  }
  function addFiles(category,files){
    if(busy)return;
    const items=selected.get(category);let count=docs().length,bytes=docs().reduce((s,d)=>s+d.file.size,0),added=0;
    const errors=[];
    for(const file of files){
      if(!/\.(pdf|jpg|jpeg|png)$/i.test(file.name)||file.size<=0||file.size>MAX_FILE||file.name.length>240||/[\/\\\x00-\x1f\x7f]/.test(file.name)){errors.push('Fichier non accepté : '+file.name);continue;}
      if(items.some(f=>f.name===file.name&&f.size===file.size&&f.lastModified===file.lastModified)){errors.push('Déjà sélectionné : '+file.name);continue;}
      if(count>=MAX_FILES||bytes+file.size>MAX_TOTAL){errors.push('Limite de 50 fichiers ou de 5 Go atteinte.');break;}
      items.push(file);count++;bytes+=file.size;added++;
    }
    if(added)invalidateDraft();
    render();
    const prefix=added?added+' fichier(s) ajouté(s). ':'';
    selectionMessage(prefix+errors.slice(0,3).join(' · ')+(errors.length>3?' · '+(errors.length-3)+' autre(s) fichier(s) non ajouté(s).':''),errors.length>0);
  }
  for(const input of form.querySelectorAll('input[type="file"]')){
    const zone=input.closest('.drop-zone'),category=input.dataset.category;
    input.addEventListener('change',()=>{addFiles(category,Array.from(input.files));input.value='';});
    for(const event of ['dragenter','dragover'])zone.addEventListener(event,e=>{e.preventDefault();if(!busy){zone.classList.add('is-dragover');if(e.dataTransfer)e.dataTransfer.dropEffect='copy';}});
    zone.addEventListener('dragleave',e=>{if(!zone.contains(e.relatedTarget))zone.classList.remove('is-dragover');});
    zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('is-dragover');if(!busy)addFiles(category,Array.from(e.dataTransfer?.files||[]));});
    form.querySelector('[data-clear-category="'+category+'"]').addEventListener('click',()=>{if(busy)return;selected.set(category,[]);invalidateDraft();render();selectionMessage('Catégorie vidée.');});
  }
  // Prevent a file dropped outside a target from replacing the document in the browser.
  document.addEventListener('dragover',e=>{if(Array.from(e.dataTransfer?.types||[]).includes('Files'))e.preventDefault();});
  document.addEventListener('drop',e=>{if(e.dataTransfer?.files?.length)e.preventDefault();});
  form.addEventListener('input',e=>{if(!busy&&e.target.type!=='file')invalidateDraft();});
  const parse=async res=>{
    const d=await res.json().catch(()=>({}));
    if(!res.ok)throw Object.assign(Error(d.error||'Le serveur ne répond pas correctement.'),{status:res.status,retry:res.status>=500&&res.status!==507});
    return d;
  };
  function sendPart(url,token,blob,onProgress){
    return new Promise((resolve,reject)=>{
      const xhr=new XMLHttpRequest();
      xhr.open('PUT',url);xhr.setRequestHeader('X-Upload-Token',token);xhr.setRequestHeader('Content-Type','application/octet-stream');xhr.timeout=240000;
      xhr.upload.onprogress=e=>onProgress(e.loaded);
      xhr.onload=()=>{let data={};try{data=JSON.parse(xhr.responseText);}catch{}if(xhr.status>=200&&xhr.status<300)resolve(data);else reject(Object.assign(Error(data.error||'Échec du transfert d’un fichier.'),{status:xhr.status,retry:xhr.status>=500&&xhr.status!==507}));};
      xhr.onerror=xhr.ontimeout=()=>reject(Object.assign(Error('Connexion interrompue pendant le transfert.'),{retry:true}));
      xhr.send(blob);
    });
  }
  async function retryPart(url,token,blob,onProgress){
    for(let i=0;;i++){try{return await sendPart(url,token,blob,onProgress);}catch(e){if(i>=2||!e.retry)throw e;await new Promise(r=>setTimeout(r,700*2**i));}}
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(busy||!form.reportValidity())return;
    const fd=new FormData(form),all=docs();
    const payload={name:fd.get('name'),org:fd.get('org'),email:fd.get('email'),phone:fd.get('phone'),interest:fd.get('interest'),message:fd.get('message'),consent:fd.get('consent')==='on',files:all.map(({category,file})=>({category,name:file.name,size:file.size}))};
    const controls=[...form.querySelectorAll('input,select,textarea,button:not([data-privacy])')];
    busy=true;controls.forEach(el=>el.disabled=true);form.setAttribute('aria-busy','true');submit.textContent='Envoi en cours…';
    progress.hidden=false;progress.value=0;message(pending?'Reprise du transfert…':'Préparation de votre dossier…');
    try{
      if(!pending){
        const started=await parse(await fetch('/api/audit/start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}));
        pending={started,offsets:all.map(()=>0)};
      }
      const {started,offsets}=pending,aggregate=all.reduce((sum,d)=>sum+d.file.size,0);
      let sent=offsets.reduce((sum,n)=>sum+n,0);
      for(let i=0;i<all.length;i++){
        const f=all[i].file;
        for(let off=offsets[i],part=Math.floor(off/started.partSize)+1;off<f.size;off+=started.partSize,part++){
          const blob=f.slice(off,off+started.partSize);
          const update=loaded=>{
            progress.value=aggregate?Math.min(99,Math.floor((sent+loaded)/aggregate*100)):0;
            message('Envoi : '+progress.value+' % — '+f.name+' ('+(i+1)+'/'+all.length+')');
          };
          await retryPart('/api/audit/'+started.id+'/file/'+started.files[i].id+'/'+part,started.token,blob,update);
          offsets[i]+=blob.size;sent+=blob.size;update(0);
        }
      }
      message('Validation de votre dossier…');
      const result=await parse(await fetch('/api/audit/'+started.id+'/finish',{method:'POST',headers:{'X-Upload-Token':started.token}}));
      progress.value=100;pending=null;form.reset();for(const category of categories)selected.set(category,[]);
      selectionMessage('');message('Demande reçue. Merci ! Notre équipe prendra connaissance de votre dossier. Référence : '+result.reference);
    }catch(error){
      if(error.status===403)pending=null;
      message((error.message||'L’envoi n’a pas abouti.')+' '+(pending?'Cliquez de nouveau sur le bouton pour reprendre le transfert, sans modifier la demande.':'Votre demande n’a pas été confirmée. Réessayez ou contactez-nous.'),true);
    }
    finally{busy=false;controls.forEach(el=>el.disabled=false);form.removeAttribute('aria-busy');submit.textContent=pending?'Reprendre l’envoi':'Demander mon audit gratuit';render();}
  });
  document.querySelectorAll('[data-privacy]').forEach(button=>button.addEventListener('click',()=>{
    const legal=document.getElementById('legal-dialog');if(legal.open)legal.close();
    document.getElementById('privacy-dialog').showModal();
  }));
  render();
})();
