(() => {
  const home = !!document.getElementById('preguntas');
  const base = home ? './' : '../';
  const arrow = '<span class="cta-icon" aria-hidden="true"></span>';
  const articleBox = document.getElementById('articulos');
  const helpBox = document.getElementById(home ? 'preguntas' : 'temas');

  function choices(labels, name, change, selected = 0) {
    const bar = document.createElement('div');
    bar.className = 'topic-choices';
    bar.role = 'group';
    bar.setAttribute('aria-label', name);
    labels.forEach((text, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.setAttribute('aria-pressed', i === selected);
      button.addEventListener('click', () => {
        for (const item of bar.children) item.setAttribute('aria-pressed', item === button);
        change(i);
      });
      bar.append(button);
    });
    return bar;
  }

  if (articleBox) {
    const categories = ['Todos', 'Presupuesto diario', 'Educación financiera', 'Seguridad y prevención de fraudes', 'Eventos'];
    // Coordinates refer to the original 1920px artwork. Only the photos are clipped.
    const posts = [
      [1, 'Cómo estirar $700 hasta la quincena', 'Ideas prácticas para organizar tus gastos de comida, transporte y otros imprevistos.', 'blog/quincena/', ['blog-3', 161, 867]],
      [2, '¿Por qué dos préstamos con la misma tasa pueden costar diferente?', 'Los intereses y las comisiones influyen en el monto total que terminas pagando.', 'blog/tasa-y-costo/', ['index-8', 701, 324]],
      [2, '¿Qué hacer si se te pasó la fecha de pago de tu préstamo?', 'Revisa tu saldo actualizado y conoce los posibles cargos por atraso.', 'blog/pago-atrasado/', ['index-8', 1243, 324]],
      [2, '¿Cómo solicitar un préstamo personal en México paso a paso?', 'Conoce los requisitos y el proceso desde la solicitud hasta recibir tu dinero.', 'blog/prestamo-paso-a-paso/', ['blog-3', 161, 286]],
      [3, '¿Qué pasa con tus datos cuando eliminas una app de préstamos?', 'Descubre cómo funcionan los permisos y qué puedes hacer para proteger tu privacidad.', 'blog/datos-al-eliminar-app/', ['blog-3', 702, 286]],
      [3, '¿Te piden dinero por adelantado para liberar tu préstamo?', 'Aprende a identificar las señales de fraude antes de realizar cualquier depósito.', 'blog/anticipos/', ['blog-3', 1244, 286]],
      [4, 'ALA suma tres visitas a la UNAM para reclutar talento local', 'ALA y QUANTUM participaron en la segunda jornada de la Feria de Empleo Especial para Empresas Chinas.', 'blog/unam/', ['noticias-3', 344, 229, 400], '25 ENE 2026'],
      [1, 'La despensa semanal sin gastar de más', 'Haz una lista con lo que ya tienes y compara el precio por kilo o por pieza.', 'blog/despensa/', ['quincena-1', 1312, 173, 230]],
      [1, '¿Cuánto gastas en pasajes a la semana?', 'Anota las idas, las vueltas y los transbordos para calcular el costo de tu semana.', 'blog/pasajes/', ['quincena-1', 1312, 351, 230]],
      [1, 'Cómo detectar tus gastos hormiga', 'Calcula cuánto suman las pequeñas compras que repites de lunes a viernes.', 'blog/gastos-hormiga/', ['quincena-1', 1312, 529, 230]],
      [2, 'Microcréditos para una inclusión', '¿Cómo se ajusta un microcrédito a las fechas en que recibes tus ingresos?', 'blog/microcreditos/', ['blog-2', 873, 138, 866], '25 ENE 2026']
    ];
    const order = home ? posts : [...posts.slice(3,6), ...posts.slice(0,3), ...posts.slice(6)];
    articleBox.classList.add('topic-panel', home ? 'topic-home-blog' : 'topic-archive');
    articleBox.innerHTML = `
      <h2>${home ? 'Explora el <span>blog de ALA</span>' : 'Lo más <span>leído</span>'}</h2>
      <div class="topic-tools"></div><div class="topic-cards" aria-live="polite"></div>
      ${home ? `<a href="./blog/" class="topic-link cta-pill">Ver más ${arrow}</a>` : `<button type="button" class="topic-link cta-pill">Ver más ${arrow}</button>`}`;
    const cards = articleBox.querySelector('.topic-cards');
    const more = articleBox.querySelector('.topic-link');
    const toolbar = articleBox.querySelector('.topic-tools');
    const topics = ['todos','presupuesto','educacion','seguridad','eventos'];
    const current = new URL(location.href);
    let category = home ? 0 : Math.max(0, topics.indexOf(current.searchParams.get('tema')));
    let expanded = !home && current.searchParams.get('ver') === 'todo';
    let alphabetical = !home && current.searchParams.get('orden') === 'az';
    function rememberFilters() {
      if (home) return;
      const current = new URL(location.href);
      for (const [key,value] of [['tema', category && topics[category]], ['ver', expanded && 'todo'], ['orden', alphabetical && 'az']]) {
        if (value) current.searchParams.set(key,value);
        else current.searchParams.delete(key);
      }
      current.hash = 'articulos';
      history.replaceState(history.state, '', current);
    }
    function render(focusNew = false) {
      const list = order.filter(post => !category || post[0] === category);
      if (alphabetical) {
        const zh = document.documentElement.lang === 'zh-CN' && typeof ALA_ZH !== 'undefined';
        const collator = new Intl.Collator(zh ? 'zh-CN' : 'es-MX', {ignorePunctuation:true});
        const title = post => zh ? ALA_ZH[post[1]] || post[1] : post[1];
        list.sort((a,b) => collator.compare(title(a), title(b)));
      }
      const shown = list.slice(0, home ? 3 : expanded ? list.length : 6);
      cards.innerHTML = shown.map(([kind,title,description,url,[file,x,y,w=516],date = '7 SEP 2026'], i) => `
        <a class="topic-post" style="--delay:${i * 40}ms" href="${base}${url}">
          <div class="topic-photo"><span><img src="${base}assets/${file}.webp" loading="lazy" alt=""
            style="width:${192000 / w}%;left:${-100 * x / w}%;top:${-100 * y / w * 516/313}%"></span></div>
          <div class="topic-text">
            <small>${categories[kind]}</small>
            <h3>${title}</h3><p>${description}</p>
            <div class="topic-meta"><span>Leer más <span class="inline-arrow" aria-hidden="true"></span></span><small>${date}</small></div>
          </div>
        </a>`).join('');
      if (home) {
        more.href = category ? './blog/?tema=' + topics[category] + '#articulos' : './blog/';
      } else {
        more.hidden = shown.length >= list.length;
        if (focusNew && cards.children[6]) cards.children[6].focus();
      }
    }
    toolbar.append(choices(categories.map((c,i) => c + ' (' + posts.filter(p => !i || p[0]===i).length + ')'), 'Categorías del blog', i => {
      category = i;
      expanded = false;
      rememberFilters();
      render();
    }, category));
    if (!home) {
      const select = document.createElement('select');
      select.setAttribute('aria-label','Ordenar artículos');
      select.innerHTML = '<option>El más relevante</option><option>Título de A a Z</option>';
      select.selectedIndex = Number(alphabetical);
      select.addEventListener('change', () => { alphabetical = !!select.selectedIndex; expanded = false; rememberFilters(); render(); });
      toolbar.append(select);
      document.addEventListener('ala:language', () => { if (alphabetical) render(); });
      more.addEventListener('click', () => { expanded = true; rememberFilters(); render(true); });
    }
    render();
  }

  if (!helpBox) return;
  const application = ['Solicitud y depósito', [
    ['¿Cuánto tiempo tarda la aprobación del préstamo?', home
      ? 'Revisa el estado de tu solicitud en la pantalla principal de la app de ALA. Una vez aprobada tu solicitud, ALA procesará la transferencia de inmediato. Asegúrate de que la información de tu cuenta bancaria sea correcta para evitar errores en la transferencia.'
      : 'Una vez aprobada tu solicitud, ALA procesará la transferencia de inmediato. Normalmente, los fondos llegan a tu cuenta bancaria en 5 minutos, aunque en casos excepcionales puede haber retrasos. Nota: Asegúrate de que la información de tu cuenta bancaria sea correcta para evitar errores en la transferencia. Si los datos son incorrectos, nos pondremos en contacto contigo para confirmarlos.'],
    ['¿Cuándo llegará el préstamo a mi cuenta bancaria?', 'Después de la aprobación, la transferencia suele reflejarse en tu cuenta bancaria en aproximadamente 5 minutos. El tiempo final depende de tu banco.'],
    ['¿Puedo solicitar varios préstamos?', 'Puedes solicitar un nuevo préstamo cuando el préstamo actual se haya liquidado y tu cuenta vuelva a mostrar un límite disponible.'],
    ['¿Cómo obtener un límite más alto de préstamo?', 'Mantén tus datos actualizados y realiza tus pagos puntualmente. ALA evaluará periódicamente tu perfil para ofrecerte un límite adecuado.'],
    ['¿Qué necesito para solicitar un préstamo?', 'Completa tu registro en la aplicación de ALA y proporciona la información solicitada para que podamos evaluar tu solicitud.'],
    ['¿Puedo cancelar una solicitud de préstamo?', 'Si la transferencia aún no ha sido procesada, revisa las opciones disponibles en la aplicación o contacta a nuestros canales oficiales.']
  ]];
  const sections = home ? [application] : [
    ['Sobre ALA', [
      ['¿Qué servicios ofrece ALA?', 'Puedes solicitar un préstamo personal desde tu celular. En la app de ALA también puedes consultar tu contrato, tus estados de cuenta y las formas de pago.'],
      ['¿Quién opera ALA en México?', 'ALA es una marca de crédito digital operada en México por Quantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R.', '../nosotros/#equipo', 'Conoce al equipo'],
      ['¿Cómo puedo hablar con el equipo de ALA?', 'Escríbenos desde el chat de la app, llámanos o envíanos un correo. Te atendemos de lunes a domingo, de 9:00 a 18:00.', '#contacto', 'Ver canales de atención']
    ]],
    application,
    ['Pagos y nuevos préstamos', [
      ['Ya pagué, ¿por qué no cambia mi saldo?', 'Conserva tu comprobante y espera el tiempo de procesamiento indicado. Si el estado no cambia, contacta a nuestros canales oficiales.'],
      ['¿Cuándo se restablece mi límite disponible?', 'Tu límite disponible se actualizará cuando se procese el pago y finalice la evaluación correspondiente de tu cuenta.'],
      ['¿Dónde consulto el estado de mi préstamo?', 'Puedes revisar el estado y los movimientos de tu préstamo directamente desde la pantalla principal de la aplicación ALA.']
    ]],
    ['Uso de la app', [
      ['¿Qué hago si no recibo el código de acceso?', 'Si no recibes tu código, comunícate con el equipo de atención por los canales oficiales de ALA. No compartas tu código con otras personas.'],
      ['¿Cómo actualizo mis datos personales?', 'Entra a tu perfil dentro de la aplicación de ALA y revisa las opciones disponibles para mantener tu información actualizada.'],
      ['¿Cómo consulto mi límite de crédito?', 'Abre la aplicación de ALA. Tu límite aprobado y el monto disponible aparecerán en la pantalla principal de tu cuenta.']
    ]],
    ['Seguridad y prevención de fraudes', [
      ['¿Cómo puedo proteger mi cuenta?', 'No compartas contraseñas ni códigos de verificación y utiliza únicamente los canales oficiales de ALA para realizar consultas.', '../tecnologia/#fraudes', 'Ver la guía de prevención'],
      ['¿ALA solicita pagos por adelantado?', 'ALA no solicita anticipos ni utiliza agentes externos para realizar el proceso de solicitud.'],
      ['¿Cómo reporto un cargo que no reconozco?', 'Comunícate de inmediato mediante nuestros canales oficiales para que podamos revisar contigo los movimientos de tu cuenta.', '#contacto', 'Ver canales de atención'],
      ['¿Cómo recupero mi cuenta si perdí mi celular o me lo robaron?', 'Descarga la app oficial de ALA en tu nuevo celular. Si ya no tienes acceso a tu número anterior, contacta al equipo de atención para verificar tu identidad y solicitar el cambio de número.', '#contacto', 'Ver canales de atención'],
      ['¿Para qué usa ALA mis datos personales?', 'Usamos tus datos para verificar tu identidad, evaluar tu solicitud, gestionar tu contrato y proteger tu cuenta. Consulta el Aviso de Privacidad para conocer los detalles.', '#documentos', 'Documentos Legales'],
      ['¿Qué hago si alguien me pide que pague en una cuenta personal?', 'No hagas la transferencia. Usa únicamente la referencia de pago que aparece en la app de ALA. Guarda los mensajes y comunícate con nosotros para verificar la solicitud.', '../tecnologia/#urgente', 'Guía de seguridad en caso de emergencia']
    ], true],
    ['Eventos', [
      ['¿Dónde puedo consultar los eventos de ALA?', 'En la sección Eventos del blog encontrarás las crónicas de las actividades en las que participa ALA.', '../blog/?tema=eventos#articulos', 'Ver eventos'],
      ['¿En qué actividad participó ALA en la UNAM?', 'ALA y Quantum Wealth Solutions participaron en la Feria de Empleo Especial para Empresas Chinas para conocer a estudiantes interesados en unirse al equipo.', '../blog/unam/', 'Leer la crónica'],
      ['¿Cómo envío mi CV si no pude asistir a la feria de empleo?', 'Al final de la sección de empleo encontrarás el correo al que puedes enviar tu CV.', '../nosotros/#carreras', 'Ir a la sección de empleo'],
      ['¿Cómo verifico si una invitación a un evento es de ALA?', 'Si tienes dudas sobre una invitación, contáctanos por el chat de la app o por nuestros canales oficiales antes de abrir enlaces o compartir datos.', '#contacto', 'Ver canales de atención']
    ], true]
  ];
  if (home) {
    helpBox.classList.add('topic-panel', 'topic-home-faq');
    helpBox.innerHTML = `
      <div class="topic-aside">
        <h2>Respuestas a las <span>preguntas frecuentes</span></h2>
        <a class="topic-link cta-pill" href="./ayuda/">Centro de ayuda ${arrow}</a>
        <div class="topic-contact">
          <i aria-hidden="true"></i><strong>¿Te queda alguna duda?</strong>
          <span>Escríbenos y te ayudamos con tu solicitud o tus pagos.</span>
          <a class="chat-start" href="https://wa.me/5218121462467" target="_blank" rel="noopener noreferrer">Hablar por WhatsApp</a>
        </div>
      </div><div class="topic-list"></div>`;
  }
  const list = helpBox.querySelector('.topic-list');
  function toggle(item, open) {
    item.classList.toggle('is-open',open);
    item.querySelector('.topic-question').setAttribute('aria-expanded',open);
    item.querySelector('.topic-answer').inert = !open;
  }
  function showQuestions(i) {
    list.innerHTML = sections[i][1].map(([question, answer, url, label],n) => `
      <div class="topic-entry">
        <h3><button type="button" class="topic-question" aria-controls="topic-answer-${n}">${question}</button></h3>
        <div class="topic-answer" id="topic-answer-${n}"><div>
          <p>${answer}${url ? ` <a href="${url}">${label}</a>` : ''}</p>
          <div class="topic-vote" role="group" aria-label="¿Te fue útil esta respuesta?">
            <button type="button" aria-pressed="false" data-vote="yes">útil</button>
            <button type="button" aria-pressed="false" data-vote="no">inútil</button>
            <span role="status"></span>
          </div>
        </div></div>
      </div>`).join('');
    Array.from(list.children).forEach((row,n) => toggle(row,n===0));
  }
  list.addEventListener('click', event => {
    const target = event.target.closest('button');
    if (!target) return;
    const item = target.closest('.topic-entry');
    if (target.matches('.topic-question')) {
      const open = !item.classList.contains('is-open');
      for (const row of list.children) toggle(row, open && item === row);
    } else {
      const group = target.parentElement;
      for (const button of group.querySelectorAll('button')) button.setAttribute('aria-pressed',button === target);
      group.querySelector('span').textContent = '¡Gracias!';
    }
  });
  if (home) showQuestions(0);
  else {
    const selected = new URLSearchParams(location.search).get('tema') === 'pagos' ? 2 : 1;
    const labels = sections.map(([name, items, showCount]) => showCount ? name + ' (' + items.length + ')' : name);
    list.before(choices(labels, 'Temas de ayuda', showQuestions, selected));
    showQuestions(selected);
  }
})();
