(() => {
  const trust = document.getElementById('confianza');
  const apply = document.getElementById('solicitud');
  if (!trust || !apply) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // Each pair gives the left and right endpoints of a run of dots in the map.
  function mexico() {
    const rows = [
      '2 5','2 2 4 8','1 2 6 9','1 2 6 21','0 2 6 22','0 2 6 23','1 2 7 24','2 3 7 25',
      '3 4 8 25','0 0 3 4 8 25','3 5 8 26 30 32','1 5 9 33','2 5 11 34','3 6 11 35',
      '4 7 11 35','5 8 11 36','6 8 12 36','7 8 12 36','7 8 14 37','7 9 15 38',
      '7 9 16 41','8 9 16 41','9 10 16 40','10 11 17 40','10 11 18 40','11 11 19 40',
      '20 39','21 39','21 39','21 39','21 39','21 39','21 40 58 65','20 40 58 65',
      '20 41 58 66','21 42 58 65','22 42 58 64','24 42 57 64','25 42 56 64','27 44 55 64',
      '28 46 50 63','29 61','30 60','32 55','34 55','37 56','38 57','41 44 49 56','50 53','51 52','52 52'
    ];
    const dots = [];
    rows.forEach((row, j) => {
      const spans = row.split(' ').map(Number);
      for (let k = 0; k < spans.length; k += 2) {
        for (let i = spans[k]; i <= spans[k + 1]; i++) {
          const x = i * 18.66 + 5, y = j * 18.66 + 6;
          dots.push({x, y, radius: 2.35 + (i / 66) ** 1.65 * 4.85,
            phase: (x + .42 * y) / 127, drift: (x - .85 * y) / 176});
        }
      }
    });
    return dots;
  }

  // Only the dots move. The margin around the 1240 × 946 map accommodates
  // the crests so the coast stays visible, without moving the hit targets.
  function animateMap(atlas) {
    const canvas = atlas.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    const dots = mexico();
    const tau = 2 * Math.PI;
    let gradient, frame, lastTime, time = 0, ripple;
    let visible = !('IntersectionObserver' in window);

    function paint() {
      ctx.clearRect(-20, -27, 1280, 1000);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      const phase = time * 1.5;
      const age = ripple ? time - ripple.start : 0;
      if (age > 1.25) ripple = null;
      for (const dot of dots) {
        const {x, y, radius} = dot;
        const wave = reduce.matches ? 0 : Math.cos(dot.phase - phase);
        const drift = reduce.matches ? 0 : Math.sin(dot.drift - time * .97);
        let lift = 12 * wave + 5 * drift;
        let size = radius * (1 + .16 * wave);
        if (ripple) {
          const distance = Math.hypot(x - ripple.x, y - ripple.y);
          const ring = Math.exp(-(((distance - age * 405) / 50) ** 2)) * (1 - age / 1.25);
          lift += 11 * ring;
          size *= 1 + .18 * ring;
        }
        ctx.moveTo(x + size, y - lift);
        ctx.arc(x, y - lift, size, 0, tau);
      }
      ctx.fill();
      if (reduce.matches) return;

      // Sweep a soft highlight diagonally through the dots at the wave speed.
      const wavelength = tau * 127;
      const start = (phase % tau / tau - 1.5) * wavelength / (1 + .42 ** 2);
      const end = start + 4 * wavelength / (1 + .42 ** 2);
      const light = ctx.createLinearGradient(start, .42 * start, end, .42 * end);
      for (let crest = .125; crest < 1; crest += .25) {
        light.addColorStop(crest - .058, 'rgba(207,242,255,0)');
        light.addColorStop(crest, 'rgba(207,242,255,.5)');
        light.addColorStop(crest + .058, 'rgba(207,242,255,0)');
      }
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = light;
      ctx.fillRect(-20, -27, 1280, 1000);
      ctx.globalCompositeOperation = 'source-over';
    }

    function resize() {
      const scale = Math.min(canvas.clientWidth * devicePixelRatio / 1280, 2);
      if (!scale) return;
      canvas.width = Math.round(1280 * scale);
      canvas.height = Math.round(1000 * scale);
      ctx.setTransform(scale, 0, 0, scale, 20 * scale, 27 * scale);
      gradient = ctx.createLinearGradient(0, 0, 0, 946);
      gradient.addColorStop(0, '#eaf1ff');
      gradient.addColorStop(.5, '#799eff');
      gradient.addColorStop(1, '#207bfa');
      paint();
    }
    function tick(now) {
      if (lastTime) time += Math.min(.05, (now - lastTime) / 1000);
      lastTime = now;
      paint();
      frame = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame);
      lastTime = 0;
      const running = visible && !document.hidden && !reduce.matches;
      atlas.classList.toggle('ala-paused', !running);
      ripple = null;
      if (reduce.matches) paint();
      if (running) frame = requestAnimationFrame(tick);
    }
    resize();
    update();
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(atlas);
    else window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      }).observe(atlas);
    }
    document.addEventListener('visibilitychange', update);
    reduce.addEventListener('change', update);
    return (x, y) => {
      if (!reduce.matches) ripple = {x, y, start: time};
    };
  }
  const voices = [
    [482, 956, 'Me gustó saber desde el principio cuánto iba a pagar en total.', '#pagos'],
    [988, 977, '¿Cuánto puedo pedir?', '#monto'],
    [752, 1195, '¿Puedo elegir el plazo?', '#pagos'],
    [1428, 1235, 'La tasa se me hizo un poco alta, pero sí me sacó del apuro.', '#preguntas'],
    [1174, 1427, 'El dinero me llegó justo a tiempo para pagar la renta.', '#beneficios']
  ];
  const partners = '<div class="ala-logos"><span></span><b>YouTube</b></div>';
  trust.innerHTML = `
    <div class="ala-brand-strip" aria-hidden="true">${partners}${partners}${partners}</div>
    <h2 class="ala-proof-title">La confianza <span>en ALA</span></h2>
    <div class="ala-stats">
      <div><b>4.8</b><i aria-label="de 5 estrellas"></i></div>
      <div><b>1,000,000+</b>Descargas</div>
      <div><b>96%</b>Satisfacción</div>
    </div>
    <div class="ala-atlas" role="group" aria-label="Voces de México">
      <canvas width="1280" height="1000" aria-hidden="true"></canvas>
      ${voices.map(([x,y,text,link],i)=>`
        <div class="ala-place ${i>=3?'ala-west':''} ${i===1||i===2?'ala-extra':''} ${i===0?'ala-chosen':''}"
          style="--mx:${100*(x-341)/1240}%;--my:${100*(y-609)/946}%;--delay:${.14*i}s">
          <button type="button" aria-label="${text}" aria-controls="voz-${i}" aria-pressed="${i===0}" style="background-position:${(x-32)/1856*100}% ${(y-32)/1586*100}%"></button>
          <a id="voz-${i}" href="${link}">${text}</a>
        </div>`).join('')}
    </div>`;
  const atlas = trust.querySelector('.ala-atlas');
  const rippleAt = animateMap(atlas);
  if ('IntersectionObserver' in window) {
    const logos = trust.querySelector('.ala-brand-strip');
    const ticker = new IntersectionObserver(([entry]) => {
      logos.classList.toggle('ala-paused', !entry.isIntersecting);
    });
    ticker.observe(logos);
  }
  const places = [...trust.querySelectorAll('.ala-place')];
  places.forEach((place, index) => {
    const button = place.querySelector('button');
    button.addEventListener('click', () => {
      rippleAt(voices[index][0] - 341, voices[index][1] - 609);
      const wasActive = place.classList.contains('ala-chosen');
      places.forEach(p => {
        const active = p === place;
        p.classList.toggle('ala-chosen', active);
        p.querySelector('button').setAttribute('aria-pressed', String(active));
      });
      if (wasActive && !reduce.matches) place.querySelector('a').animate(
        [{transform:'scale(.96)'},{transform:'scale(1.055)'},{transform:'scale(1)'}], {duration:340}
      );
    });
  });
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
