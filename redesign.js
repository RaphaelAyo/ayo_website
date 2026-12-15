document.documentElement.classList.add('js');
const menu=document.querySelector('#menu'),nav=document.querySelector('#navigation');
menu.hidden=false;menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});
document.querySelector('#year').textContent=new Date().getFullYear();
const bookingForm=document.querySelector('#booking'),bookingStatus=document.querySelector('#booking-status');
if(bookingForm&&bookingStatus&&new URLSearchParams(window.location.search).get('contact')==='submitted'){bookingStatus.hidden=false;bookingStatus.textContent='Thank you for your enquiry. If you need to follow up, please email info@ayoraphaelmusic.ca.';bookingStatus.style.color='var(--gold)';const clean=new URL(window.location.href);clean.searchParams.delete('contact');history.replaceState(null,'',clean.href);}
fetch('content/photos.json').then(r=>{if(!r.ok)throw new Error('No photo manifest');return r.json();}).then(photos=>{document.querySelectorAll('[data-photo]').forEach(slot=>{const item=photos[slot.dataset.photo];if(!item||typeof item.src!=='string'||!/^assets\/[a-zA-Z0-9_./-]+\.(webp|jpg|jpeg|png)$/i.test(item.src)||item.src.includes('..'))return;const image=document.createElement('img');image.alt=typeof item.alt==='string'?item.alt:'';image.decoding='async';if(slot.dataset.photo==='hero')image.fetchPriority='high';else image.loading='lazy';image.addEventListener('load',()=>slot.classList.add('loaded'));image.addEventListener('error',()=>image.remove());slot.append(image);image.src=item.src;});}).catch(()=>{});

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

document.querySelectorAll('.external-art img').forEach(img=>{const ready=()=>{if(img.naturalWidth)img.parentElement.classList.add('loaded');};img.addEventListener('load',ready);if(img.complete)ready();});
const frames=[...document.querySelectorAll('.hero-frame')], captions=['Live worship · PHMC 2026','Artist portrait'];let current=0;
function showSlide(index){current=(index+frames.length)%frames.length;frames.forEach((f,i)=>f.classList.toggle('active',i===current));document.querySelector('#slide-counter').textContent=String(current+1).padStart(2,'0')+' / '+String(frames.length).padStart(2,'0');document.querySelector('#slide-caption').textContent=captions[current];}
document.querySelector('#hero-controls').hidden=false;document.querySelectorAll('[data-slide]').forEach(btn=>btn.addEventListener('click',()=>showSlide(current+Number(btn.dataset.slide))));
const media=document.querySelector('#media-dialog'),mediaContent=document.querySelector('#media-content'),mediaTitle=document.querySelector('#media-title'),mediaBottom=media.querySelector('.media-bottom'),gallery=[...document.querySelectorAll('[data-gallery]')];let galleryIndex=0,returnFocus;
function showGallery(index){galleryIndex=(index+gallery.length)%gallery.length;const a=gallery[galleryIndex],img=new Image();img.src=a.href;img.alt=a.querySelector('img').alt;mediaContent.replaceChildren(img);mediaTitle.textContent=img.alt;document.querySelector('#media-caption').textContent=(galleryIndex+1)+' / '+gallery.length;mediaBottom.hidden=false;}
if(typeof media.showModal==='function'){
gallery.forEach((a,i)=>a.addEventListener('click',event=>{event.preventDefault();returnFocus=a;showGallery(i);media.showModal();}));
document.querySelectorAll('[data-video]').forEach(a=>a.addEventListener('click',event=>{event.preventDefault();returnFocus=a;mediaTitle.textContent=a.dataset.title;const iframe=document.createElement('iframe');const params=new URLSearchParams({autoplay:'0',playsinline:'1',controls:'1'});if(a.dataset.start&&/^\d+$/.test(a.dataset.start))params.set('start',a.dataset.start);iframe.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(a.dataset.video)+'?'+params.toString();iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.title=a.dataset.title;iframe.allow='encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;mediaContent.replaceChildren(iframe);const link=document.createElement('a');link.href=a.href;link.textContent='Open on YouTube ↗';link.className='text-link';mediaContent.append(link);mediaBottom.hidden=true;media.showModal();}));
media.querySelector('[data-close-media]').addEventListener('click',()=>media.close());media.querySelectorAll('[data-gallery-step]').forEach(btn=>btn.addEventListener('click',()=>showGallery(galleryIndex+Number(btn.dataset.galleryStep))));
media.addEventListener('keydown',event=>{if(mediaBottom.hidden)return;if(event.key==='ArrowLeft')showGallery(galleryIndex-1);if(event.key==='ArrowRight')showGallery(galleryIndex+1);});media.addEventListener('close',()=>{mediaContent.replaceChildren();returnFocus?.focus({preventScroll:true});});}

/* Optional local gallery additions: only display photos successfully loaded. */
(()=>{const grid=document.querySelector('.gallery-grid');if(!grid)return;const additions=[["assets/phmc-vocalists.webp","Voices united in worship","Worship vocalists singing together on stage at PHMC 2026"],["assets/phmc-vocalists-2.webp","The worship voices","Vocalists worshipping together on the PHMC stage"]];Promise.all(additions.map(([src,caption,alt])=>new Promise(resolve=>{const img=new Image();img.alt=alt;img.decoding='async';img.onload=()=>resolve({src,caption,img});img.onerror=()=>resolve(null);img.src=src;}))).then(items=>{for(const item of items){if(!item)continue;const {src,caption,img}=item,figure=document.createElement('figure'),a=document.createElement('a'),arrow=document.createElement('span'),figcaption=document.createElement('figcaption');a.href=src;a.className='gallery-image';a.dataset.gallery=String(gallery.length);arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';figcaption.textContent=caption;a.append(img,arrow);figure.append(a,figcaption);grid.append(figure);gallery.push(a);if(typeof media.showModal==='function')a.addEventListener('click',e=>{e.preventDefault();returnFocus=a;showGallery(gallery.indexOf(a));media.showModal();});}});})();
