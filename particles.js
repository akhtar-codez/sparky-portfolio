'use strict';
(() => {
  const art = document.querySelector('.art');
  const hero = art.closest('.hero');
  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const ns = 'http://www.w3.org/2000/svg';
  const field = document.createElementNS(ns, 'svg');
  field.classList.add('particle-field');
  field.setAttribute('aria-hidden', 'true');
  field.setAttribute('focusable', 'false');

  let dots = [], frame = 0, previous = 0, cursor = null;
  const radius = 108;

  function layout() {
    reset();
    const {width, height} = field.getBoundingClientRect();
    if (!width || !height) return;
    const fragment = document.createDocumentFragment();
    dots = [];
    const gap = 19;
    for (let y = height / 2 % gap; y < height; y += gap) {
      for (let x = width / 2 % gap; x < width; x += gap) {
        const distance = Math.hypot(x / width - .5, y / height - .5);
        if (distance < .29 || distance > .53) continue;
        const node = document.createElementNS(ns, 'circle');
        node.setAttribute('cx', x);
        node.setAttribute('cy', y);
        node.setAttribute('r', 1.18);
        node.setAttribute('opacity', .28);
        fragment.append(node);
        dots.push({node, x, y, offsetX: 0, offsetY: 0, glow: 0});
      }
    }
    field.replaceChildren(fragment);
    art.classList.add('has-particles');
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = previous = 0;
    cursor = null;
    for (const dot of dots) {
      if (!dot.glow) continue;
      dot.offsetX = dot.offsetY = dot.glow = 0;
      dot.node.removeAttribute('transform');
      dot.node.setAttribute('r', 1.18);
      dot.node.setAttribute('opacity', .28);
    }
  }

  function tick(now) {
    const elapsed = previous ? Math.max(1, now - previous) : 16;
    previous = now;
    if (cursor && now - cursor.at > 1200) cursor = null;
    const strength = cursor ? Math.min(1, Math.max(0, (cursor.at + 500 - now) / 330)) : 0;
    const ease = 1 - Math.exp(-elapsed / (strength ? 62 : 105));
    let moving = false;
    for (const dot of dots) {
      const dx = cursor ? dot.x - cursor.x : 0;
      const dy = cursor ? dot.y - cursor.y : 0;
      const distance = Math.hypot(dx, dy);
      const glow = strength * Math.max(0, 1 - distance / radius);
      if (!glow && !dot.glow) continue;
      const shift = 31 * glow * glow / Math.max(1, distance);
      dot.offsetX += (dx * shift - dot.offsetX) * ease;
      dot.offsetY += (dy * shift - dot.offsetY) * ease;
      dot.glow += (glow - dot.glow) * ease;
      if (!glow && dot.glow < .002) {
        dot.offsetX = dot.offsetY = dot.glow = 0;
        dot.node.removeAttribute('transform');
      } else {
        moving = true;
        dot.node.setAttribute('transform', 'translate(' + dot.offsetX + ' ' + dot.offsetY + ')');
      }
      dot.node.setAttribute('r', 1.18 + 1.35 * dot.glow);
      dot.node.setAttribute('opacity', .28 + .68 * dot.glow);
    }
    frame = moving ? requestAnimationFrame(tick) : 0;
    if (!frame) previous = 0;
  }

  function move(event) {
    if (event.pointerType !== 'mouse' || document.hidden) return;
    const bounds = field.getBoundingClientRect();
    if (event.clientX < bounds.left - radius || event.clientX > bounds.right + radius ||
        event.clientY < bounds.top - radius || event.clientY > bounds.bottom + radius) {
      leave();
      return;
    }
    cursor = {x: event.clientX - bounds.left, y: event.clientY - bounds.top, at: performance.now()};
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function leave() { cursor = null; }

  const size = new ResizeObserver(layout);
  function configure() {
    if (motion.matches) {
      art.prepend(field);
      size.observe(field);
      hero.addEventListener('pointermove', move, {passive:true});
      hero.addEventListener('pointerleave', leave);
    } else {
      size.disconnect();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
      reset();
      dots = [];
      field.replaceChildren();
      field.remove();
      art.classList.remove('has-particles');
    }
  }
  motion.addEventListener('change', configure);
  document.addEventListener('visibilitychange', reset);
  window.addEventListener('blur', reset);
  configure();
})();
