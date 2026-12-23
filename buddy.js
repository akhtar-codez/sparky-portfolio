(()=>{
 const hero=document.querySelector('.computer[data-ask]');
 if(!hero)return;
 const box=document.createElement('div');
 box.id='buddy';
 box.hidden=true;
 box.innerHTML=`<button type="button" class="orb" aria-label="Chat with floating Sparky" title="Chat with Sparky · Drag or use arrow keys to move">
 <svg aria-hidden="true" viewBox="0 0 64 64" fill="#33203b">
 <path d="M11 18l10-3m22 0 10 3" stroke="#33203b" stroke-width="3" stroke-linecap="round"/>
 <g fill="#ff9464"><ellipse cx="10" cy="41" rx="7" ry="3"/><ellipse cx="54" cy="41" rx="7" ry="3"/></g>
 <g class="lids"><g fill="white"><circle cx="19" cy="29" r="10"/><circle cx="45" cy="29" r="10"/></g>
 <g class="gaze">${[19,45].map(x=>'<g transform="translate('+x+' 29)"><circle r="7.7"/><path fill="white" d="M-2-7L0-3 4-1 0 1-2 5-3 1-7-1-3-3Z"/><circle cx="4" cy="3" r="1.6" fill="white"/></g>').join('')}</g></g>
 <path class="mouth" stroke="#33203b" fill="none" stroke-linecap="round" stroke-width="3" d="M26 43Q32 51 38 43"/></svg></button>
 <button type="button" class="bye" title="Hide until you restore from Ctrl + K" aria-label="Hide floating Sparky">×</button><span hidden></span>`;
 document.body.append(box);
 const orb=box.querySelector('.orb'), bubble=box.querySelector('span'), gaze=box.querySelector('.gaze');
 const key='sparky.hidden',reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let fromBuddy=false,hidden=false,away=false,drag=null,moved=false,timer,frame,custom=false;
 try{hidden=sessionStorage.getItem(key)==='1'}catch{}
 const refresh=()=>{box.hidden=hidden||!away;if(custom&&box.offsetWidth)place(box.offsetLeft,box.offsetTop)};
 function toggle(){
   hidden=!hidden;
   try{sessionStorage.setItem(key,hidden?'1':'0')}catch{}
   bubble.hidden=true;
   refresh();
   if(!hidden){custom=false;box.style.cssText='';box.className=''}
 }
 box.querySelector('.bye').onclick=toggle;
 window.sparkyBuddy={toggle,get hidden(){return hidden}};
 new IntersectionObserver(([entry])=>{
   away=entry.boundingClientRect.bottom<=0;
   refresh();
 },{threshold:0}).observe(hero);
 const moods={
  projects:['M26 43Q32 51 38 43','Akhtar wrote the code. I supervised the semicolons.'],
  playground:['M24 42Q32 57 40 42Z','My Ash Orbit high score? Still compiling.'],
  about:['M29 44a3 3 0 1 0 6 0a3 3 0 1 0-6 0','He studies AI. I study his cursor.'],
  contact:['M25 43Q32 53 39 43','Say hi to Akhtar. I’ll take the credit.']
 };
 const seen=new Set();
 let pending;
 function react(id){
   clearTimeout(pending);
   bubble.hidden=true;
   box.querySelector('.mouth').setAttribute('d',moods[id][0]);
   pending=setTimeout(()=>{
     if(box.hidden||drag||seen.has(id)||document.querySelector('dialog[open]'))return;
     seen.add(id);
     bubble.textContent=moods[id][1];
     bubble.hidden=false;
     clearTimeout(timer);
     timer=setTimeout(()=>bubble.hidden=true,4200);
   },650);
 }
 const sections=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting)react(entry.target.id);
 },{rootMargin:'-10% 0px -25% 0px'});
 for(const id in moods)sections.observe(document.getElementById(id));
 addEventListener('pointermove',e=>{
   if(box.hidden||reduce.matches||frame||e.pointerType==='touch')return;
   frame=requestAnimationFrame(()=>{
     frame=0;
     const r=orb.getBoundingClientRect(),dx=e.clientX-r.x-r.width/2,dy=e.clientY-r.y-r.height/2;
     const k=2.6/Math.max(45,Math.hypot(dx,dy));
     gaze.setAttribute('transform','translate('+dx*k+' '+dy*k+')');
   });
 },{passive:true});
 function place(x,y){
   custom=true;
   x=Math.max(8,Math.min(innerWidth-box.offsetWidth-8,x));
   y=Math.max(8,Math.min(innerHeight-box.offsetHeight-10,y));
   box.style.cssText='left:'+x+'px;top:'+y+'px;right:auto;bottom:auto';
   box.classList.toggle('leftward',x<innerWidth/2);
   box.classList.toggle('low',y<130);
 }
 addEventListener('resize',()=>{if(custom&&!box.hidden&&box.offsetWidth)place(box.offsetLeft,box.offsetTop)});
 orb.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   moved=false;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:box.offsetLeft,top:box.offsetTop};
   orb.setPointerCapture(e.pointerId);
 };
 orb.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!moved&&Math.hypot(dx,dy)<6)return;
   moved=true;bubble.hidden=true;
   place(drag.left+dx,drag.top+dy);
 };
 orb.onlostpointercapture=()=>drag=null;
 orb.onkeydown=e=>{
   const delta={ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,-30],ArrowDown:[0,30]}[e.key];
   if(delta){e.preventDefault();place(box.offsetLeft+delta[0],box.offsetTop+delta[1])}
 };
 orb.onclick=e=>{
   if(moved&&e.detail)return;
   bubble.hidden=true;
   fromBuddy=true;hero.click();
 };
 document.querySelector('#assistant')?.addEventListener('close',()=>{
   if(fromBuddy&&!box.hidden)orb.focus({preventScroll:true});fromBuddy=false;
 });
})();
