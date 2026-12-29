(() => {
  const panel = document.querySelector('main > .cover-ala ~ #contacto, [data-footer-root]');
  if (!panel) return;

  const base = panel.dataset.footerRoot || './';
  const documents = 'https://muggle-icon.github.io/ala-official-website-demo/';
  const urls = {
    contract: documents + 'channel/ios_contract/',
    une: documents + 'live/legal/docs/une-ala.pdf',
    despacho: documents + 'live/legal/docs/despacho-de-cobranza.pdf',
    privacy: 'https://appapi.alaprestamo.com/protocols/ios/privacy_protocol',
    terms: 'https://appgateway.alaprestamo.com/ap/protocols/ios/register',
    youtube: 'https://youtube.com/@alaprestamos',
    facebook: 'https://www.facebook.com/share/1BQbcFUN5h/',
    tiktok: 'https://www.tiktok.com/@ala_prestamos',
    condusef: 'https://ifit.condusef.gob.mx/ifit/ft_general_final.php?b=1&idnc=47835',
    sipres: 'https://webapps.condusef.gob.mx/SIPRES/jsp/home_publico.jsp?idins=16852',
    cnbv: 'https://pes.cnbv.gob.mx/',
    buro: 'https://www.buro.gob.mx/',
    mexico: base + 'noticias/#portada'
  };
  function link(key, label, icon = false) {
    const outside = urls[key].startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : '';
    const attrs = icon ? ` class="ft-mark ft-${key}" aria-label="${label}"` : '';
    return `<a href="${urls[key]}"${outside}${attrs}>${icon ? '' : label}</a>`;
  }
  panel.classList.add('ala-footer');
  panel.innerHTML = `
    <footer aria-label="Contacto y documentos de ALA">
      <a class="ft-home" href="${base === './' ? '#inicio' : base}" aria-label="ALA · Inicio"><img src="${base}assets/brand.png" alt="" width="343" height="120"></a>
      <div class="ft-grid ft-directory">
        <section>
          <h2>Contáctanos</h2>
          <p>Si necesitas ayuda, llama a nuestra línea de atención o envíanos un correo electrónico.</p>
          <a class="ft-support" href="${document.querySelector('.channels#contacto') ? '#contacto' : base + 'ayuda/#contacto'}">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
              <path d="M3 12a9 9 0 1 1 18 0v4a5 5 0 0 1-5 5h-2"/>
              <rect x="3" y="11" width="4" height="7" rx="2"/><rect x="17" y="11" width="4" height="7" rx="2"/>
            </svg>Atención en línea
          </a>
          <dl>
            <dt>Teléfono</dt><dd><a href="tel:+528009530794">8009530794</a>, <a href="tel:+528002883450">8002883450</a></dd>
            <dt>Correo electrónico</dt><dd><a href="mailto:contacto-ala@alaprestamo.com">contacto-ala@alaprestamo.com</a></dd>
            <dt>Horario de atención</dt><dd>De lunes a domingo, de 9:00 a 18:00.</dd>
          </dl>
          <p>Por favor, envía por correo electrónico el problema que presentas e incluye tu número de teléfono para que podamos confirmarlo contigo y solucionarlo más rápido.</p>
        </section>
        <section>
          <h2><a href="${base}nosotros/">Sobre nosotros</a></h2>
          <p>Razón social</p>
          <p class="ft-name">Quantum Wealth Solutions, S.A.P.I. DE C.V. SOFOM E.N.R</p>
          <p>Dirección de la empresa</p>
          <address>AV. PASEO DE LA REFORMA 295, PISO 6 OFICINA 1503,<br>COL. CUAUHTÉMOC, CUAUHTÉMOC,<br> CIUDAD DE MÉXICO, C.P. 06500, MÉXICO</address>
          <p>Unidad especializada de atención a usuarios (UNE)</p>
          <div class="ft-user">${link('une','UNE ALA')}${link('despacho','Despacho de cobranza')}</div>
        </section>
        <section>
          <h2 id="documentos">Documentos Legales</h2>
          <div class="ft-legal">
            ${link('contract','Contrato de Préstamo')}
            ${link('privacy','Aviso de Privacidad')}
            ${link('terms','Términos y Condiciones de Uso')}
          </div>
          <h2>Síguenos</h2>
          <div class="ft-social">
            ${link('youtube','YouTube',true)}
            ${link('facebook','Facebook',true)}
            ${link('tiktok','TikTok',true)}
          </div>
        </section>
      </div>
      <div class="ft-grid ft-register">
        <section>
          ${link('condusef','CONDUSEF',true)}
          <p>La Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros (CONDUSEF) es el organismo público encargado de promover, asesorar, proteger y defender los derechos e intereses de los usuarios frente a las instituciones financieras.</p>
          <p>Para más información, consulta el sitio oficial de la ${link('condusef','CONDUSEF')}.</p>
        </section>
        <section>
          ${link('sipres','SIPRES',true)}
          <p>ALA se encuentra inscrita en el Sistema de Registro de Prestadores de Servicios Financieros (SIPRES). Este registro otorga constancia del reconocimiento oficial de la entidad, ofreciendo validación con efectos frente a terceros sobre su presencia real y funcionamiento regular.</p>
          <p>Consulta directamente en el portal de ${link('sipres','SIPRES - CONDUSEF')}.</p>
        </section>
        <section>
          ${link('cnbv','CNBV',true)}
          <p>ALA es una entidad supervisada por la Comisión Nacional Bancaria y de Valores (CNBV), autoridad encargada de regular y monitorear nuestro funcionamiento operativo y financiero en conjunto con la CONDUSEF.</p>
          <p>Puedes verificar nuestra situación regulatoria en el portal oficial de la ${link('cnbv','CNBV')}.</p>
        </section>
        <section>
          ${link('buro','Buró de Entidades Financieras',true)}
          <p>El Buró de Entidades Financieras da reconocimiento e integra el historial general de cumplimiento normativo, desempeño operativo y actualizaciones de valor con las que cuenta ALA para brindar mayor transparencia a los usuarios.</p>
          <p>Puedes consultar la información en el portal del ${link('buro','Buró de Entidades Financieras')}.</p>
        </section>
        <section>
          ${link('mexico','Hecho en México · Noticias de ALA',true)}
          <p>Recibimos este distintivo por parte de la Secretaría de Economía, 2026</p>
        </section>
      </div>
    </footer>`;
})();
