(() => {
  const boot = document.getElementById('boot');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'portfolio.sparkyKnock.v1';
  const button = boot.querySelector('#knock');
  const screen = button.querySelector('svg');
  const messages = [
    ['Hmm…', 'Two more taps'],
    ['Is someone there?', 'One last tap'],
    ['Hey, I’m Sparky!', 'Welcome to Akhtar’s portfolio']
  ];
  let step = 0, timer, bounce;
  const wakeEyes = screen.querySelector('.wake-eyes');
  function look(event) {
    if (event.pointerType !== 'mouse' || step === 0 || step === 3) return;
    const rect = screen.getBoundingClientRect();
    const dx = event.clientX - rect.left - rect.width / 2;
    const dy = event.clientY - rect.top - rect.height * .36;
    const distance = Math.max(95, Math.hypot(dx,dy));
    wakeEyes.style.transform = 'translate(' + dx/distance*10 + 'px,' + dy/distance*6 + 'px)';
  }
  function finish() {
    clearTimeout(timer);
    motion.removeEventListener('change', finish);
    window.removeEventListener('pagehide', finish);
    window.removeEventListener('hashchange', finish);
    if (boot.open) boot.close();
    boot.remove();
  }
  function zoom() {
    const rect = screen.getBoundingClientRect();
    const x = innerWidth / 2 - rect.left - rect.width / 2;
    const y = innerHeight / 2 - rect.top - rect.height * .4;
    const scale = Math.max(innerWidth / rect.width, innerHeight / rect.height) * 3;
    const timing = {duration:1000,fill:'forwards'};
    screen.animate([
      {transform:'scale(1)',easing:'ease-out'},
      {transform:'scale(.94)',offset:.22,easing:'cubic-bezier(.55,0,.25,1)'},
      {transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}
    ],timing);
    for (const el of boot.querySelectorAll('#wake-status,.steps,.expression')) {
      el.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'});
    }
    boot.animate([{opacity:1,offset:.58},{opacity:0}],timing).onfinish = finish;
    timer = setTimeout(finish,1100);
  }
  function tap() {
    if (step >= messages.length) return;
    bounce?.cancel();
    const [title, hint] = messages[step];
    button.querySelector('strong').textContent = title;
    button.querySelector('#wake-status span').textContent = hint;
    button.querySelectorAll('i')[step].classList.add('lit');
    boot.dataset.step = String(++step);
    const direction = step === 2 ? -1 : 1;
    bounce = screen.animate(['scale(1)','translateY(-10px) rotate('+direction*4+'deg)','scale(1)']
      .map(transform=>({transform})),{duration:340,easing:'ease-out'});
    if (step === messages.length) {
      wakeEyes.style.transform = '';
      timer = setTimeout(zoom,760);
    }
  }
  try {
    if (location.hash || motion.matches || !boot.showModal || !screen.animate ||
        !document.getElementById('boot-style').sheet || localStorage.getItem(key)) return boot.remove();
    button.onclick = tap;
    boot.onpointermove = look;
    boot.querySelector('#skip-intro').onclick = finish;
    boot.oncancel = finish;
    boot.onkeydown = event => {
      if (event.repeat && ['Enter',' '].includes(event.key)) event.preventDefault();
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') finish();
    };
    motion.addEventListener('change', finish);
    window.addEventListener('pagehide', finish);
    window.addEventListener('hashchange', finish);
    boot.showModal();
    localStorage.setItem(key, 'seen');
  } catch { finish(); }
})();
