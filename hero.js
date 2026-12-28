(() => {
  const area = document.querySelector('.cover-photo');
  const art = area.querySelector('.cover-visual');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.max(-1, Math.min(1, n));
  let frame = 0;
  let clientX;

  function slide() {
    frame = 0;
    // Measure the stationary wrapper, never the transformed photo.
    const bounds = area.getBoundingClientRect();
    if (!bounds.width) return;
    const x = clamp(2 * (clientX - bounds.left) / bounds.width - 1);
    const distance = Math.min(6, bounds.width * .008);
    art.style.setProperty('--shift', (x * distance).toFixed(2) + 'px');
  }

  function follow(event) {
    if (reduced.matches || !event.isPrimary) return;
    clientX = event.clientX;
    if (!frame) frame = requestAnimationFrame(slide);
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    art.style.removeProperty('--shift');
  }

  for (const type of ['pointerenter','pointermove','pointerdown']) {
    area.addEventListener(type, follow, {passive:true});
  }
  area.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') reset(); });
  area.addEventListener('pointerleave', reset);
  area.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('resize', reset);
  document.addEventListener('visibilitychange', reset);
  reduced.addEventListener('change', reset);
})();
