(() => {
  const share = document.querySelector('.ed-share')
  if (share) {
    const back = document.querySelector('.ed-back')
    if (document.referrer) {
      const source = new URL(document.referrer)
      const archive = new URL('../', location.href)
      if (source.origin === archive.origin && source.pathname === archive.pathname) {
        archive.search = source.search
        archive.searchParams.delete('lang')
        back.href = '../' + archive.search + '#articulos'
      }
    }
    const status = share.querySelector('[role=status]')
    let reset
    share.querySelector('button').addEventListener('click', async () => {
      const link = location.origin + location.pathname + (document.documentElement.lang === 'zh-CN' ? '?lang=zh' : '')
      try {
        await navigator.clipboard.writeText(link)
        status.textContent = 'Enlace copiado'
      } catch {
        status.textContent = link
      }
      clearTimeout(reset)
      reset = setTimeout(() => { status.textContent = '' }, 4000)
    })
    return
  }

  // Image bounds in the supplied 1920px presentation panels.
  const items = [
    {
      title: 'ALA obtiene la autorización de uso del distintivo "HECHO EN MÉXICO"',
      summary: 'El 10 de noviembre de 2026, la Secretaría de Economía otorgó a QUANTUM WEALTH SOLUTIONS, S.A.P.I. DE C.V., SOFOM, E.N.R., entidad operadora de ALA en México, la autorización para utilizar el distintivo "HECHO EN MÉXICO" con fines publicitarios.',
      date: '25 ENE', picture: [2, 234, 168, 740, 800], more: '../#regulacion', label: 'Ver el registro de ALA'
    },
    {
      title: 'ALA suma tres visitas a la UNAM para reclutar talento local',
      summary: 'El 13 de noviembre, ALA y su entidad operadora, QUANTUM (Quantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R.), participaron en la segunda jornada de la Feria de Empleo Especial para Empresas Chinas.',
      date: '25 ENE', picture: [3, 344, 229], href: '../blog/unam/'
    },
    {
      title: 'Tecnología para ampliar el acceso al crédito',
      summary: 'El reportaje aborda cómo la evaluación digital y el desarrollo gradual del crédito buscan reducir barreras para personas con poco o ningún historial financiero en México.',
      date: '25 ENE', picture: [3, 344, 555],
      href: 'https://elreportero.mx/2026/01/25/ala-prestamos-tecnologia-para-cerrar-la-brecha-de-los-servicios-financieros-tradicionales-en-mexico/'
    },
    {
      title: 'Crédito para trabajadores en México',
      summary: 'El comunicado presenta el enfoque digital de ALA ante necesidades de liquidez de corto plazo, como gastos familiares imprevistos o faltantes antes del día de pago.',
      date: '23 ENE', picture: [3, 344, 881],
      href: 'https://www.barchart.com/story/news/37208965/quantum-subsidiary-ala-prestamos-precision-engineers-liquidity-solutions-for-mexicos-workforce'
    },
    {
      title: 'Inclusión financiera con crédito digital',
      summary: 'El comunicado describe un modelo de crédito digital orientado a personas con acceso limitado a servicios financieros y a necesidades de liquidez de corto plazo.',
      date: '17 ENE', picture: [4, 344, 37],
      href: 'https://markets.financialcontent.com/stocks/article/getnews-2026-1-17-quantum-subsidiary-ala-prstamos-drives-financial-inclusion-in-mexico-through-digital-first-credit-solutions'
    },
    {
      title: 'Revisa tus datos antes de enviar la solicitud',
      summary: 'Comprueba tu nombre, celular y correo antes de enviar la solicitud. Si encuentras un error, corrígelo y revisa el resumen actualizado.',
      date: '24 SEP', picture: [4, 344, 363], more: '../#solicitud', label: 'Ver los pasos de la solicitud'
    },
    {
      title: 'Así te orienta el equipo de atención',
      summary: 'Al pedir ayuda, explica en qué paso surgió tu duda y ten a la mano el aviso o los datos del pago que necesitas consultar.',
      date: '27 AGO', picture: [4, 344, 689], more: '../ayuda/#contacto', label: 'Ver canales de atención'
    }
  ]
  const photo = ([n, x, y, w = 400, h = n === 3 ? 1170 : 1150]) =>
    `<span class="ed-photo"><i style="background-image:url('../assets/noticias-${n}.webp');background-size:${192000/w}%;background-position:${x*100/(1920-w)}% ${y*100/(h-w*0.6)}%"></i></span>`
  const arrow = '<span class="inline-arrow" aria-hidden="true"></span>'
  function card(index, featured = false) {
    const {title, date, picture, href, summary} = items[index]
    const tag = href ? 'a' : 'button'
    const action = href ? `href="${href}" ${href.startsWith('https:') ? 'target="_blank" rel="noopener noreferrer"' : ''}` :
      `type="button" data-note="${index}" aria-haspopup="dialog"`
    const time = `<span class="ed-date">${date} <span>2026</span></span>`
    return `<${tag} ${action} class="ed-card">
      ${featured ? '' : time}${photo(picture)}
      <span class="ed-copy">
        ${featured ? time : ''}
        <strong>${title}</strong>
        <span class="ed-extract">${summary}</span>
        <span class="ed-go">${index < 2 ? 'Leer la noticia' : 'Leer más'} ${arrow}</span>
      </span>
    </${tag}>`
  }

  const section = document.getElementById('novedades')
  const archive = document.getElementById('archivo')
  const more = section.querySelector('.ed-more')
  section.querySelector('.ed-list').innerHTML = [1, 2, 3, 4].map(i => card(i)).join('')
  archive.innerHTML = [5, 6].map(i => card(i)).join('')
  more.addEventListener('click', () => {
    archive.hidden = !archive.hidden
    more.setAttribute('aria-expanded', !archive.hidden)
    more.firstChild.textContent = archive.hidden ? 'Ver más ' : 'Ver menos '
    if (archive.hidden) more.scrollIntoView({block: 'nearest'})
    else {
      archive.firstElementChild.focus({preventScroll: true})
      archive.scrollIntoView({block: 'nearest'})
    }
  })

  const featured = document.getElementById('ed-current')
  const dots = document.querySelector('.ed-dots')
  const order = [1, 0, 2]
  let current = 1
  function show(index) {
    current = (index + order.length) % order.length
    featured.innerHTML = card(order[current], true)
    Array.from(dots.children).forEach((button, i) => button.setAttribute('aria-pressed', current === i))
  }
  order.forEach((id, i) => {
    const dot = document.createElement('button')
    dot.setAttribute('aria-label', items[id].title)
    dot.addEventListener('click', () => { if (current !== i) show(i) })
    dots.append(dot)
  })
  dots.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    show(current + (event.key === 'ArrowLeft' ? -1 : 1))
    dots.children[current].focus()
  })
  show(current)
  let origin
  featured.addEventListener('pointerdown', event => {
    if (event.target.closest('.ed-photo')) origin = event.clientX
  })
  featured.addEventListener('pointercancel', () => { origin = null })
  featured.addEventListener('pointerup', event => {
    if (origin != null && Math.abs(event.clientX - origin) > 35) show(current + (event.clientX < origin ? 1 : -1))
    origin = null
  })
  const dialog = document.querySelector('.ed-summary')
  document.querySelector('.ed-news').addEventListener('click', event => {
    const button = event.target.closest('[data-note]')
    if (!button) return
    const item = items[button.dataset.note]
    dialog.querySelector('.ed-detail').innerHTML = `${photo(item.picture)}
      <h2 id="ed-headline">${item.title}</h2><p>${item.summary}</p>
      <a class="ed-go" href="${item.more}">${item.label} ${arrow}</a>`
    dialog.showModal()
  })
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close() })
})()
