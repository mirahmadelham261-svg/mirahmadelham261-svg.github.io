(function(){
  'use strict';
  var $=function(s){return document.querySelector(s)};
  var lang=$('#language'),snd=$('#snd'),motion=$('#motion'),reduced=$('#reduced');
  var dict=window.ROYAL_I18N||{};
  function tr(key){var l=localStorage.getItem('royal-language')||'ps';return (dict[l]&&dict[l][key])||dict.ps[key]||key;}
  function setLanguage(value){
    var l=dict[value]?value:'ps';localStorage.setItem('royal-language',l);
    document.documentElement.lang=l==='fa'?'fa-AF':l;document.documentElement.dir=l==='en'?'ltr':'rtl';
    var map={home:'home',alpha:'alpha',pray:'pray',surah:'surah',dua:'dua',say:'say',save:'save',set:'set',about:'about'};
    Object.keys(map).forEach(function(id){var b=document.querySelector('.nav-btn[data-s="'+id+'"] b');if(b)b.textContent=tr(map[id]);});
    var active=document.querySelector('.nav-btn.active b');if(active)$('#pn').textContent=active.textContent;
    var crumb=$('.crumb');if(crumb)crumb.childNodes[0].textContent=tr('now')+' ';
    var h=$('#home .intro h1'),p=$('#home .intro p');if(h)h.textContent=tr('welcome');if(p)p.textContent=tr('welcomeSub');
    var th=$('#set .card h2');if(th)th.textContent=tr('themeTitle');
    var pages={alpha:'pageAlpha',pray:'pagePray',surah:'pageSurah',dua:'pageDua',say:'pageSay',save:'pageSave',set:'pageSettings',about:'pageAbout'};
    Object.keys(pages).forEach(function(id){var intro=document.querySelector('#'+id+' .intro');if(!intro)return;var h=intro.querySelector('h1'),p=intro.querySelector('p');if(h)h.textContent=tr(pages[id]);if(p)p.textContent=tr(pages[id]+'Sub')});
    var feats=document.querySelectorAll('.feat-card b');['featurePrayer','featureSurah','featureAlpha','featureDua'].forEach(function(k,i){if(feats[i])feats[i].textContent=tr(k)});
    var themeKeys=['themeEmerald','themeSapphire','themeBurgundy','themeObsidian','themeViolet','themePearl'];document.querySelectorAll('.theme-card b').forEach(function(el,i){if(themeKeys[i])el.textContent=tr(themeKeys[i])});
    document.querySelectorAll('[data-i18n]').forEach(function(el){el.textContent=tr(el.dataset.i18n)});
    var et=$('#exitTitle'),ex=$('#exitText'),st=$('#stayBtn'),qt=$('#quitBtn'),en=$('#exitNote');
    if(et)et.textContent=tr('exitTitle');if(ex)ex.textContent=tr('exitText');if(st)st.textContent=tr('stay');if(qt)qt.textContent=tr('quit');if(en)en.textContent=tr('exitNote');
    if(lang)lang.value=l;
  }
  function setMotion(){var enabled=motion?motion.checked:true;document.documentElement.classList.toggle('motion-off',!enabled);document.documentElement.classList.toggle('reduced-motion',!!(reduced&&reduced.checked));}
  var savedLang=localStorage.getItem('royal-language')||'ps';setLanguage(savedLang);
  if(lang)lang.addEventListener('change',function(){setLanguage(lang.value)});
  if(snd){snd.checked=localStorage.getItem('royal-sound')==='on';snd.addEventListener('change',function(){localStorage.setItem('royal-sound',snd.checked?'on':'off')});}
  if(motion){motion.checked=localStorage.getItem('royal-motion')!=='off';motion.addEventListener('change',function(){localStorage.setItem('royal-motion',motion.checked?'on':'off');setMotion()});}
  if(reduced){reduced.checked=localStorage.getItem('royal-reduced')==='on';reduced.addEventListener('change',function(){localStorage.setItem('royal-reduced',reduced.checked?'on':'off');setMotion()});}
  setMotion();
  /* PWA install prompt */
  var deferred=null,install=$('#installApp');
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;if(install)install.hidden=false;});
  if(install)install.addEventListener('click',async function(){if(!deferred)return;deferred.prompt();await deferred.userChoice;deferred=null;install.hidden=true;});
  if('serviceWorker' in navigator && /^https?:$/.test(location.protocol))window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(err){console.warn('Service worker registration failed',err)});});
  /* Browser-safe exit dialog. Android/browser back opens once; No restores a single guard state. */
  var dialog=$('#exitDialog'),stay=$('#stayBtn'),quit=$('#quitBtn'),backArmed=false;
  function showExit(){if(!dialog)return;dialog.hidden=false;document.body.classList.add('dialog-open');if(stay)stay.focus();}
  function hideExit(){if(dialog)dialog.hidden=true;document.body.classList.remove('dialog-open');}
  if(dialog){dialog.addEventListener('click',function(e){if(e.target===dialog)hideExit()});if(stay)stay.addEventListener('click',function(){hideExit();history.pushState({royalGuard:true},'','#app');backArmed=true;});if(quit)quit.addEventListener('click',function(){var note=$('#exitNote');if(note)note.textContent=document.documentElement.lang==='en'?'Use your browser or device controls to leave this app.':'د وتلو لپاره د براوزر یا موبایل د Back او Home تڼۍ وکاروئ؛ براوزر د اپلیکیشن په زور بندولو اجازه نه ورکوي.';});}
  try{history.replaceState({royalBase:true},'','#app');history.pushState({royalGuard:true},'','#app');backArmed=true;}catch(e){}
  window.addEventListener('popstate',function(){if(!backArmed)return;showExit();backArmed=false;});
  window.addEventListener('keydown',function(e){if(e.key==='Escape'&&dialog&&!dialog.hidden)hideExit();});
})();
