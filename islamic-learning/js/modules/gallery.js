(function(){
  var modal=document.getElementById('photoLightbox'),img=document.getElementById('lightboxImage'),caption=document.getElementById('lightboxCaption'),close=document.getElementById('closePhoto');
  if(!modal||!img)return;
  document.querySelectorAll('.member img').forEach(function(photo){photo.tabIndex=0;photo.setAttribute('role','button');photo.setAttribute('aria-label','Open '+photo.alt);function open(){img.src=photo.src;img.alt=photo.alt;caption.textContent=photo.alt;modal.hidden=false;document.body.classList.add('dialog-open');close.focus();}photo.addEventListener('click',open);photo.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});
  function shut(){modal.hidden=true;img.removeAttribute('src');document.body.classList.remove('dialog-open');}
  close.addEventListener('click',shut);modal.addEventListener('click',function(e){if(e.target===modal)shut();});window.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)shut();});
})();
