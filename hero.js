(() => {
  const hero = document.querySelector('.cover-ala');
  const portrait = hero.querySelector('.cover-portrait');
  const backdrop = hero.querySelector('.cover-plinth');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Integrate a damped spring in seconds so high-refresh displays have the same weight.
  const axes = [{x:0,v:0,goal:0}, {x:0,v:0,goal:0}];
  let active = false, frame = 0, last = 0, lastScroll = scrollY;
  function tick(time) {
    frame = 0;
    const dt = Math.min(1/30,(time - last) / 1000);
    last = time;
    let moving = false;
    for (const axis of axes) {
      axis.v += ((axis.goal - axis.x)*123 - axis.v*15) * dt;
      axis.x += axis.v * dt;
      if (Math.abs(axis.goal-axis.x)+Math.abs(axis.v) < .002) {
        axis.x = axis.goal;
        axis.v = 0;
      } else moving = true;
    }
    const [x,y] = axes.map(axis => Math.max(-1.15, Math.min(1.15, axis.x)));
    // Scale from the seat. The figure stays grounded as it leans forward.
    portrait.style.transform = 'translate3d('+x*2.85+'%,0,0) scale('+(1+y*.034)+')';
    backdrop.style.transform = 'translate3d('+(-x*1.85)+'%,0,0) scaleY('+(1-y*.024)+')';
    backdrop.style.transformOrigin = '50% 100%';
    if (moving) frame = requestAnimationFrame(tick);
  }
  function request() {
    if (!active || frame || reduced.matches || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function aim(e) {
    if (!active || reduced.matches || !e.isPrimary) return;
    const r = hero.getBoundingClientRect();
    axes[0].goal = (e.clientX-r.left)/r.width*2-1;
    axes[1].goal = 1-(e.clientY-r.top)/r.height*2;
    request();
  }
  function release() {
    axes.forEach(axis => axis.goal=0);
    request();
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    axes.forEach(axis => axis.x=axis.goal=axis.v=0);
    portrait.style.removeProperty('transform');
    backdrop.style.removeProperty('transform');
    lastScroll = scrollY;
  }
  hero.addEventListener('pointermove',aim,{passive:true});
  hero.addEventListener('pointerdown',e=>{
    aim(e);
    if (e.isPrimary && !reduced.matches && !e.target.closest('.cover-copy')) axes[1].v=-5;
  },{passive:true});
  for (const event of ['pointercancel','pointerleave']) hero.addEventListener(event,release);
  hero.addEventListener('pointerup',e=>{ if(e.pointerType !== 'mouse') release(); });
  window.addEventListener('blur',release);
  window.addEventListener('scroll',()=>{
    const delta = scrollY - lastScroll;
    lastScroll = scrollY;
    if (!active || reduced.matches || !delta) return;
    axes[1].v = Math.max(-6,Math.min(6,axes[1].v+delta*.045));
    request();
  },{passive:true});
  new IntersectionObserver(([entry])=>{ active=entry.isIntersecting; reset(); }).observe(hero);
  reduced.addEventListener('change',reset);
  document.addEventListener('visibilitychange',reset);
})();
