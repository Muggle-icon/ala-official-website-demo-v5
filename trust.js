(() => {
  const trust = document.getElementById('confianza');
  const apply = document.getElementById('solicitud');
  if (!trust || !apply) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // Each pair gives the left and right endpoints of a run of dots in the map.
  function drawMexico(canvas) {
    const rows = [
      '2 5','2 2 4 8','1 2 6 9','1 2 6 21','0 2 6 22','0 2 6 23','1 2 7 24','2 3 7 25',
      '3 4 8 25','0 0 3 4 8 25','3 5 8 26 30 32','1 5 9 33','2 5 11 34','3 6 11 35',
      '4 7 11 35','5 8 11 36','6 8 12 36','7 8 12 36','7 8 14 37','7 9 15 38',
      '7 9 16 41','8 9 16 41','9 10 16 40','10 11 17 40','10 11 18 40','11 11 19 40',
      '20 39','21 39','21 39','21 39','21 39','21 39','21 40 58 65','20 40 58 65',
      '20 41 58 66','21 42 58 65','22 42 58 64','24 42 57 64','25 42 56 64','27 44 55 64',
      '28 46 50 63','29 61','30 60','32 55','34 55','37 56','38 57','41 44 49 56','50 53','51 52','52 52'
    ];
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dots = new Path2D();
    rows.forEach((row, j) => {
      const spans = row.split(' ').map(Number);
      for (let k = 0; k < spans.length; k += 2) {
        for (let i = spans[k]; i <= spans[k + 1]; i++) {
          const x = i * 18.66 + 5, y = j * 18.66 + 6;
          const radius = 2.35 + (i / 66) ** 1.65 * 4.85;
          dots.moveTo(x + radius, y);
          dots.arc(x, y, radius, 0, 2 * Math.PI);
        }
      }
    });
    // Fixed dots and gradient. Only repaint when the map changes size.
    function paint() {
      const scale = Math.min(canvas.clientWidth * devicePixelRatio / 1280, 2);
      if (!scale) return;
      canvas.width = Math.round(1280 * scale);
      canvas.height = Math.round(1000 * scale);
      ctx.setTransform(scale, 0, 0, scale, 20 * scale, 27 * scale);
      const gradient = ctx.createLinearGradient(0, 0, 0, 946);
      gradient.addColorStop(0, '#eaf1ff');
      gradient.addColorStop(.5, '#799eff');
      gradient.addColorStop(1, '#207bfa');
      ctx.fillStyle = gradient;
      ctx.fill(dots);
    }
    if ('ResizeObserver' in window) new ResizeObserver(paint).observe(canvas);
    else {
      paint();
      window.addEventListener('resize', paint);
    }
  }
  // x/y select a face in the sprite. A pin can move without changing that crop.
  const voices = [
    {x:482, y:956, text:'Me gustó saber desde el principio cuánto iba a pagar en total.'},
    {x:988, y:977},
    {x:752, y:1195, text:'El dinero me llegó justo a tiempo para pagar la renta.'},
    {x:1428, y:1235, mapX:1465, mapY:1373, west:true, text:'La tasa se me hizo un poco alta, pero sí me sacó del apuro.'},
    {x:1174, y:1427}
  ];
  const partners = '<div class="ala-logos"><span></span><b>YouTube</b></div>';
  trust.innerHTML = `
    <div class="ala-brand-strip" aria-hidden="true">${partners}${partners}${partners}</div>
    <h2 class="ala-proof-title">La confianza <span>en ALA</span></h2>
    <div class="ala-stats">
      <div tabindex="0" role="group" aria-label="4.8 de 5 estrellas">
        <b>4.8</b>
        <i aria-hidden="true">${'<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 0.6 13 6.7 19.7 7.7 14.85 12.4 16 19.1 10 15.94 4 19.1 5.15 12.4 .3 7.7 7 6.7Z"/></svg>'.repeat(5)}</i>
      </div>
      <div tabindex="0" role="group" aria-label="Más de un millón de descargas"><b>1,000,000+</b>Descargas</div>
      <div tabindex="0" role="group" aria-label="96% de satisfacción"><b>96%</b>Satisfacción</div>
    </div>
    <div class="ala-atlas" role="group" aria-label="Voces de México">
      <canvas width="1280" height="1000" aria-hidden="true"></canvas>
      ${voices.map(({x,y,mapX=x,mapY=y,text,west})=>`
        <div class="ala-place${west?' ala-west':''}"
          style="--mx:${100*(mapX-341)/1240}%;--my:${100*(mapY-609)/946}%">
          <button type="button" class="ala-portrait" style="background-position:${(x-32)/1856*100}% ${(y-32)/1586*100}%">
            <span class="ala-wave"></span><span class="ala-wave"></span>
          </button>
          ${text ? `<span class="ala-quote">${text}</span>` : ''}
        </div>`).join('')}
    </div>`;
  drawMexico(trust.querySelector('.ala-atlas canvas'));
  const portraits = [...trust.querySelectorAll('.ala-portrait')];
  function labelPortraits() {
    const zh = document.documentElement.lang.startsWith('zh');
    portraits.forEach((button, i) => {
      button.setAttribute('aria-label', zh ? `播放头像 ${i+1} 的波纹效果` : `Animar las ondas del avatar ${i+1}`);
    });
  }
  labelPortraits();
  document.addEventListener('ala:language', labelPortraits);

  // Keep the quote itself static. Only visible quotes get repeating rings.
  const compact = matchMedia('(max-width: 800px)');
  const ripple = [
    {opacity:0, transform:'scale(.51)'},
    {opacity:.76, transform:'scale(.56)', offset:.08},
    {opacity:.28, transform:'scale(.81)', offset:.46},
    {opacity:0, transform:'scale(.95)', offset:.68},
    {opacity:0, transform:'scale(.95)'}
  ];
  function playRings(button, clicked = false) {
    const repeat = !!button.nextElementSibling?.getClientRects().length;
    for (const [i, ring] of [...button.children].entries()) {
      // A second tap restarts the pair instead of stacking extra outlines.
      for (const animation of ring.getAnimations()) animation.cancel();
      if (reduce.matches || (!repeat && !clicked)) continue;
      ring.animate(ripple, {duration:2800, delay:i*620, iterations:repeat ? Infinity : 1});
    }
  }
  for (const button of portraits) {
    button.addEventListener('click', () => playRings(button, true));
  }
  function syncRings() {
    for (const button of portraits) {
      if (!button.classList.contains('ala-pending')) playRings(button);
    }
  }
  compact.addEventListener('change', syncRings);
  reduce.addEventListener('change', syncRings);
  if ('IntersectionObserver' in window) {
    const logos = trust.querySelector('.ala-brand-strip');
    const ticker = new IntersectionObserver(([entry]) => {
      logos.classList.toggle('ala-paused', !entry.isIntersecting);
    });
    ticker.observe(logos);
  }
  // A restored scroll position can expose the mobile quote before its portrait.
  // Observe the visible pieces independently and stagger simultaneous arrivals.
  if (!reduce.matches && 'IntersectionObserver' in window) {
    let next = 0;
    const arrivals = new IntersectionObserver(entries => {
      const now = performance.now();
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        arrivals.unobserve(target);
        const start = Math.max(now, next);
        setTimeout(() => {
          target.classList.remove('ala-pending');
          if (target.matches('.ala-portrait')) playRings(target);
        }, start - now);
        next = start + 160;
      }
    });
    for (const target of trust.querySelectorAll('.ala-portrait, .ala-quote')) {
      target.classList.add('ala-pending');
      arrivals.observe(target);
    }
  } else {
    syncRings();
  }
  const stats = trust.querySelector('.ala-stats');
  const [rating, downloads, satisfaction] = stats.querySelectorAll('b');
  if (!reduce.matches && 'IntersectionObserver' in window) {
    const number = new Intl.NumberFormat('en-US');
    const io = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .35) return;
      io.disconnect();
      const start = performance.now();
      const tick = now => {
        const progress = reduce.matches ? 1 : 1 - Math.pow(1 - Math.min(1, Math.max(0, now-start)/1200), 3);
        rating.textContent = (4.8*progress).toFixed(1);
        downloads.textContent = number.format(Math.round(1000000*progress)) + '+';
        satisfaction.textContent = Math.round(96*progress) + '%';
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, {threshold:.35});
    io.observe(stats);
  }
  const steps = [
    ['Descarga ALA y regístrate', 'Instala la app desde Google Play o App Store. Escribe tu número de celular y confirma el código que te llegue por SMS.'],
    ['Completa tu solicitud', 'Ingresa tus datos, verifica tu identidad con tu INE vigente y revisa que la cuenta bancaria esté a tu nombre. Luego envía tu solicitud.'],
    ['Revisa tu oferta y confirma', 'Si tu solicitud se aprueba, elige el monto y el plazo. Antes de aceptar, revisa el costo total y las fechas de pago.']
  ];
  apply.innerHTML = `
    <h2 class="ala-proof-title">Solicita tu préstamo <span>en 3 pasos</span></h2>
    <div class="ala-how">
      <button type="button" class="ala-phone" aria-label="Ver el siguiente paso">
        <span class="ala-mobile-frame">
          <span class="ala-phone-start" aria-hidden="true">
            <strong>ALA Préstamos</strong>
            <small>Somos una SOFOM legítima</small>
            <b>Ver ahora</b>
          </span>
          <span class="ala-phone-card" hidden></span>
        </span>
      </button>
      <div class="ala-step-list">
        ${steps.map(([label,desc],i)=>`
          <div class="ala-step-item">
            <button type="button" aria-pressed="${i===0}"><b>${i+1}</b>${label}</button>
            <p>${desc}</p>
            ${i===0?'<div class="ala-step-links"><a class="cta-pill" href="#descarga">Descargar ALA <span class="cta-icon" aria-hidden="true"></span></a><a href="./ayuda/#temas">Ver requisitos</a></div>':''}
          </div>`).join('')}
      </div>
    </div>`;
  const phone = apply.querySelector('.ala-phone');
  const screen = apply.querySelector('.ala-phone-card');
  const buttons = [...apply.querySelectorAll('.ala-step-item button')];
  const checks = [[],['Tus datos', 'Identidad e INE', 'Cuenta bancaria'],['Monto y plazo', 'Costo total', 'Fechas de pago']];
  let selected = 0;
  function showStep(n) {
    selected=n;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed', String(i===n)));
    screen.hidden = !n;
    if (n) {
      screen.innerHTML = '<small>ALA · '+(n+1)+' / 3</small><strong>'+steps[n][0]+'</strong>' +
        checks[n].map(text=>'<span>'+text+'</span>').join('') + '<b>'+(n===1?'Revisar':'Volver al inicio')+'</b>';
    }
    if (!reduce.matches) {
      phone.animate([{transform:'scale(.985)'},{transform:'scale(1)'}],{duration:400,easing:'ease-out'});
      if (n) screen.animate([{opacity:0, transform:'translateX(8%)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
    }
  }
  buttons.forEach((b,n) => {
    b.addEventListener('click',()=>showStep(n));
    b.nextElementSibling.addEventListener('click',()=>showStep(n));
  });
  phone.addEventListener('click',()=>showStep((selected+1)%3));
})();
