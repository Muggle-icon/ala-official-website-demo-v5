(() => {
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('.site-nav');
  const list = nav.querySelector('.nav-list');
  const toggle = nav.querySelector('.nav-toggle');
  const panel = nav.querySelector('.nav-panel');
  const compact = matchMedia('(max-width: 860px)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  let over;

  // One surface follows the pointer. Never move the current-page indicator
  // on hover, and let regular anchors handle history and opening new tabs.
  function shine(link) {
    const rect = link.getBoundingClientRect();
    list.style.setProperty('--surface-x', (rect.left - list.getBoundingClientRect().left) + 'px');
    list.style.setProperty('--surface-width', rect.width + 'px');
    if (!over) {
      // Place a fresh highlight at its destination before fading it in.
      getComputedStyle(list,'::before').transform;
      list.classList.add('tracking');
    }
    over = link;
  }
  function clear() {
    list.classList.remove('tracking');
    over = null;
  }
  list.addEventListener('pointerover', event => {
    const link = event.target.closest('.nav-link');
    if (link && link !== over && !compact.matches && pointer.matches && event.pointerType !== 'touch') shine(link);
  });
  list.addEventListener('pointerleave',clear);
  list.addEventListener('pointercancel',clear);
  document.fonts.ready.then(() => { if (over) shine(over); });
  window.addEventListener('resize', () => { if (over) shine(over); });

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
  compact.addEventListener('change', () => { clear(); setOpen(false); });
  window.addEventListener('pagehide', () => { clear(); setOpen(false); });
  window.addEventListener('blur',clear);
})();
