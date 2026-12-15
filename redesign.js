document.documentElement.classList.add('js');
const menu=document.querySelector('#menu'),nav=document.querySelector('#navigation');
menu.hidden=false;menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});
document.querySelector('#year').textContent=new Date().getFullYear();
function bookingOutcome(ok,data){
  const msg=String(data?.message??"");
  if(/activat|not confirmed|confirm your|verification email/i.test(msg))return "activation";
  if(/captcha|spam|blocked|invalid|error|failed|limit|reject|denied|not sent|not allowed/i.test(msg))return "rejected";
  return ok&&(data?.success===true||data?.success==="true")?"accepted":"rejected";
}
const bookingForm=document.querySelector('#booking');
if(bookingForm){
  const button=bookingForm.querySelector('button[type="submit"]'),label=document.querySelector('#booking-button-label'),spinner=bookingForm.querySelector('.booking-spinner'),arrow=bookingForm.querySelector('.booking-arrow'),feedback=document.querySelector('#booking-feedback'),heading=document.querySelector('#booking-status-title'),status=document.querySelector('#booking-status'),announcement=document.querySelector('#booking-announcement');
  let sending=false;
  function showBookingFeedback(state,title,message){
    feedback.hidden=false;feedback.dataset.state=state;heading.textContent=title;status.textContent=message;announcement.textContent=title+' '+message;
  }
  bookingForm.addEventListener('submit',async e=>{
    e.preventDefault();
    if(sending||!bookingForm.reportValidity())return;
    const formData=new FormData(bookingForm),payload=Object.fromEntries(formData.entries());
    if(String(payload._honey||'').trim()){showBookingFeedback('error','Unable to send','Please use the email address on this page to contact us directly.');return;}
    sending=true;button.disabled=true;bookingForm.setAttribute('aria-busy','true');label.textContent='Sending…';spinner.hidden=false;arrow.hidden=true;
    showBookingFeedback('pending','Sending your message…','Please keep this page open.');
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch('https://formsubmit.co/ajax/info@ayoraphaelmusic.ca',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload),signal:controller.signal,credentials:'omit'});
      const result=await response.json();
      const outcome=bookingOutcome(response.ok,result);
      if(outcome==='accepted'){
        bookingForm.reset();
        showBookingFeedback('success','✓ Message submitted successfully','Thank you for contacting Ayo Raphael. Your message has been accepted for email delivery to info@ayoraphaelmusic.ca. We will be in touch.');
      }else if(outcome==='activation'){
        showBookingFeedback('error','Email service awaiting activation','We cannot confirm email delivery yet. Please contact info@ayoraphaelmusic.ca directly.');
      }else{
        showBookingFeedback('error','Message not confirmed','The email service did not confirm your submission. Your details are still here. Please try again or email info@ayoraphaelmusic.ca directly.');
      }
    }catch(err){
      showBookingFeedback('error','Unable to confirm submission','Your details have been retained. Please check your connection or contact info@ayoraphaelmusic.ca directly. If you retry, a duplicate message may be received.');
    }finally{
      clearTimeout(timeout);sending=false;button.disabled=false;bookingForm.removeAttribute('aria-busy');label.textContent='Send message';spinner.hidden=true;arrow.hidden=false;
    }
  });
}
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
