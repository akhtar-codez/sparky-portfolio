// Content remains visible without JavaScript, on deep links and for keyboard users.
(() => {
  if (!('IntersectionObserver' in window)) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  if (!motion.matches) return;

  function finish(event) {
    if (event.animationName === 'section-arrive') event.target.classList.remove('arriving');
  }
  document.addEventListener('animationend', finish);
  document.addEventListener('animationcancel', finish);

  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (motion.matches && !target.matches(':focus-within')) target.classList.add('arriving');
    }
  });

  // Animate the cards and widgets individually on phones, where they stack vertically.
  const items = document.querySelectorAll(
    '#projects .sectionHead, #projects .card, #play-title, #playground article, #about > div, #contact'
  );
  for (const item of items) {
    const rect = item.getBoundingClientRect();
    if (rect.top >= innerHeight || rect.bottom <= 0) observer.observe(item);
  }

  motion.addEventListener('change', () => {
    if (!motion.matches) {
      observer.disconnect();
      items.forEach(item => item.classList.remove('arriving'));
    }
  });
})();
