(() => {
  const media = document.getElementById('medios')
  const reviews = document.getElementById('opiniones')
  if (!media || !reviews) return

  const stories = [
    ['CNT', 'La fintech mexicana ALA Préstamos redefine la experiencia del microcrédito mediante la autonomía tecnológica', '15 ENE 2026', 'www.cntamaulipas.mx', 'https://cntamaulipas.mx/2026/01/15/la-fintech-mexicana-ala-prestamos-redefine-la-experiencia-del-microcredito-mediante-la-autonomia-tecnologica/'],
    ['Noticias de ALA', 'ALA suma tres visitas a la UNAM para reclutar talento local', '25 ENE 2026', 'Leer la noticia', './blog/unam/'],
    ['Noticias de ALA', 'Tecnología para ampliar el acceso al crédito', '25 ENE 2026', 'Leer más', 'https://elreportero.mx/2026/01/25/ala-prestamos-tecnologia-para-cerrar-la-brecha-de-los-servicios-financieros-tradicionales-en-mexico/']
  ]
  const quotes = [
    ['Ama de casa', 'Le resultó sencillo llenar el formulario y pudo revisar el contrato con calma. Los plazos de pago le parecieron adecuados. Nunca había pedido un préstamo desde una aplicación. Siempre pensé que tendría que presentar muchos documentos o hacer algún trámite en persona.', '5.0'],
    ['Primera vez', 'Nunca había pedido un préstamo desde una aplicación. Siempre pensé que tendría que presentar muchos documentos o hacer algún trámite en persona. Descargué ALA un domingo por la tarde.', ''],
    ['Ama de casa', 'Tengo dos hijos y entre los gastos de la escuela, la comida y los servicios de la casa, trato de llevar un control de lo que gasto cada mes. Antes acostumbraba anotar mis pendientes en una libreta, pero a veces se me pasaban algunas fechas.', '4.9']
  ]
  const controls = (id, label) => `<div class="ac-controls">
    <button type="button" aria-label="${label} anterior" aria-controls="${id}-rail" data-step="-1"></button>
    <button type="button" aria-label="${label} siguiente" aria-controls="${id}-rail" data-step="1"></button>
  </div>`
  const rail = id => `<div id="${id}-rail" class="ac-viewport" tabindex="0" role="group" aria-label="Usa las flechas para cambiar de tarjeta"><div class="ac-strip"></div></div><span class="ac-status" role="status" aria-atomic="true"></span>`
  const more = media.querySelector('a')?.getAttribute('href') || './noticias/'
  media.innerHTML = `<div class="ac-head"><h2>ALA en <span>los medios</span></h2>${controls('medios','Noticia')}</div>
    ${rail('medios')}<a class="ac-more cta-pill" aria-label="Ver más noticias" href="${more}">Ver más <span class="cta-icon" aria-hidden="true"></span></a>`
  reviews.innerHTML = `<div class="ac-head">
    <div><h2>Nuestros usuarios</h2><div class="ac-source">Reseñas resumidas de Google Play</div></div>
    <a href="#descarga" aria-label="Google Play y App Store" class="ac-stars">
      <span class="ac-caption" aria-hidden="true">158M opiniones</span>
      <span class="ac-caption" aria-hidden="true">Google Play · App Store</span>
    </a>
    </div>${rail('opiniones')}${controls('opiniones','Opinión')}`

  function carousel(root, slides, name) {
    const win = root.querySelector('.ac-viewport')
    const strip = win.firstElementChild
    const status = root.querySelector('.ac-status')
    const isNews = root === media
    const n = slides.length
    // Buffer both ends of the visible row so the same gesture works at the wrap.
    strip.innerHTML = slides.join('').repeat(3)
    const labels = [...strip.children].slice(0,n).map(card => card.querySelector('h3, p').textContent)
    const selected = n + (isNews ? 0 : Math.floor(n / 2))
    function update() {
      Array.from(strip.children).forEach((item,i) => {
        const offscreen = isNews ? i !== selected : i < n || i >= 2*n
        item.setAttribute('aria-hidden', String(offscreen))
        const link = item.querySelector('a')
        if (link) link.tabIndex = offscreen ? -1 : 0
      })
      const center = strip.children[selected]
      status.textContent = name + ' ' + center.dataset.card + ' de ' + n + '. ' + labels[Number(center.dataset.card) - 1]
      root.dataset.activeCard = center.dataset.card
    }
    update()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let animation, drag, skipClick = false
    const distance = () => strip.firstElementChild.getBoundingClientRect().width
    function move(direction, offset = 0) {
      const from = offset + distance() * direction
      animation?.cancel()
      strip.style.translate = ''
      if (direction > 0) strip.append(strip.firstElementChild)
      if (direction < 0) strip.prepend(strip.lastElementChild)
      if (direction) update()
      if (!reduced.matches && from) {
        animation = strip.animate([{ translate: from + 'px' }, { translate: '0px' }],
          { duration: direction ? 450 : 220, easing: 'cubic-bezier(.22,.75,.18,1)' })
      }
    }
    root.querySelectorAll('button[data-step]').forEach(button => button.addEventListener('click', () => move(+button.dataset.step)))
    root.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key) || e.altKey || e.metaKey || e.ctrlKey) return
      e.preventDefault()
      if (e.target.closest('a')) win.focus({ preventScroll:true })
      move(e.key === 'ArrowLeft' ? -1 : 1)
    })
    win.addEventListener('pointerdown', e => {
      if (e.button !== 0 || !e.isPrimary || drag) return
      skipClick = false
      drag = { id:e.pointerId, x:e.clientX, offset:0, width:distance() }
      e.target.setPointerCapture(e.pointerId)
    })
    win.addEventListener('pointermove', e => {
      if (!drag || drag.id !== e.pointerId) return
      const dx = e.clientX - drag.x
      if (!skipClick && Math.abs(dx) < 6) return
      animation?.cancel()
      skipClick = true
      drag.offset = Math.min(drag.width, Math.max(-drag.width, dx))
      strip.style.translate = drag.offset + 'px'
    })
    function release(e) {
      if (!drag || drag.id !== e.pointerId) return
      const { offset, width } = drag
      drag = null
      if (offset) move(e.type === 'pointerup' && Math.abs(offset) > Math.min(width * .15, 65) ? -Math.sign(offset) : 0, offset)
    }
    ;['pointerup','pointercancel','lostpointercapture'].forEach(type => win.addEventListener(type, release))
    win.addEventListener('click', e => {
      if (skipClick && e.detail) { e.preventDefault(); e.stopPropagation() }
      skipClick = false
    }, true)
    win.addEventListener('dragstart', e => e.preventDefault())
  }
  carousel(media, stories.map(([source,title,date,read,url],i) =>
    `<article class="ac-story" data-card="${i+1}">
      <a draggable="false" href="${url}" ${url.startsWith('https:') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        <div class="ac-copy"><strong>${source}</strong><h3>${title}</h3>
        <div class="ac-meta">${date}<br><span>${read}</span></div></div>
        <div class="ac-cover"></div>
      </a></article>`), 'Noticia')
  carousel(reviews, quotes.map(([user,quote,score],i) =>
    `<article class="ac-review" data-card="${i+1}">
      <div><p>${quote}</p><div class="ac-user">
        <span class="ac-avatar"></span><div><b>${user}</b><small>Hace 3 semanas</small></div>
        <span class="ac-rating">${score}</span>
      </div></div>
    </article>`), 'Opinión')
})()
