// Resolve the palette before first paint, even if browser storage is disabled.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'portfolio.theme';
  let choice = null;
  const valid = value => value === 'light' || value === 'dark';
  try {
    const saved = localStorage.getItem(key);
    if (valid(saved)) choice = saved;
  } catch {}
  let toggle;
  function apply() {
    const name = choice || (system.matches ? 'dark' : 'light');
    root.dataset.theme = name;
    document.querySelector('meta[name="theme-color"]').content = name === 'dark' ? '#0a1020' : '#fcfcfb';
    if (toggle) {
      toggle.title = name === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      toggle.setAttribute('aria-label', toggle.title);
    }
  }
  apply();
  system.addEventListener('change', () => { if (!choice) apply(); });
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    choice = valid(event.newValue) ? event.newValue : null;
    apply();
  });
  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('#theme-toggle');
    apply();
    toggle.addEventListener('click', () => {
      choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, choice); } catch {}
      apply();
    });
  });
})();

// Apply the saved accent before the first paint, independently of light/dark mode.
(() => {
  const root = document.documentElement;
  const key = 'portfolio.accent';
  const colours = ['cobalt','violet','teal','rose','amber'];
  let panel;
  function apply(value) {
    const colour = colours.includes(value) ? value : 'cobalt';
    root.dataset.accent = colour;
    if (panel) panel.querySelector('input[value="' + colour + '"]').checked = true;
  }
  function select(value) {
    apply(value);
    try { localStorage.setItem(key,root.dataset.accent); } catch {}
  }
  try { apply(localStorage.getItem(key)); } catch { apply(null); }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
  document.addEventListener('DOMContentLoaded', () => {
    panel = document.getElementById('accents');
    apply(root.dataset.accent);
    document.getElementById('accent-open').onclick = () => {
      document.querySelector('.menu[aria-expanded="true"]')?.click();
      panel.showModal();
      panel.querySelector('input:checked').focus();
    };
    panel.onchange = event => select(event.target.value);
    document.getElementById('accent-reset').onclick = () => select('cobalt');
    document.getElementById('accent-done').onclick = () => panel.close();
  });
})();
