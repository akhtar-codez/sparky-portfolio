'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const projects = [
  {
    id:'sentinel',name:'Sentinel AI',type:['AI / ML','Backend'],tags:['Python','FastAPI','YOLO'],
    summary:'A searchable record of potential threats detected in live camera feeds.',
    problem:'A detection on a live feed disappears as the video moves on. Operators need a way to find an event later, even if they only remember the camera or the approximate time.',
    role:'I led backend integration on a three-person team. I defined the data that our vision pipeline sends to FastAPI, stored detection events and added filters for camera, confidence, date and threat level.',
    detail:'The /detect endpoint validates incoming events. /logs returns matching records in pages, while /stats groups detections by day and threat level. I also tested high-threat alerts with a mock email sender.'
  },
  {
    id:'storage',name:'Distributed File Storage',type:['Backend'],tags:['Java','Spring Boot','JPA'],
    summary:'A Java service that separates file metadata from the storage of file contents.',
    problem:'A file has two parts to manage. Users need to find it by its metadata, while the storage layer needs to know where the bytes live.',
    role:'I led development of the Spring Boot backend in a team of three. I built the metadata model, repository and service layer, and standardized API responses and error handling.',
    detail:'Spring Data JPA persists the metadata. A separate storage engine handles file contents. We tested the storage component independently while working toward file chunking across nodes.'
  },
  {
    id:'rag',name:'RAG Interview Assistant',type:['AI / ML'],tags:['Java 21','Spring AI','Spring Boot'],
    summary:'An interview prep assistant designed to answer questions from study notes.',
    problem:'When I revise for an interview, the answer I need is often buried in my own notes. I wanted a way to ask a question and find the relevant material quickly.',
    role:'I’m developing a Java 21 application with Spring Boot and Spring AI to explore retrieval-augmented generation (RAG).',
    detail:'The design splits notes into smaller passages, represents them as embeddings and retrieves relevant passages for each question. Those passages give the language model context for its answer.'
  }
];
const nav=$('nav'), menu=$('.menu');
function toggleMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.querySelector('use').setAttribute('href',open?'#x':'#menu');
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
const destinations = $$('nav a').map(link => ({link, section:$(link.hash)}));
const stickyHeader = $('header');
function updateNav(){
  const threshold = Math.max(stickyHeader.offsetHeight + 8, innerHeight * .33);
  let active = destinations[0];
  for (const item of destinations) {
    if(item.section.getBoundingClientRect().top <= threshold) active = item;
  }
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) {
    // On tall screens About and Contact may share the same final scroll position.
    const requested = destinations.find(item => item.link.hash === location.hash);
    active = requested && requested.section.getBoundingClientRect().top >= stickyHeader.offsetHeight - 3
      ? requested : destinations.at(-1);
  }
  if (active.link.hasAttribute('aria-current')) return;
  for (const {link} of destinations) {
    if (link === active.link) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
let navFrame = 0;
function queueNav(){
  if (navFrame) return;
  navFrame = requestAnimationFrame(() => { navFrame = 0; updateNav(); });
}
window.addEventListener('scroll',queueNav,{passive:true});
window.addEventListener('resize',queueNav);
window.addEventListener('hashchange',queueNav);
window.addEventListener('pageshow',queueNav);
document.addEventListener('toggle',queueNav,true);
const tags=p=>'<span class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</span>';
projects.forEach((p,i)=>{
  const b=document.createElement('button');
  b.className='card';
  b.setAttribute('aria-label','View '+p.name);
  b.innerHTML='<span class="artwork" style="--pos:'+['0.12%','50%','99.88%'][i]+'"></span><span class="card-title">'+p.name+'<svg><use href="#plus"/></svg></span><span class="summary">'+p.summary+'</span>'+tags(p);
  b.onclick=()=>showProject(p);
  $('.cards').append(b);
});
$$('.filters button').forEach(b=>b.onclick=()=>{
  $$('.filters button').forEach(other=>other.setAttribute('aria-pressed',b===other));
  $$('.card').forEach((c,i)=>c.hidden=b.textContent!=='All'&&!projects[i].type.includes(b.textContent));
  updateNav();
});
function showProject(p){
  const modal=$('#project');
  $('#case').innerHTML='<h2 id="project-title">'+p.name+'</h2>'+tags(p)+'<h3>The problem</h3><p>'+p.problem+'</p><h3>My contribution</h3><p>'+p.role+'</p><h3>How it works</h3><p>'+p.detail+'</p>';
  if(p.id==='storage'){
    const link=document.createElement('a');
    link.href='https://github.com/akhtar-codez/Distributed-file-storage-system';
    link.target='_blank';link.rel='noopener';link.className='btn dark';link.textContent='View on GitHub';
    $('#case').append(link);
  }
  modal.showModal();modal.scrollTop=0;
}
$$('dialog:not(#boot)').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.onclick=e=>{
    if(e.target!==d)return;
    const box=d.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)d.close();
  };
});
$('#copyemail').onclick=async()=>{
  const message=$('.email small');
  try{await navigator.clipboard.writeText($('.email a').textContent);message.textContent='Copied!'}
  catch{message.textContent='Select the address to copy it.'}
  setTimeout(()=>message.textContent='',2800);
};
const responses={
  arcade:'Try Ash Orbit, a 3D survival game set on Kepler-9. You can also test your reaction time or draw a new face for me in the pixel studio.',
  bio:'Akhtar Hussain Shah is a final-year computer science student from Nagaon, Assam. He builds Java and Python backends, works on applied AI, and is a co-inventor on two patent applications.',
  skills:'Akhtar works mainly with Java, Python, Spring Boot and FastAPI. He uses SQL, JPA and SQLite for persistence, OpenCV and YOLO for computer vision, and Git for team development. He also codes in C and C++.',
  backend:'Akhtar led backend work on two three-person projects. He built the Spring Boot metadata layer for distributed storage and connected a computer vision pipeline to a searchable FastAPI event log for Sentinel AI.',
  java:'His Java work includes a Spring Boot file metadata service using JPA and an interview assistant built around Java 21 and Spring AI. The storage project is the best place to see his backend work.',
  ai:'On Sentinel AI, Akhtar connected Python and FastAPI to a vision pipeline using YOLO and OpenCV. He’s also exploring retrieval-augmented generation with a Java interview assistant.',
  projects:'Akhtar’s selected projects cover real-time detection, distributed file storage and AI-assisted interview prep. Choose a project below to read about his contribution.',
  sentinel:'Akhtar led backend integration for Sentinel AI. FastAPI validates detection events, saves them and lets users search by camera, time, threat level and confidence. A statistics endpoint shows patterns over time.',
  storage:'For the Distributed File Storage System (DFSS), Akhtar built a Java and Spring Boot service that keeps file metadata separate from the storage engine. He worked on JPA persistence, error handling and API responses.',
  rag:'Akhtar is building an interview study tool with Java 21, Spring Boot and Spring AI. Its retrieval design finds relevant passages in study notes and uses them to ground a language model’s response.',
  education:'Akhtar is pursuing a B.Tech in Computer Science and Engineering at Chandigarh Group of Colleges, Landran (2023–2027). His résumé lists a CGPA of 8.1/10.',
  research:'Akhtar is a co-inventor on two patent applications filed in 2026. One covers a smart study desk with eye tracking and emotion detection. The other focuses on prioritizing diabetic retinopathy screening. Both are listed as applications.',
  contact:'Reach Akhtar at akhtarshah8011@gmail.com or connect with him on LinkedIn. You can also explore his code on GitHub.',
  resume:'Here’s Akhtar’s one-page résumé with his education, technical skills, projects and patent applications.',
  hire:'Akhtar is looking for backend and applied AI roles as he finishes his degree in 2027. His project experience includes leading backend integration in three-person teams and building APIs for vision and storage systems.',
  hello:'Hi! I can help you explore Akhtar’s portfolio. Try asking about his Java experience, research or Sentinel AI.',
  unknown:'I couldn’t match that to a portfolio topic. Try asking about a specific project, his skills, education or availability.'
};
// Reproduce the training vectorizer and linear classifier entirely in the browser.
function predict(question){
  const {labels,terms,bias}=classifier;
  const words=question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g)||[];
  const counts=new Map();
  for(const word of words)if(Object.hasOwn(terms,word))counts.set(word,(counts.get(word)||0)+1);
  const vector=Array.from(counts,([word,n])=>[terms[word],(1+Math.log(n))*terms[word][0]]);
  const norm=Math.hypot(...vector.map(([,value])=>value));
  if(!norm){
    const short=words.join(' ');
    if(/^(who is |tell me about |about |introduce )?(akhtar( hussain shah)?|him|yourself)$/.test(short))return 'bio';
    if(/^(who are you|what can you do|how are you)$/.test(short))return 'hello';
    return 'unknown';
  }
  const scores=bias.map((b,i)=>vector.reduce((sum,[row,value])=>sum+row[i+1]*value/norm,b));
  const best=Math.max(...scores);
  const confidence=1/scores.reduce((sum,s)=>sum+Math.exp(s-best),0);
  return confidence>=.25?labels[scores.indexOf(best)]:'unknown';
}
const assistant=$('#assistant'), historyBox=$('.history'), input=$('#chat input');
const related={projects:projects,java:[projects[1],projects[2]],ai:[projects[0],projects[2]],backend:projects.slice(0,2)};
const prompts=['Show projects','Java skills','Play games','Contact'];
function ask(q){
  if(!q.trim())return;
  const intent=predict(q);
  const user=document.createElement('div');user.className='question';user.textContent=q;
  const answer=document.createElement('div');answer.className='answer';answer.textContent=responses[intent];
  for(const p of related[intent]||projects.filter(p=>p.id===intent)){
    const b=document.createElement('button');b.textContent=p.name;
    b.onclick=()=>showProject(p);answer.append(b);
  }
  if(intent==='arcade'){
    const play=document.createElement('a');
    play.href='ash-orbit.html';play.textContent='Play Ash Orbit';
    const browse=document.createElement('a');
    browse.href='#playground';browse.textContent='Explore the Playground';
    browse.onclick=()=>assistant.close();
    answer.append(play,browse);
  }
  const links={contact:['.email a','.socials a:nth-child(2)','.socials a:first-child'],resume:['.resume'],hire:['.resume','.email a']};
  for(const selector of links[intent]||[]){
    const source=$(selector),a=source.cloneNode(false);
    a.className='';a.textContent=source.getAttribute('aria-label')||(source.download!==undefined&&source.hasAttribute('download')?'Download résumé':'Email Akhtar');answer.append(a);
  }
  historyBox.append(user,answer);historyBox.scrollTop=historyBox.scrollHeight;
  input.value='';
}
function openChat(question){
  if(!assistant.open)assistant.showModal();
  if(question)ask(question);
  input.focus();
}
prompts.forEach(p=>{const b=document.createElement('button');b.textContent=p;b.onclick=()=>ask(p);$('#suggestions').append(b)});
$$('[data-ask]').forEach(b=>b.onclick=()=>openChat(b.dataset.ask));
$('#chat').onsubmit=e=>{e.preventDefault();ask(input.value);input.focus()};
updateNav();
