'use strict';
(() => {
  const mascot = document.querySelector('.computer');
  const face = document.querySelector('#custom-face');
  const screen = mascot.querySelector('.mood-screen');
  const eyes = screen.querySelector('.sparky-eyes');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let visible = false, awake = false, blinkTimer, moodTimer, frame = 0;
  let pointer;
  function scheduleBlink() {
    blinkTimer = setTimeout(() => {
      mascot.classList.add('blinking');
      blinkTimer = setTimeout(() => {
        mascot.classList.remove('blinking');
        scheduleBlink();
      }, 145);
    }, 3000 + Math.random() * 3200);
  }
  const idle = ['cute','curious','happy','cute','wink','cute','sleepy','happy'];
  const reactions = ['love','wink','happy'];
  let idleIndex = 0, reactionIndex = 0;
  function showMood(name, duration) {
    if (!awake) return;
    clearTimeout(moodTimer);
    screen.dataset.mood = name;
    queueLook();
    moodTimer = setTimeout(nextMood, duration);
  }
  function nextMood() {
    const name = idle[idleIndex++ % idle.length];
    showMood(name, {cute:5200, curious:2800, happy:3300, wink:900, sleepy:1600}[name]);
  }
  function react(){
    if (!awake) return;
    showMood(reactions[reactionIndex++ % reactions.length], 1350);
  }
  // Remember the last mouse position even while the hero is off screen.
  // Layout reads and animation frames only run when the face can respond.
  function look(){
    frame = 0;
    if (!awake || !pointer) return;
    const box = screen.getBoundingClientRect();
    const x = pointer.x - (box.left + box.width * .41);
    const y = pointer.y - (box.top + box.height * .30);
    const distance = Math.max(box.width * .2, Math.hypot(x,y), 1);
    eyes.style.setProperty('--look-x', (x / distance * 13) + 'px');
    eyes.style.setProperty('--look-y', (y / distance * 12) + 'px');
  }
  function queueLook(){
    if (awake && pointer && !frame) frame = requestAnimationFrame(look);
  }
  function track(e){
    if(e.pointerType !== 'mouse') return;
    pointer = {x:e.clientX, y:e.clientY};
    queueLook();
  }
  function center(){
    cancelAnimationFrame(frame);
    frame = 0;
    eyes.style.removeProperty('--look-x');
    eyes.style.removeProperty('--look-y');
  }
  function forget(){
    pointer = null;
    center();
  }
  function sync(){
    const active = visible && !document.querySelector("#boot[open]") && motion.matches && face.hidden && !document.hidden;
    if(active === awake) return;
    awake = active;
    mascot.classList.toggle('awake',awake);
    if(awake){
      scheduleBlink();
      idleIndex = 0;
      nextMood();
    }else{
      clearTimeout(blinkTimer);
      clearTimeout(moodTimer);
      mascot.classList.remove('blinking');
      screen.dataset.mood = 'cute';
      center();
    }
  }
  document.querySelector('#boot')?.addEventListener('close',sync,{once:true});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(mascot);
  new MutationObserver(sync).observe(face,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',sync);
  window.addEventListener('pointermove',track,{passive:true,capture:true});
  window.addEventListener('scroll',queueLook,{passive:true});
  window.addEventListener('resize',queueLook);
  mascot.addEventListener('transitionend',queueLook);
  document.addEventListener('pointerleave',forget);
  window.addEventListener('blur',forget);
  mascot.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') react(); });
  document.addEventListener('sparky:hello', () => showMood('love', 2200));
  mascot.addEventListener('focus',()=>{if(mascot.matches(':focus-visible'))react()});
  // A short touch reaction precedes the same chat action used by mouse and keyboard.
  let waiting = false;
  mascot.addEventListener('click',event=>{
    if(!awake || event.pointerType!=='touch')return;
    event.stopImmediatePropagation();
    if(waiting)return;
    waiting=true;
    react();
    setTimeout(()=>{
      waiting=false;
      if(!document.hidden && !document.querySelector('dialog[open]')) openChat();
    },260);
  },true);
})();
