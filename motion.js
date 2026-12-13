/* Shared accessible effects on home and PHMC archive */
(()=>{
 const root=document.documentElement,button=document.querySelector('#motion-toggle'),mq=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=false;try{paused=localStorage.getItem('arm-motion')==='off'}catch{}
 let observer,raf=0,sliderTimer=0;
 const activeAnimations=new Set(),seen=new WeakSet();
 const hero=document.querySelector('.editorial-hero,.concert-hero'),track=document.querySelector('.kinetic-track');
 const targets=[...new Set(document.querySelectorAll('.featured .feature-grid > *, #about .split > *, #music .wrap > .eyebrow, #music h2, #music .lead, .release, .playlist, .section-heading, .film-card, .phmc-copy > *, #gallery .wrap > .eyebrow, #gallery h2, #gallery .wrap > p, .gallery-grid figure, #events .wrap > *, #contact .split > *, .scripture-band blockquote, #thank-you .split > *, #details .wrap > .eyebrow, #details h2, .concert-facts > div, .concert-lineup > *, #moments .wrap > .eyebrow, #moments h2, .concert-gallery figure, #recordings .wrap > *, .concert-invite .wrap > *'))];
 const enabled=()=>!paused&&!mq.matches;
 function animate(el,i){
   if(seen.has(el))return;seen.add(el);
   if(!enabled()||typeof el.animate!=='function')return;
   const picture=el.matches('figure,.release,.film-card,.artwork,.portrait,.concert-flyer');
   el.classList.add('motion-entrance');
   const animation=el.animate([{opacity:0,transform:picture?'translate3d(0,35px,0) scale(.97)':'translate3d(0,24px,0)'},{opacity:1,transform:'none'}],{duration:picture?980:780,delay:(i%3)*85,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
   activeAnimations.add(animation);
   const done=()=>{el.classList.remove('motion-entrance');activeAnimations.delete(animation)};
   animation.onfinish=done;animation.oncancel=done;
 }
 function onScroll(){
   raf=0;
   if(!enabled())return;
   if(hero&&innerWidth>800){const rect=hero.getBoundingClientRect();hero.style.setProperty('--hero-shift',Math.max(-28,Math.min(28,-rect.top*.07))+'px');}
   if(track){const rect=track.parentElement.getBoundingClientRect();track.style.setProperty('--band-offset',(-Math.max(0,Math.min(240,(innerHeight-rect.top)*.15)))+'px');}
 }
 function schedule(){if(!raf&&enabled())raf=requestAnimationFrame(onScroll)}
 function apply(){
   root.classList.toggle('motion-on',enabled());root.classList.toggle('motion-off',!enabled());
   if(button){button.hidden=mq.matches;button.textContent=paused?'Resume motion':'Pause motion';button.setAttribute('aria-pressed',String(paused));}
   if(observer)observer.disconnect();
   activeAnimations.forEach(a=>a.cancel());activeAnimations.clear();
   clearInterval(sliderTimer);
   if(!enabled()){hero?.style.removeProperty('--hero-shift');track?.style.removeProperty('--band-offset');return;}
   if('IntersectionObserver'in window){
     observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){animate(entry.target,targets.indexOf(entry.target));observer.unobserve(entry.target)}}),{threshold:.12});
     targets.forEach(el=>{if(!seen.has(el))observer.observe(el)});
   }
   const next=document.querySelector('[data-slide="1"]');
   if(next&&hero){sliderTimer=setInterval(()=>{if(!enabled()||document.hidden||hero.matches(':hover')||hero.contains(document.activeElement)||document.querySelector('dialog[open]'))return;const rect=hero.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight)next.click()},7000);}
   schedule();
 }
 button?.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('arm-motion',paused?'off':'on')}catch{}apply()});
 if(mq.addEventListener)mq.addEventListener('change',apply);else if(mq.addListener)mq.addListener(apply);
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
 apply();
})();
