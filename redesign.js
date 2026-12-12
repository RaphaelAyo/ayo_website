document.documentElement.classList.add('js');
const menu=document.querySelector('#menu'),nav=document.querySelector('#navigation');
menu.hidden=false;menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#booking').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const body='Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\n\n'+d.get('details');window.location.href='mailto:info@ayoraphaelmusic.ca?subject='+encodeURIComponent('Ministry invitation / enquiry')+'&body='+encodeURIComponent(body);});
fetch('content/photos.json').then(r=>{if(!r.ok)throw new Error('No photo manifest');return r.json();}).then(photos=>{document.querySelectorAll('[data-photo]').forEach(slot=>{const item=photos[slot.dataset.photo];if(!item||typeof item.src!=='string'||!/^assets\/[a-zA-Z0-9_./-]+\.(webp|jpg|jpeg|png)$/i.test(item.src)||item.src.includes('..'))return;const image=document.createElement('img');image.alt=typeof item.alt==='string'?item.alt:'';image.decoding='async';if(slot.dataset.photo==='hero')image.fetchPriority='high';else image.loading='lazy';image.addEventListener('load',()=>slot.classList.add('loaded'));image.addEventListener('error',()=>image.remove());slot.append(image);image.src=item.src;});}).catch(()=>{});

/* No permanently hidden content: reveals run once when an element enters view. */
const root=document.documentElement, motionButton=document.querySelector('#motion-toggle');
const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
let userPaused=false;
try{userPaused=localStorage.getItem('arm-motion')==='off';}catch{}
let observer;
const motionTargets=[...new Set(document.querySelectorAll('.featured .feature-grid > *, #about .split > *, #music .wrap > .eyebrow, #music h2, #music .lead, .release, .playlist, #videos .split > *, #phmc .phmc-copy > *, #gallery .wrap > .eyebrow, #gallery h2, #gallery .wrap > p, .gallery-grid figure, #events .wrap > *, #contact .split > *'))];
function applyMotion(initial=false){
  const off=preference.matches||userPaused;
  root.classList.toggle('motion-off',off);
  root.classList.toggle('motion-on',!off);
  motionButton.hidden=preference.matches;
  motionButton.textContent=off?'Resume motion':'Pause motion';
  motionButton.setAttribute('aria-pressed',String(off));
  if(observer)observer.disconnect();
  if(off){motionTargets.forEach(el=>el.classList.add('in-view'));return;}
  if(!('IntersectionObserver' in window))return;
  observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    });
  },{threshold:.12,rootMargin:'0px 0px -24px 0px'});
  motionTargets.forEach((el,i)=>{
    el.classList.add('motion-reveal');
    el.style.setProperty('--delay',Math.min(180,(i%3)*65)+'ms');
    if(!el.classList.contains('in-view'))observer.observe(el);
  });
}
motionButton.addEventListener('click',()=>{
  userPaused=!userPaused;
  try{localStorage.setItem('arm-motion',userPaused?'off':'on');}catch{}
  applyMotion();
});
if(preference.addEventListener)preference.addEventListener('change',()=>applyMotion());
else if(preference.addListener)preference.addListener(()=>applyMotion());
applyMotion(true);
const header=document.querySelector('.header'),progress=document.querySelector('.reading-progress span');
let ticking=false;
function updateScroll(){
  const top=window.scrollY||0;
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.transform='scaleX('+Math.max(0,Math.min(1,max>0?top/max:0))+')';
  header.classList.toggle('scrolled',top>16);
  ticking=false;
}
function requestScroll(){if(!ticking){ticking=true;requestAnimationFrame(updateScroll);}}
window.addEventListener('scroll',requestScroll,{passive:true});
window.addEventListener('resize',requestScroll,{passive:true});
updateScroll();
