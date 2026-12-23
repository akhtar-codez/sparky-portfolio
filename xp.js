(()=>{
 const prefix='akhtar.xp.v1.';
 const badges=[
  ['visit','First visit',10,'Step into Akhtar’s portfolio.','🌱'],
  ['chat','Meet Sparky',20,'Open a chat with Sparky.','⚡'],
  ['projects','Explore projects',30,'Visit the projects section.','🛠️'],
  ['prank','Forbidden button',50,'Click “Do not click me”.','🫣'],
  ['retro','Time traveller',50,'Switch on Retro Mode.','🕹️'],
  ['orbit','Play Ash Orbit',100,'Start or resume an expedition.','🚀']
 ];
 let saved=true;
 const earned=new Set();
 function read(){
  try{for(const [id] of badges)if(localStorage.getItem(prefix+id)==='1')earned.add(id)}
  catch{saved=false}
 }
 read();
 function grant(id){
  if(earned.has(id))return false;
  earned.add(id);
  try{localStorage.setItem(prefix+id,'1')}catch{saved=false}
  return true;
 }
 if(document.getElementById('controls')&&!document.querySelector('.hero')){
  if(earned.has('orbit'))return;
  const controls=document.getElementById('controls');
  const observer=new MutationObserver(check);
  function check(){
   if(document.getElementById('cover')?.hidden&&(controls.querySelector('#stick')||document.querySelector('#hud > *'))&&!controls.textContent.includes('Skip')){
    observer.disconnect();
    if(grant('orbit'))try{sessionStorage.setItem(prefix+'pending','1')}catch{}
   }
  }
  observer.observe(document.getElementById('screen'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
  check();
  return;
 }
 if(!document.querySelector('.hero'))return;
 document.addEventListener('DOMContentLoaded',()=>{
 const levels=[[0,'Rookie'],[50,'Explorer'],[120,'Adventurer'],[200,'Ace'],[260,'Legend']];
 const button=document.createElement('button');
 button.id='xp-open';
 button.type='button';
 button.setAttribute('aria-haspopup','dialog');
 button.title='View achievements';
 document.querySelector('.mode-row').append(button);
 const panel=document.createElement('dialog');
 panel.id='xp-panel';
 panel.setAttribute('aria-labelledby','xp-title');
 panel.innerHTML=`<div class="xp-top"><h2 id="xp-title">Achievements</h2><button aria-label="Close achievements" autofocus>×</button></div>
 <div class="xp-rank"><strong></strong><progress max="260" aria-label="Total XP"></progress><div></div></div>
 <ul>${badges.map(([,name,xp,hint,icon])=>'<li><span aria-hidden="true">'+icon+'</span><div><b>'+name+'</b><small>'+hint+'</small></div><em>+'+xp+' XP</em></li>').join('')}</ul><footer></footer>`;
 const toast=document.createElement('div');
 toast.id='xp-toast';
 toast.setAttribute('role','status');
 toast.hidden=true;
 document.body.append(panel,toast);
 button.onclick=()=>panel.showModal();
 panel.querySelector('button').onclick=()=>panel.close();
 function render(){
  const total=badges.reduce((sum,[id,,xp])=>sum+(earned.has(id)?xp:0),0);
  const rank=levels.filter(([min])=>total>=min).length;
  button.innerHTML='<span aria-hidden="true">🏆</span> '+total+' XP';
  button.setAttribute('aria-label','Achievements, '+total+' XP');
  panel.querySelector('strong').textContent='Level '+rank+' · '+levels[rank-1][1]+'  —  '+total+' XP';
  panel.querySelector('progress').value=total;
  panel.querySelector('.xp-rank div').textContent=earned.size+' of 6 badges · '+(rank===5?'All unlocked!':(levels[rank][0]-total)+' XP to '+levels[rank][1]);
  panel.querySelectorAll('li').forEach((li,i)=>{
   const got=earned.has(badges[i][0]);
   li.classList.toggle('won',got);
   li.querySelector('em').textContent=(got?'✓ ':'+')+badges[i][2]+' XP';
   li.querySelector('em').setAttribute('aria-label',(got?'Unlocked, ':'Locked, ')+badges[i][2]+' XP');
  });
  panel.querySelector('footer').textContent=saved?'Saved in this browser · Each badge counts once.':'Storage unavailable · Progress may reset on reload.';
 }
 const queue=new Set();
 let busy=false;
 function notify(){
  if(!queue.size||busy||document.hidden)return;
  if(document.querySelector('dialog[open]')){
   busy=true;setTimeout(()=>{busy=false;notify()},400);return;
  }
  const id=queue.values().next().value;
  queue.delete(id);
  const [,name,xp,,icon]=badges.find(b=>b[0]===id);
  toast.hidden=false;
  toast.textContent=icon+'  '+name+'  ·  +'+xp+' XP';
  busy=true;
  setTimeout(()=>{toast.hidden=true;busy=false;notify()},2750);
 }
 function unlock(id){
  if(!grant(id))return;
  render();queue.add(id);notify();
 }
 function sync(){
  read();
  try{if(sessionStorage.getItem(prefix+'pending')){
   sessionStorage.removeItem(prefix+'pending');
   earned.add('orbit');queue.add('orbit');
  }}catch{}
  render();notify();
 }
 addEventListener('pageshow',sync);
 addEventListener('storage',sync);
 document.addEventListener('visibilitychange',notify);
 sync();
 unlock('visit');
 const projects=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){projects.disconnect();unlock('projects')}
 },{rootMargin:'0px 0px -30% 0px'});
 projects.observe(document.getElementById('projects'));
 for(const [selector,id] of [['#assistant','chat'],['#pj-dialog','prank']]){
  const el=document.querySelector(selector);
  if(el)new MutationObserver(()=>{if(el.open)unlock(id)}).observe(el,{attributes:true,attributeFilter:['open']});
 }
 const retro=()=>{if(document.documentElement.classList.contains('retro'))unlock('retro')};
 new MutationObserver(retro).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 retro();
 });
})();
