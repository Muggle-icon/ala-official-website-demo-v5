(() => {
  const area = document.querySelector('.cover-photo');
  const art = area.querySelector('.cover-visual');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.max(-1, Math.min(1, n));
  let frame = 0;
  let clientX, clientY;

  function tilt() {
    frame = 0;
    // Measure the stationary wrapper, never the transformed photo.
    const bounds = area.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = clamp(((clientX - bounds.left) / bounds.width - .5) * 2.5);
    const y = clamp(((clientY - bounds.top) / bounds.height - .5) * 2);
    art.style.setProperty('--yaw', (x * 1.25).toFixed(3) + 'deg');
    art.style.setProperty('--pitch', (-y * .7).toFixed(3) + 'deg');
    art.style.setProperty('--shift', (x * .32).toFixed(3) + '%');
    art.toggleAttribute('data-following', true);
  }

  function follow(event) {
    if (reduced.matches || !event.isPrimary) return;
    clientX = event.clientX;
    clientY = event.clientY;
    if (!frame) frame = requestAnimationFrame(tilt);
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    art.removeAttribute('data-following');
    for (const prop of ['--yaw','--pitch','--shift']) art.style.removeProperty(prop);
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
