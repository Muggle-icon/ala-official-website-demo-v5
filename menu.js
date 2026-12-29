(() => {
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('.site-nav');
  const toggle = nav.querySelector('.nav-toggle');
  const panel = nav.querySelector('.nav-panel');
  const compact = matchMedia('(max-width: 860px)');

  const opened = () => toggle.getAttribute('aria-expanded') === 'true';
  function setOpen(state) {
    toggle.setAttribute('aria-expanded',String(state));
    panel.inert = compact.matches && !state;
  }
  setOpen(false);
  toggle.addEventListener('click', () => setOpen(!opened()));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', e => { if (opened() && !nav.contains(e.target)) setOpen(false); });
  document.addEventListener('focusin', e => { if (opened() && !nav.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && opened()) {
      setOpen(false);
      toggle.focus({preventScroll:true});
    }
  });
  compact.addEventListener('change', () => setOpen(false));
  window.addEventListener('pagehide', () => setOpen(false));
})();
