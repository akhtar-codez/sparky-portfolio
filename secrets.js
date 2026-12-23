'use strict';
(() => {
  const logo = document.querySelector('.brand');
  const greeting = document.getElementById('secret-greeting');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let dismiss, burst;
  function announce(message) {
    clearTimeout(dismiss);
    greeting.textContent = message;
    dismiss = setTimeout(() => { greeting.textContent = ''; }, 4600);
  }

  function celebrate() {
    burst?.remove();
    if (reduced.matches || !Element.prototype.animate) {
      announce('✦ You found the pixel party!');
      return;
    }
    const box = logo.querySelector('img').getBoundingClientRect();
    const layer = document.createElement('div');
    burst = layer;
    layer.className = 'pixel-party';
    layer.setAttribute('aria-hidden','true');
    layer.style.left = (box.left + box.width / 2) + 'px';
    layer.style.top = (box.top + box.height / 2) + 'px';
    document.body.append(layer);
    const colours = ['var(--blue)', '#ffae33', '#fb578c', '#31c8ae', '#916bff'];
    const reach = Math.min(460, innerWidth * .76);
    for (let i = 0; i < 54; i++) {
      const pixel = document.createElement('i');
      pixel.style.background = colours[i % colours.length];
      layer.append(pixel);
      const dx = (Math.random() - .25) * reach;
      const dy = -30 - Math.random() * 105;
      const spin = Math.random() * 640 - 320;
      const frames = Array.from({length:21},(_,j) => {
        const t = j / 20;
        const y = dy * 3 * t + 570 * t * t;
        return {
          transform:'translate('+dx*t+'px,'+y+'px) rotate('+spin*t+'deg)',
          opacity:Math.min(1,(1-t)*4)
        };
      });
      pixel.animate(frames,{duration:950+Math.random()*540,fill:'forwards'});
    }
    setTimeout(() => layer.remove(), 1550);
  }
  reduced.addEventListener('change',()=>burst?.remove());
  let taps = 0, start = 0;
  logo.addEventListener('click',event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const now = performance.now();
    if (!taps || now - start > 1600) { start = now; taps = 0; }
    if (++taps === 3) { taps = 0; celebrate(); }
  });

  // Only track progress through the word. Never collect the visitor's input.
  const word = 'sparky';
  let matched = 0, last = 0;
  const reset = () => { matched = 0; };
  window.addEventListener('blur',reset);
  document.addEventListener('focusin',reset);
  document.addEventListener('keydown',event => {
    if (event.repeat || event.key === 'Shift') return;
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
        event.isComposing || event.target.isContentEditable ||
        event.target.closest?.('input, textarea, select, [role="textbox"], [role="combobox"], dialog') ||
        document.querySelector('dialog[open]')) return reset();
    const now = performance.now();
    if (now - last > 1500) reset();
    last = now;
    const key = event.key.toLowerCase();
    matched = key === word[matched] ? matched + 1 : Number(key === word[0]);
    if (matched === word.length) {
      reset();
      document.dispatchEvent(new Event('sparky:hello'));
      announce('Psst! It’s Sparky. You found me! Akhtar still thinks I’m asleep.');
    }
  });
})();
