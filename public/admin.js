for(const form of document.querySelectorAll('.delete-form')){
  form.addEventListener('submit',e=>{if(!confirm('Supprimer définitivement cette demande et toutes ses pièces jointes ?'))e.preventDefault();});
}
