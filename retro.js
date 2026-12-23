(() => {
  const root = document.documentElement;
  const key = 'portfolio.retro';
  let toggle;
  function apply(enabled) {
    root.classList.toggle('retro',enabled);
    if (!toggle) return;
    toggle.setAttribute('aria-pressed',String(enabled));
    toggle.title = enabled ? 'Return to modern design' : 'Switch to retro mode';
    toggle.querySelector('small').textContent = enabled ? 'ON' : 'OFF';
  }
  try { apply(localStorage.getItem(key)==='on'); } catch { apply(false); }
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) apply(e.newValue === 'on');
  });
  document.addEventListener('DOMContentLoaded', () => {
    const status = document.querySelector('.intro .status') || document.querySelector('.status');
    const row = document.createElement('div');
    row.className = 'mode-row';
    if (status) { status.before(row); row.append(status); }
    else document.querySelector('.intro').prepend(row);
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.id = 'retro-mode';
    toggle.setAttribute('aria-label','Retro mode');
    toggle.innerHTML = '<svg viewBox="0 0 18 14" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 0h2v2H3zm10 0h2v2h-2zM5 2h8v2h3v2h2v6h-2V8h-2v4H4V8H2v4H0V6h2V4h3zm0 4v2h2V6zm6 0v2h2V6zM2 12h3v2H2zm11 0h3v2h-3z"/></svg>Retro mode <small aria-hidden="true"></small>';
    row.append(toggle);
    apply(root.classList.contains('retro'));
    toggle.onclick = () => {
      const on = !root.classList.contains('retro');
      apply(on);
      try { localStorage.setItem(key,on?'on':'off'); } catch {}
    };
  });
})();
