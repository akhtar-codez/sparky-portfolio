(()=>{
 const room=document.body.dataset.room,root=document.documentElement;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const memory=(key,val)=>{try{if(val===undefined)return sessionStorage.getItem(key);sessionStorage.setItem(key,val)}catch{}};
 const visit=(link)=>{
   if(!room)memory('explore-home',JSON.stringify({url:location.href,y:scrollY}));
   if(reduce.matches){location.assign(link.href);return}
   if(document.querySelector('.trip-cover'))return;
   const cover=document.createElement('div');
   cover.className='trip-cover '+(room?'returning':link.dataset.trip);
   cover.innerHTML=room?'<img src="/akhtar.svg" alt="">':document.querySelector('.trips [data-trip="'+link.dataset.trip+'"] div').innerHTML;
   document.body.append(cover);
   setTimeout(()=>location.assign(link.href),430);
   setTimeout(()=>cover.remove(),3000);
 };
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[data-trip],a.return');
   if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();visit(a);
 });
 window.addEventListener('pageshow',e=>{
  document.querySelector('.trip-cover')?.remove();
  if(!room&&!e.persisted&&location.hash==='#explore'&&memory('explore-return')){
   const y=Number(memory('explore-return'));memory('explore-return','');
   if(Number.isFinite(y))scrollTo({top:y,behavior:'instant'});
  }
 });
 if(!room){
   const menu=document.querySelector('#trip-menu').content.firstElementChild.cloneNode(true);
   const button=menu.querySelector('button'),links=menu.querySelector('div');
   document.querySelector('#links a[href="#about"]').before(menu);
   const open=state=>{links.hidden=!state;button.setAttribute('aria-expanded',state)};
   button.onclick=e=>{e.stopPropagation();open(links.hidden)};
   document.addEventListener('click',()=>open(false));
   menu.addEventListener('focusout',e=>{if(!menu.contains(e.relatedTarget))open(false)});
   menu.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);button.focus()}});
   return;
 }
 try{root.classList.toggle('retro',localStorage.getItem('portfolio.retro')==='on')}catch{}
 const back=document.querySelector('.return');
 back.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  try{const old=JSON.parse(memory('explore-home'));if(old&&document.referrer.split('#')[0]===old.url.split('#')[0])memory('explore-return',old.y)}catch{}
 });
 const pet=document.querySelector('.little'),speech=pet.querySelector('output'),scene=document.querySelector('.scene'),play=document.querySelector('#try-it');
 let timer;
 pet.querySelector('button').onclick=()=>{
  clearTimeout(timer);speech.hidden=false;pet.classList.add('happy');
  timer=setTimeout(()=>{speech.hidden=true;pet.classList.remove('happy')},3400);
 };
 const extra={globe:'Nagaon, Assam · India',youtube:'Take 01',draw:'✧',environment:'Dusk',music:'Side A'};
 const tag=document.createElement('span');tag.className='callout';tag.textContent=extra[room];scene.append(tag);
 let takes=0;
 play.onclick=()=>{
  const active=document.body.classList.toggle('playing');
  play.setAttribute('aria-pressed',active);play.textContent=active?play.dataset.off:play.dataset.on;
  if(room==='youtube'&&active)tag.textContent='Take '+String(++takes).padStart(2,'0');
 };
})();
