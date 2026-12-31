/* Depth: cards rise and turn as they enter, lean towards the pointer, and a coin of the college emblem turns in every page banner.
   Everything stops with the pause button (html.still) and for people who ask for less motion. Nothing stays hidden: only items below the screen are prepared. */
(()=>{
const root=document.documentElement,main=document.getElementById('main'),less=matchMedia('(prefers-reduced-motion: reduce)'),mouse=matchMedia('(hover:hover) and (pointer:fine)');
const off=()=>less.matches||root.classList.contains('still');
const RISE='.card:not(.matfilter):not(.progfilters),.evcard,.person,.panel,.alt,.cbox>div,.tile,.quick a,.trustees>*,.gallery>*,.photo:not(.filmtile),.kpis>*,.faq details';
const LEAN='.card:not(.enquiry):not(.matfilter):not(.progfilters):not(.flush),.evcard,.person,.cbox>div,.quick a,.tile,.videos .panel,.trustees>*';
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target;el.classList.add('risen');setTimeout(()=>el.classList.remove('rise3','risen'),1100)}),{rootMargin:'99999px 0px -6% 0px'});
function coin(){const b=main.querySelector('.banner .wrap'),src=document.querySelector('.lintel img')?.src;if(!b||!src||b.querySelector('.coin'))return;
  const c=document.createElement('div');c.className='coin';c.setAttribute('aria-hidden','true');
  c.innerHTML='<div class="spin">'+Array.from({length:9},(_,i)=>'<i style="transform:translateZ('+(i*1.6-6.4)+'px)"></i>').join('')+'<img alt=""><img alt=""></div><u></u><u></u>';c.querySelectorAll('img').forEach(i=>i.src=src);b.append(c)}
function prepare(){coin();if(off())return;const h=innerHeight;main.querySelectorAll(RISE).forEach(el=>{if(el.dataset.z||el.parentElement.closest('.rise3'))return;el.dataset.z=1;const r=el.getBoundingClientRect();if(!r.width||r.top<h||r.left>innerWidth-20||r.right<20)return;
  el.style.setProperty('--lag',Math.min(5,[...el.parentElement.children].indexOf(el)%6)*70+'ms');el.classList.add('rise3');io.observe(el)})}
let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(prepare,30)}).observe(main,{childList:true,subtree:true});prepare();
addEventListener('beforeprint',()=>document.querySelectorAll('.rise3').forEach(e=>e.classList.remove('rise3')));
let now=null;const flat=()=>{if(now){now.classList.remove('lean');now.style.removeProperty('--rx');now.style.removeProperty('--ry');now=null}};
main.addEventListener('pointermove',e=>{if(!mouse.matches||off())return;const el=e.target.closest(LEAN);if(el!==now)flat();
  const b=main.querySelector('.banner');if(b&&b.contains(e.target)){const r=b.getBoundingClientRect();b.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));b.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))}
  if(!el||el.classList.contains('rise3'))return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,k=Math.min(9,2600/r.width);now=el;el.classList.add('lean');
  el.style.setProperty('--ry',((x-.5)*k*1.6).toFixed(2)+'deg');el.style.setProperty('--rx',((.5-y)*k*1.3).toFixed(2)+'deg');el.style.setProperty('--gx',(x*100).toFixed(0)+'%');el.style.setProperty('--gy',(y*100).toFixed(0)+'%')});
main.addEventListener('pointerleave',flat);addEventListener('scroll',()=>{const b=main.querySelector('.banner');if(b&&!off())b.style.setProperty('--sy',Math.min(1,scrollY/400).toFixed(3))},{passive:true});
})();
