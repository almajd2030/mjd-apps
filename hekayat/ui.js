/* =====================================================================
   MJD UI — مكتبة الواجهة المشتركة لتطبيقات المجد
   التوكنز والكومبوننتس في ui.css · الأيقونات + الأرقام + الحركة + الراوتر هنا
   الاستخدام:
     <link rel="stylesheet" href="ui.css">
     <script src="ui.js"></script>
     UI.shell({brand:{...}, nav:[...], actions:[...]});
     UI.start({views:{...}, def:'home', depths:{...}, subtitles:{...}});
   ===================================================================== */
(function(global){
'use strict';

/* ---------- selectors + escaping ---------- */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Arabic-Indic numerals ---------- */
const ARD='٠١٢٣٤٥٦٧٨٩';
const ar=n=>String(n).replace(/\d/g,d=>ARD[+d]);
const unar=s=>String(s).replace(/[٠-٩]/g,d=>String(ARD.indexOf(d)));

const reduce=global.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- icons ---------- */
const P={
 home:'M3 10.6 12 3l9 7.6V21a1 1 0 0 1-1 1h-5.2v-6.2H9.2V22H4a1 1 0 0 1-1-1z',
 grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 tools:'M14.5 5.5a4.5 4.5 0 0 0 5.7 5.7L11 20.4a2.3 2.3 0 0 1-3.3-3.3zM4 4l4.5 4.5',
 edit:'M12 20h9M16.6 3.6a2.1 2.1 0 0 1 3 3L7 19.2l-4 1 1-4z',
 phone:'M21.5 16.9v2.9a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.3 19.3 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6 2 2 0 0 1 2-2.2h2.9a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.6 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
 search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
 book:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z', mark:'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z', open:'M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z',
 calc:'M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7h8M8 12h2M12 12h2M16 12h.01M8 16h2M12 16h2',
 bulb:'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',
 chev:'M15 18l-6-6 6-6', chevR:'M9 6l6 6-6 6',
 pin:'M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
 mail:'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2.5 6.5 12 13l9.5-6.5',
 chat:'M21 11.5a8.4 8.4 0 0 1-9 8.4 8.7 8.7 0 0 1-3.9-.9L3 21l1.9-4.7A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z',
 check:'M20 6 9 17l-5-5',
 copy:'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
 share:'M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v12M8 7l4-4 4 4',
 moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
 clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2',
 compass:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
 star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
 refresh:'M22 4v6h-6M2 20v-6h6M20.5 9A8.5 8.5 0 0 0 6 6.2L2 10M3.5 15A8.5 8.5 0 0 0 18 17.8l4-3.8',
 x:'M18 6 6 18M6 6l12 12',
 plus:'M12 5v14M5 12h14', minus:'M5 12h14',
 ext:'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3',
 users:'M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 10.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-1.5a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
 gear:'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
 trash:'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5',
 layers:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
 heart:'M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z',
 filter:'M3 5h18l-7 8v6l-4 2v-8z',
 info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01',
 award:'M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM8.6 13.5 7 22l5-3 5 3-1.6-8.5',
 sparkle:'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z',
 play:'M6 4l14 8-14 8z',
 sound:'M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13',
 mosque:'M4 21V11l8-6 8 6v10M9 21v-5a3 3 0 0 1 6 0v5M12 2v3',
 globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.4 4 5.6 4 9s-1.5 6.6-4 9c-2.5-2.4-4-5.6-4-9s1.5-6.6 4-9z',
 calendar:'M4 6h16a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM8 3v4M16 3v4M3 11h18',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
 quote:'M7 7h4v4a4 4 0 0 1-4 4M13 7h4v4a4 4 0 0 1-4 4',
 fire:'M12 2s5 4.5 5 9a5 5 0 0 1-10 0c0-1.6.6-3 1.4-4.2C9 8.4 10 9 10 10c0-2 1-5 2-8z'
};
const IC=(name,size,extra)=>'<svg class="icn '+(extra||'')+'" width="'+(size||20)+'" height="'+(size||20)+
 '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(P[name]||P.grid)+'"/></svg>';

/* ---------- local storage ---------- */
const store={
  get(k,d){try{const v=localStorage.getItem('mjd.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem('mjd.'+k,JSON.stringify(v));return true}catch(e){return false}},
  del(k){try{localStorage.removeItem('mjd.'+k)}catch(e){}}
};

/* ---------- toast ---------- */
let toastT;
function toast(msg,ms){
  const t=$('#toast'); if(!t) return;
  t.textContent=msg; t.classList.add('on');
  clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('on'),ms||2000);
}

/* ---------- clipboard / share / links ---------- */
async function copyText(txt,msg){
  try{ await navigator.clipboard.writeText(txt); toast(msg||'تم النسخ'); return true; }
  catch(e){
    try{ const ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed';
      ta.style.opacity='0'; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove(); toast(msg||'تم النسخ'); return true;
    }catch(e2){ toast('مش قادر أنسخ'); return false; }
  }
}
async function shareIt(data){
  try{ if(navigator.share){ await navigator.share(data); return true; } }catch(e){}
  if(data.url) return copyText(data.url,'تم نسخ اللينك');
  if(data.text) return copyText(data.text,'تم النسخ');
  return false;
}
const openExt=u=>{ try{ (window.open(u,'_blank','noopener')||(location.href=u)); }catch(e){} };
const waNum=n=>String(n||'').replace(/[^\d]/g,'');

/* ---------- dates ---------- */
function relTime(iso){
  try{
    const d=new Date(iso); if(isNaN(d)) return '';
    const s=(Date.now()-d.getTime())/1000;
    if(s<60) return 'دلوقتي';
    if(s<3600) return 'قبل '+ar(Math.round(s/60))+' دقيقة';
    if(s<86400) return 'قبل '+ar(Math.round(s/3600))+' ساعة';
    if(s<172800) return 'امبارح';
    if(s<604800) return 'قبل '+ar(Math.round(s/86400))+' يوم';
    return d.toLocaleDateString('ar-EG',{day:'numeric',month:'long'});
  }catch(e){ return ''; }
}
const todayAr=()=>new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const hijri=d=>{ try{ return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d||new Date()); }catch(e){ return ''; } };

/* ---------- sheet ---------- */
function openSheet(html){
  const s=$('#sheet'), box=$('#sheetIn');
  if(!s||!box) return;
  box.innerHTML=html; s.classList.add('on'); s.setAttribute('aria-hidden','false');
  document.body.classList.add('locked');
}
function closeSheet(){
  const s=$('#sheet'); if(!s) return;
  s.classList.remove('on'); s.setAttribute('aria-hidden','true');
  document.body.classList.remove('locked');
}

/* ---------- motion ---------- */
const prog=()=>$('#prog');
function progStart(){ const p=prog(); if(!p||reduce) return; p.classList.remove('done'); p.classList.add('run'); }
function progEnd(){ const p=prog(); if(!p||reduce) return; p.classList.add('done'); p.classList.remove('run');
  setTimeout(()=>p.classList.remove('done'),520); }

let io=null;
function observeReveals(root){
  if(reduce) return;
  if(!io){
    io=new IntersectionObserver(es=>{
      es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
  }
  $$('.reveal',root).forEach(el=>io.observe(el));
}
function stagger(root){
  $$('.stagger',root).forEach(box=>{
    Array.from(box.children).forEach((c,i)=>{ c.style.setProperty('--i',Math.min(i,11)); });
  });
}
let glowRaf=null;
function bindGlow(root){
  if(reduce) return;
  $$('.card,.sec,.hero,.q,.cb',root).forEach(el=>{
    if(el.dataset.glowBound) return;
    el.dataset.glowBound='1';
    el.addEventListener('pointermove',ev=>{
      if(glowRaf) return;
      glowRaf=requestAnimationFrame(()=>{
        const r=el.getBoundingClientRect();
        el.style.setProperty('--mx',((ev.clientX-r.left)/r.width*100)+'%');
        el.style.setProperty('--my',((ev.clientY-r.top)/r.height*100)+'%');
        el.classList.add('glow'); glowRaf=null;
      });
    },{passive:true});
    el.addEventListener('pointerleave',()=>el.classList.remove('glow'));
  });
}
function bindRipple(){
  if(bindRipple.done) return; bindRipple.done=true;
  document.addEventListener('pointerdown',ev=>{
    if(reduce) return;
    const b=ev.target.closest('.btn,.q,.icon-btn,.cb,.li');
    if(!b) return;
    const r=b.getBoundingClientRect(), s=Math.max(r.width,r.height);
    const el=document.createElement('span');
    el.className='ripple';
    el.style.width=el.style.height=s+'px';
    el.style.left=(ev.clientX-r.left-s/2)+'px';
    el.style.top=(ev.clientY-r.top-s/2)+'px';
    if(getComputedStyle(b).position==='static') b.style.position='relative';
    b.appendChild(el);
    setTimeout(()=>el.remove(),620);
  },{passive:true});
}
function moveNav(name){
  const nav=$('#nav'), ind=$('#navInd');
  if(!nav||!ind) return;
  const btns=$$('button',nav);
  const b=btns.find(x=>x.dataset.go===name);
  btns.forEach(x=>x.classList.toggle('on',x===b));
  if(!b) return;
  const w=34;
  ind.style.insetInlineStart='0';
  ind.style.transform='translateX('+(b.offsetLeft+(b.offsetWidth-w)/2)+'px)';
}
function countUp(el,to){
  if(reduce){ el.textContent=ar(to); return; }
  const t0=performance.now(), dur=760;
  const tick=t=>{
    const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3);
    el.textContent=ar(Math.round(to*e));
    if(k<1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- shell ---------- */
function shell(o){
  o=o||{};
  const brand=o.brand||{name:'تطبيق'};
  const mark=brand.mark||String(brand.name||'').trim().charAt(0);
  const acts=(o.actions||[]).map((a,i)=>`<button class="icon-btn" data-act="${i}" aria-label="${esc(a.label||'')}">${IC(a.ic||'search',18)}</button>`).join('');
  const nav=(o.nav||[]).map(n=>`<button data-go="${esc(n.go)}" data-ic="${esc(n.ic||'grid')}"><span class="ni">${IC(n.ic||'grid',20)}</span><span class="lb">${esc(n.label)}</span></button>`).join('');
  const bootHtml=o.boot===false?'':`<div id="boot" aria-hidden="true"><div class="boot-in"><div class="boot-mark">${esc((o.boot&&o.boot.mark)||mark)}</div><b>${esc((o.boot&&o.boot.name)||brand.name)}</b><div class="boot-bar"><i></i></div></div></div>`;
  const back=o.backdrop===false?'':`<div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="grid-lines" aria-hidden="true"></div><div class="noise" aria-hidden="true"></div>
    <div class="progress" id="prog" aria-hidden="true"></div>`;
  document.body.insertAdjacentHTML('afterbegin', bootHtml+back+`
  <div class="app">
    <header class="topbar" id="topbar">
      <button class="brand" data-go="${esc(brand.go||'home')}" aria-label="${esc(brand.name)}">
        <span class="mark" aria-hidden="true">${esc(mark)}</span>
        <span class="brand-txt"><b>${esc(brand.name)}</b><span id="topSub">${esc(brand.sub||'')}</span></span>
      </button>
      ${acts}
    </header>
    <main id="view" class="view" role="main"></main>
    <nav class="nav" id="nav" aria-label="التنقل"><span class="nav-ind" id="navInd" aria-hidden="true"></span>${nav}</nav>
  </div>
  <div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-hidden="true"><div class="sheet-in" id="sheetIn"></div></div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
  $$('[data-act]').forEach(b=>{
    const a=o.actions[+b.dataset.act];
    b.addEventListener('click',()=>{
      if(a.go) go(a.go);
      else if(a.share) shareIt(a.share);
      else if(typeof a.onclick==='function') a.onclick(b);
    });
  });
}

/* ---------- router ---------- */
let lastDepth=0, R={};
function parseHash(){
  const h=(location.hash||'').replace(/^#\/?/,'')||(R.def||'home');
  const parts=h.split('/');
  return {name:parts[0]||R.def||'home', rest:parts.slice(1)};
}
function go(h){ location.hash='#/'+h; }
function render(){
  const {name,rest}=parseHash();
  const fn=(R.views||{})[name]||(R.views||{})[R.def||'home'];
  const el=$('#view'); if(!el||!fn) return;
  progStart();
  const depth=(R.depths&&R.depths[name]!=null)?R.depths[name]:1;
  el.className='view '+(depth<lastDepth?'enter-back':'enter');
  el.innerHTML='';
  try{ fn(el,rest); }
  catch(e){
    el.innerHTML='<div class="empty"><b>حصل خطأ في العرض</b><p>حاول تفتح الشاشة تاني.</p></div>';
    console.error(e);
  }
  lastDepth=depth;
  stagger(el); bindGlow(el); observeReveals(el);
  moveNav(name);
  window.scrollTo(0,0);
  const sub=$('#topSub');
  if(sub&&R.subtitles) sub.textContent=R.subtitles[name]||R.subtitles._||'';
  if(typeof R.onRoute==='function') R.onRoute(name,rest);
  setTimeout(progEnd,380);
}

function start(opts){
  R=opts||{};
  document.addEventListener('click',ev=>{
    const t=ev.target.closest('[data-go]');
    if(t){ ev.preventDefault(); go(t.dataset.go); }
    if(ev.target.id==='sheet'||ev.target.closest('[data-close]')) closeSheet();
  });
  document.addEventListener('keydown',ev=>{ if(ev.key==='Escape') closeSheet(); });
  const top=$('#topbar');
  if(top) window.addEventListener('scroll',()=>top.classList.toggle('scrolled',window.scrollY>8),{passive:true});
  bindRipple();
  window.addEventListener('hashchange',render);
  render();
  moveNav(parseHash().name);
  const hide=()=>{ const b=$('#boot'); if(b){ b.classList.add('off'); setTimeout(()=>b.remove(),700); } };
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>setTimeout(hide,120));
  setTimeout(hide,1400);
  return {go, render, moveNav};
}

const UI={shell,start,go,render,toast,copyText,shareIt,openExt,openSheet,closeSheet,countUp,
  relTime,todayAr,hijri,store,ar,unar,esc,IC,$,$$,waNum,reduce,icons:P};
Object.assign(global,{UI,$,$$,esc,ar,IC,store,toast,copyText,shareIt,openExt,openSheet,closeSheet,countUp,relTime,waNum,go});
})(window);
