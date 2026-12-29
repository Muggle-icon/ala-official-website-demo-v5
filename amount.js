(() => {
  const root = document.querySelector('.amount-graphic');
  if (!root) return;
  const input = root.querySelector('input');
  const output = root.querySelector('output');
  const less = root.querySelector('.down');
  const more = root.querySelector('.up');
  const handle = root.querySelector('#knob');
  const hint = root.querySelector('#hint');
  const fill = root.querySelector('#fill');
  const bubble = root.querySelector('#bubble');
  const grab = root.querySelector('.drag-bubble');
  const outer = bubble.querySelector('.outer');
  const rim = bubble.querySelectorAll('.rim');
  const inner = bubble.querySelectorAll('.inner');
  const amount = bubble.querySelector('#amount-digits');
  const label = bubble.querySelector('#amount-type');
  const number = new Intl.NumberFormat('en-US');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const min = +input.min, max = +input.max, step = +input.step;
  // Coordinates in the SVG. Leave room at either end for the silver rim.
  const start = 292, end = 948, span = end - start;
  const clamp = n => Math.min(max, Math.max(min, min + step * Math.round((n - min) / step)));
  const fraction = n => (n - min) / (max - min);
  let display = input.valueAsNumber;
  let frame, drag, repeat, press;
  function outline(tip, inset) {
    const x = inset, y = 74 + inset, b = 341 - inset, w = 880 - inset;
    const r = 88 - inset, t = 402 - inset * 1.28, dx = 48 - inset * .16;
    return 'M' + x + ',' + (y+r) + ' Q' + x + ',' + y + ' ' + (x+r) + ',' + y +
      ' H' + (w-r) + ' Q' + w + ',' + y + ' ' + w + ',' + (y+r) +
      ' V' + (b-r) + ' Q' + w + ',' + b + ' ' + (w-r) + ',' + b +
      ' H' + (tip+dx+7) + ' q-10,0 -15,8 L' + tip + ',' + t +
      ' L' + (tip-dx+8) + ',' + (b+8) + ' q-5,-8 -15,-8 H' + (x+r) +
      ' Q' + x + ',' + b + ' ' + x + ',' + (b-r) + 'Z';
  }
  function draw(n) {
    display = n;
    const p = fraction(n);
    const x = start + span * p, box = 131 + 118 * p;
    handle.setAttribute('transform','translate(' + x + ' 465)');
    hint.setAttribute('transform','translate(' + x + ' 465)');
    fill.setAttribute('width',x-224);
    bubble.setAttribute('transform','translate(' + box + ' 0)');
    grab.style.left = (box / 1260 * 100) + '%';
    outer.setAttribute('d',outline(x-box,0));
    const framePath = outline(x-box,4), facePath = outline(x-box,16);
    rim.forEach(el => el.setAttribute('d',framePath));
    inner.forEach(el => el.setAttribute('d',facePath));
    const num = clamp(n);
    amount.textContent = '$' + number.format(num);
    label.setAttribute('x','440');
    label.setAttribute('font-size',num>=10000?'135':'150');
  }
  function render(animate) {
    cancelAnimationFrame(frame);
    const n = input.valueAsNumber, origin = display;
    const text = '$' + number.format(n) + ' MXN';
    input.setAttribute('aria-valuetext',text);
    if (output.value !== text) output.value = text;
    less.disabled = n <= min;
    more.disabled = n >= max;
    if (!animate || reduced.matches || Math.abs(n-origin) < 500) { draw(n); return; }
    const startTime = performance.now();
    function tween(time) {
      const t = Math.max(0, Math.min(1,(time-startTime)/185));
      draw(origin + (n-origin)*(1-(1-t)**3));
      if (t<1) frame = requestAnimationFrame(tween);
    }
    frame = requestAnimationFrame(tween);
  }
  function update(value, animate=false) {
    const previous = input.valueAsNumber;
    input.value = clamp(value);
    if (previous !== input.valueAsNumber) {
      input.dispatchEvent(new CustomEvent('input', {bubbles:true,detail:{animate}}));
    } else if (!animate) render(false);
  }
  input.addEventListener('input', event => {
    root.dataset.used = '';
    render(event.detail?.animate);
  });
  const coord = e => {
    const rect = root.getBoundingClientRect();
    return 1260 * (e.clientX - rect.left) / rect.width;
  };
  const choose = (x,animate) => update(min + (x-start)/span*(max-min),animate);
  // Keep the contact point fixed when dragging the knob or the value bubble.
  function begin(e) {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    e.preventDefault();
    root.dataset.used = '';
    const x = coord(e), center = start + span*fraction(input.valueAsNumber);
    const onHandle = e.currentTarget === grab || Math.abs(x-center) < 83;
    input.focus({preventScroll:true});
    e.currentTarget.setPointerCapture(e.pointerId);
    drag = {id:e.pointerId, offset:onHandle ? x-center : 0, x, initial:input.valueAsNumber, onHandle, moved:false};
    if (onHandle) root.dataset.moving='';
    else if (e.pointerType !== 'touch') choose(x,true);
  }
  function slide(e) {
    if (e.pointerId !== drag?.id) return;
    const x = coord(e);
    if (!drag.moved && Math.abs(x-drag.x)<2) return;
    drag.moved=true;
    root.dataset.moving='';
    choose(x - drag.offset,false);
  }
  function finish(e) {
    if (e.pointerId !== drag?.id) return;
    const last = drag;
    drag=null;
    delete root.dataset.moving;
    if (e.type==='pointerup' && !last.moved && !last.onHandle && e.pointerType==='touch') choose(coord(e),true);
    if (last.initial !== input.valueAsNumber) input.dispatchEvent(new Event('change',{bubbles:true}));
  }
  for (const el of [grab,input]) {
    el.addEventListener('pointerdown',begin);
    el.addEventListener('pointermove',slide);
    for (const name of ['pointerup','pointercancel','lostpointercapture']) el.addEventListener(name,finish);
  }
  function stop() {
    clearTimeout(repeat);
    press=null;
  }
  function bump(dir) {
    update(input.valueAsNumber + dir*step);
    input.dispatchEvent(new Event('change',{bubbles:true}));
  }
  for (const [button,dir] of [[less,-1],[more,1]]) {
    button.addEventListener('pointerdown',e => {
      if (!e.isPrimary || e.button !== 0) return;
      stop();
      press=button;
      button.setPointerCapture(e.pointerId);
      root.dataset.used='';
      const tick = () => {
        if (press!==button || button.disabled) { stop(); return; }
        bump(dir);
        repeat=setTimeout(tick,68);
      };
      bump(dir);
      repeat=setTimeout(tick,400);
    });
    for(const name of ['pointerup','pointercancel','lostpointercapture']) button.addEventListener(name,stop);
    button.addEventListener('click',e => { if (e.detail===0) bump(dir); });
    button.addEventListener('contextmenu',e=>e.preventDefault());
  }
  function reset() {
    stop();
    drag = null;
    delete root.dataset.moving;
  }
  window.addEventListener('blur',reset);
  window.addEventListener('pagehide',reset);
  window.addEventListener('pageshow',()=>render(false));
  render(false);

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('entered');
        observer.unobserve(entry.target);
      }
    }
  },{threshold:.14});
  document.querySelectorAll('.benefit').forEach(el=>observer.observe(el));
})();

(() => {
  const enabled = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const axis = n => Math.max(-1, Math.min(1, 2 * n - 1));
  let active, frame, x, y;

  function tilt() {
    frame = 0;
    const rect = active.getBoundingClientRect();
    const yaw = 5 * axis((x - rect.left) / rect.width);
    const pitch = -3 * axis((y - rect.top) / rect.height);
    active.style.setProperty('--yaw', yaw.toFixed(2) + 'deg');
    active.style.setProperty('--pitch', pitch.toFixed(2) + 'deg');
    active.toggleAttribute('data-tilting', true);
  }

  function reset() {
    if (!active) return;
    cancelAnimationFrame(frame);
    frame = 0;
    active.removeAttribute('data-tilting');
    active.style.removeProperty('--yaw');
    active.style.removeProperty('--pitch');
    active = null;
  }

  function follow(event) {
    if (!enabled.matches || !event.isPrimary || event.pointerType === 'touch' || event.buttons) return;
    if (active !== event.currentTarget) reset();
    active = event.currentTarget;
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = requestAnimationFrame(tilt);
  }

  for (const area of document.querySelectorAll('#beneficios .benefit-art, #beneficios .amount-graphic')) {
    area.addEventListener('pointerenter', follow);
    area.addEventListener('pointermove', follow);
    area.addEventListener('pointerleave', reset);
    area.addEventListener('pointercancel', reset);
    area.addEventListener('pointerdown', reset);
  }
  enabled.addEventListener('change', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('resize', reset);
  window.addEventListener('pagehide', reset);
})();

(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Smooth navigation only for deliberate clicks. Opening a shared URL is instant.
  for (const link of document.querySelectorAll('.cover-ala a,.reasons a')) {
    if (!link.hash || link.pathname !== location.pathname) continue;
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      target.setAttribute('tabindex', '-1');
      target.focus({preventScroll:true});
      target.scrollIntoView({behavior:'smooth',block:'start'});
    });
  }
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  },{threshold:.08});
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('.reasons h2,#solicitud h2,#regulacion,.ac-head,.topic-panel h2,#descarga')
      .forEach(el=>observer.observe(el));
  });
})();
