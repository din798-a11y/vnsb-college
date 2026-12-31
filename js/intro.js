/* The opening: a 15-second film with music, made from real photos of the Kirti Toran. It starts by itself each time the home page opens,
   and the website follows. There are no buttons. Browsers may block sound until the first tap or key: then the film starts silently and
   that tap turns the music on. A second tap, or Escape, goes to the website. */
const Opening=(()=>{
  const PICTURE='video/toran.jpg',WIDE='video/toran.mp4',TALL='video/toran-phone.mp4',root=document.documentElement,net=navigator.connection||{};let box,film,timer,back;
  const off=()=>{try{return sessionStorage.getItem('vnsb-skip-opening')}catch{return null}};
  const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||net.saveData||/2g/.test(net.effectiveType||'');
  const local=u=>{if(!u.startsWith('data:'))return u;const[h,d]=u.split(','),b=atob(d),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:h.slice(5).split(';')[0]}))};
  function end(){if(!box)return;clearTimeout(timer);const b=box,v=film;box=film=null;removeEventListener('keydown',key,true);b.classList.add('out');root.classList.remove('opening');let n=v.volume;const f=setInterval(()=>{n-=.1;if(n>0)v.volume=n},70);setTimeout(()=>{clearInterval(f);v.pause();if(v.src.startsWith('blob:'))URL.revokeObjectURL(v.src);b.remove()},750);if(back){back.focus({preventScroll:true});back=null}}
  function sound(){if(!film)return;if(!film.muted&&!film.paused)return end();film.muted=false;film.play().then(()=>box?.classList.remove('quiet')).catch(()=>{if(film){film.muted=true;film.play().catch(end)}})}
  function key(e){if(e.key==='Escape'){e.preventDefault();end()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();sound()}}
  function play(){
    if(box)return;back=document.activeElement===document.body?null:document.activeElement;box=document.createElement('div');box.id='opening';box.setAttribute('role','dialog');box.setAttribute('aria-label','Opening film of the Kirti Toran, Vadnagar. Press Escape to go to the website.');box.tabIndex=-1;
    box.innerHTML='<video playsinline preload="auto"></video><div class="o-title"><p class="o-moto">Tamaso ma jyotirgamaya</p><p class="o-sub">From darkness, lead me to light</p><p class="o-name">Vadnagar Nagrik Sahakari Bank Ltd.<br>Arts &amp; Commerce College, Vadnagar</p></div><p class="o-hint" aria-hidden="true">Tap anywhere for music</p>';
    root.classList.add('opening');document.body.append(box);box.focus({preventScroll:true});addEventListener('keydown',key,true);
    const b=box,v=film=box.querySelector('video'),t=b.querySelector('.o-title');if(!still())v.src=local(innerHeight>innerWidth?TALL:WIDE);
    v.onplaying=()=>{clearTimeout(timer);b.classList.add('on')};v.onended=end;v.onerror=()=>v.getAttribute('src')&&end();b.addEventListener('click',sound);timer=setTimeout(end,12000);
    const tick=()=>{if(film!==v)return;const s=v.currentTime;t.dataset.step=s<1?0:s<6.4?1:s<9.6?0:s<14?2:0;requestAnimationFrame(tick)};tick();
    if(still()){v.removeAttribute('src');v.poster=PICTURE;b.classList.add('on');t.dataset.step=2;film=v;clearTimeout(timer);timer=setTimeout(end,3500);return}
    v.play().catch(()=>{if(film!==v)return;v.muted=true;b.classList.add('quiet');return v.play()}).catch(()=>{if(film===v)end()});
  }
  document.addEventListener('visibilitychange',()=>{if(film&&!still())document.hidden?film.pause():film.play().catch(()=>{})});
  if((!location.hash||location.hash==='#home')&&!off())play();
  document.addEventListener('click',e=>{if(e.target.closest('[data-toran]'))play()});
  return{play,end};
})();
