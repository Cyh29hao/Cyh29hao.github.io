(() => {
  'use strict';
  const dialog=document.getElementById('journey');
  if(!dialog||typeof dialog.showModal!=='function'||getComputedStyle(dialog).getPropertyValue('--journey-ready').trim()!=='1')return;
  const $=id=>document.getElementById(id),copy=JSON.parse($('journeyData').textContent),scenes=[...dialog.querySelectorAll('.j-scene')],reading=$('journeyReading'),replay=$('journeyReplay');
  const key='portfolio-intro-seen-v1',allowed=['ai-hardware','embedded','software','modeling'];
  const stored=(name)=>{try{return localStorage.getItem(name)}catch{return null}};
  const remember=()=>{try{localStorage.setItem(key,'1')}catch{}};
  let current=0,language=document.documentElement.lang.startsWith('en')?'en':'zh',quiet=matchMedia('(prefers-reduced-motion:reduce)').matches,opener=null,pointVariant=false,clockStep=0,mine=false;
  const t=k=>copy[language][k];
  function scrollHint(){if(!dialog.open)return;const more=reading.scrollHeight-reading.clientHeight-reading.scrollTop>8;$('jScrollHint').textContent=t(more?'hintMore':'hintEnd');$('jPageName').textContent=more&&innerWidth<=760?t('hintMoreShort'):t(`s${current}.name`)}
  function renderLanguage(){
    language=document.documentElement.lang.startsWith('en')?'en':'zh';
    dialog.querySelectorAll('[data-j-copy]').forEach(e=>e.innerHTML=t(e.dataset.jCopy));
    dialog.querySelectorAll('[data-j-alt]').forEach(e=>e.alt=t(e.dataset.jAlt));
    dialog.querySelectorAll('.j-image-failed .j-shot-caption').forEach(e=>e.textContent=t('imageUnavailable'));
    scenes.forEach((s,i)=>s.setAttribute('aria-label',t(`s${i}.name`)));
    dialog.querySelectorAll('.j-dots button').forEach((b,i)=>b.setAttribute('aria-label',`${i+1}. ${t(`s${i}.name`)}`));
    $('jPageName').textContent=t(`s${current}.name`);$('jLanguage').textContent=language==='zh'?'EN':'中';$('jLanguage').setAttribute('aria-label',t('language'));
    $('jPrevious').setAttribute('aria-label',t('previous'));$('jNext').setAttribute('aria-label',t(current===8?'finish':'next'));
    $('jSkip').setAttribute('aria-label',language==='zh'?'跳过开场，进入主页':'Skip intro and enter the homepage');
    replay.textContent=t('replay');$('jMine').setAttribute('aria-label',t('s4.demo'));updateMotion();renderPoint();renderClock();renderMine();scrollHint();
  }
  function go(n,focus=true){
    current=Math.max(0,Math.min(n,8));
    scenes.forEach((s,i)=>s.hidden=i!==current);dialog.dataset.palette=scenes[current].dataset.palette;
    $('jNumber').textContent=String(current+1).padStart(2,'0');$('jPageName').textContent=t(`s${current}.name`);$('jProgress').style.width=`${(current+1)/9*100}%`;
    $('jPrevious').disabled=current===0;$('jNext').textContent=current===8?'↗':'→';$('jNext').setAttribute('aria-label',t(current===8?'finish':'next'));
    dialog.querySelectorAll('.j-dots button').forEach((b,i)=>{if(i===current)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    reading.scrollTo({top:0,behavior:'instant'});if(focus)reading.focus({preventScroll:true});$('jAnnouncement').textContent=`${current+1} / 9 · ${t(`s${current}.name`)}`;requestAnimationFrame(scrollHint);
  }
  function setURL(target,area){try{const url=new URL(location.href);url.searchParams.set('intro','0');if(area)url.searchParams.set('area',area);else url.searchParams.delete('area');url.hash=target;history.replaceState(null,'',url)}catch{}}
  function selectArea(area){if(!allowed.includes(area))return;const b=document.querySelector(`.filter-button[data-filter="${area}"]`);b?.click()}
  function enter(area='',target='#top'){
    remember();if(dialog.open)dialog.close();document.documentElement.classList.remove('journey-active');document.body.style.overflow='';
    selectArea(area);setURL(target,area);
    requestAnimationFrame(()=>{const block=document.querySelector(target),heading=block?.querySelector('h1,h2')||block;if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true})}block?.scrollIntoView({block:'start',behavior:'instant'})});
  }
  function open(){opener=document.activeElement;renderLanguage();go(0,false);dialog.showModal();document.documentElement.classList.add('journey-active');document.body.style.overflow='hidden';reading.focus({preventScroll:true});requestAnimationFrame(scrollHint)}
  function updateMotion(){dialog.dataset.quiet=String(quiet);$('jMotion').setAttribute('aria-pressed',String(quiet));$('jMotion').setAttribute('aria-label',t(quiet?'restoreMotion':'motion'));$('jMotion').textContent=quiet?'▷':'Ⅱ'}
  $('jMotion').onclick=()=>{quiet=!quiet;updateMotion()};
  $('jLanguage').onclick=()=>document.querySelector(`[data-language="${language==='zh'?'en':'zh'}"]`)?.click();
  document.querySelectorAll('[data-language]').forEach(b=>b.addEventListener('click',renderLanguage));
  dialog.querySelectorAll('[data-j-go]').forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.jGo))));
  dialog.querySelectorAll('[data-j-enter]').forEach(a=>a.addEventListener('click',e=>{if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();enter(a.dataset.jEnter,a.dataset.jEnter?'#archive':'#top')}));
  $('jPrevious').onclick=()=>go(current-1);$('jNext').onclick=()=>current===8?enter():go(current+1);
  dialog.addEventListener('cancel',e=>{e.preventDefault();enter()});
  dialog.addEventListener('close',()=>{document.documentElement.classList.remove('journey-active');document.body.style.overflow=''});
  document.addEventListener('keydown',e=>{if(!dialog.open||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
    if(e.key==='ArrowRight'){e.preventDefault();if(current===8)enter();else go(current+1)}
    if(e.key==='ArrowLeft'){e.preventDefault();go(current-1)}
    if(e.key==='Home'){e.preventDefault();go(0)}if(e.key==='End'){e.preventDefault();go(8)}
    if(e.key==='PageDown'){e.preventDefault();if(reading.scrollHeight-reading.clientHeight-reading.scrollTop>8)reading.scrollBy({top:reading.clientHeight*.85,behavior:quiet?'instant':'smooth'});else if(current<8)go(current+1)}
    if(e.key==='PageUp'){e.preventDefault();if(reading.scrollTop>8)reading.scrollBy({top:-reading.clientHeight*.85,behavior:quiet?'instant':'smooth'});else go(current-1)}
  });
  let touch=null;
  reading.addEventListener('touchstart',e=>{if(e.touches.length!==1||e.target.closest('a,button,input')){touch=null;return}const p=e.touches[0];touch={x:p.clientX,y:p.clientY,time:performance.now(),top:reading.scrollTop<=2,bottom:reading.scrollTop+reading.clientHeight>=reading.scrollHeight-3}},{passive:true});
  reading.addEventListener('touchend',e=>{if(!touch||e.changedTouches.length!==1)return;const s=touch;touch=null;const p=e.changedTouches[0],dx=p.clientX-s.x,dy=p.clientY-s.y;if(performance.now()-s.time>1100||Math.abs(dy)<75||Math.abs(dx)>Math.abs(dy)*.6)return;if(dy<0&&s.bottom&&reading.scrollTop+reading.clientHeight>=reading.scrollHeight-3&&current<8)go(current+1);if(dy>0&&s.top&&reading.scrollTop<=2)go(current-1)},{passive:true});
  reading.addEventListener('scroll',scrollHint,{passive:true});new ResizeObserver(scrollHint).observe(reading);
  window.addEventListener('hashchange',()=>{if(dialog.open)enter('',location.hash||'#top')});
  function renderPoint(){const sets=[[[65,240],[150,156],[245,143],[345,151],[450,122],[550,70]],[[65,240],[170,123],[255,161],[345,151],[422,95],[550,70]]],points=sets[Number(pointVariant)];$('jPointMarkers').querySelectorAll('circle').forEach((c,i)=>{c.setAttribute('cx',points[i][0]);c.setAttribute('cy',points[i][1])});$('jPointSegments').setAttribute('d','M'+points.map(p=>p.join(' ')).join(' '));$('jPointSwitch').setAttribute('aria-pressed',String(pointVariant));$('jPointSwitch').parentElement.nextElementSibling.textContent=t(pointVariant?'s2.demoB':'s2.demoA')}
  $('jPointSwitch').onclick=()=>{pointVariant=!pointVariant;renderPoint()};
  function renderClock(){dialog.querySelectorAll('[data-j-route]').forEach((e,i)=>e.classList.toggle('j-route-active',i===clockStep-1));$('jClockStatus').textContent=t('s3.status'+clockStep)}
  $('jClockStep').onclick=()=>{clockStep=(clockStep+1)%4;renderClock()};
  function renderMine(){$('jMine').textContent=mine?'✦':'?';$('jMine').setAttribute('aria-pressed',String(mine));$('jMineStatus').textContent=t(mine?'s4.answer':'s4.before')}
  $('jMine').onclick=()=>{mine=!mine;renderMine()};
  dialog.querySelectorAll('.j-shot img').forEach(img=>{const fail=()=>{img.hidden=true;const figure=img.closest('figure');figure.classList.add('j-image-failed');figure.querySelector('figcaption').textContent=t('imageUnavailable')};img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail()});
  dialog.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',scrollHint));
  replay.hidden=false;replay.addEventListener('click',open);renderLanguage();
  const params=new URLSearchParams(location.search);selectArea(params.get('area'));
  const forced=params.get('intro')==='1'||(document.documentElement.hasAttribute('data-journey-preview')&&!params.has('intro')&&!location.hash),bypass=params.get('intro')==='0'||Boolean(location.hash)||allowed.includes(params.get('area'));
  if(forced||(!bypass&&stored(key)!=='1'))open();
})();
