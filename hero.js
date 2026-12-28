(() => {
  const area = document.querySelector('.cover-photo');
  const art = area.querySelector('.cover-visual');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.max(-1, Math.min(1, n));
  let frame = 0;
  let clientX;

  function tilt() {
    frame = 0;
    // Measure the stationary wrapper, never the transformed photo.
    const bounds = area.getBoundingClientRect();
    if (!bounds.width) return;
    const x = clamp(2 * (clientX - bounds.left) / bounds.width - 1);
    // Yaw only. Keep the bottom edge anchored and the centre still.
    art.style.setProperty('--yaw', (x * .7).toFixed(3) + 'deg');
  }

  function follow(event) {
    if (reduced.matches || !event.isPrimary) return;
    clientX = event.clientX;
    if (!frame) frame = requestAnimationFrame(tilt);
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    art.style.removeProperty('--yaw');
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
