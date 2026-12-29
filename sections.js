// Expand one row per group and retain keyboard focus on its heading.
document.querySelectorAll('.slice-list').forEach(group => {
  const controls = group.querySelectorAll('.slice-control');
  controls.forEach(button => button.addEventListener('click', () => {
    controls.forEach(row => {
      const open = row === button && row.getAttribute('aria-expanded') !== 'true';
      row.setAttribute('aria-expanded', String(open));
      document.getElementById(row.getAttribute('aria-controls')).inert = !open;
    });
  }));
});

const sections = document.getElementById('secciones');
if (sections) {
  const links = [...sections.querySelectorAll('a')];
  const targets = links.map(link => document.getElementById(link.hash.slice(1)));
  function markCurrent() {
    const top = sections.getBoundingClientRect().bottom + 8;
    let selected = 0;
    targets.forEach((target, index) => {
      if (target.getBoundingClientRect().top <= top) selected = index;
    });
    if (!links[selected].hasAttribute('aria-current')) {
      links.forEach(link => link.removeAttribute('aria-current'));
      links[selected].setAttribute('aria-current', 'location');
    }
  }
  window.addEventListener('scroll', markCurrent, { passive: true });
  window.addEventListener('resize', markCurrent);
  markCurrent();
}

// The illustration belongs to the open disclosure on phones and sits beside the list on desktop.
const privacy = document.querySelector('#privacidad .slice-columns');
if (privacy) {
  const art = privacy.querySelector('.slice-photo');
  const narrow = matchMedia('(max-width: 860px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let selected = privacy.querySelector('[data-art][aria-expanded="true"]');

  function showArt() {
    const name = selected.dataset.art;
    const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'es';
    const file = name === 'encryption' ? name : name + '-' + lang;
    const src = '../assets/security/' + file + '.svg';
    const panel = document.getElementById(selected.getAttribute('aria-controls'));
    const container = narrow.matches ? panel.firstElementChild : privacy;
    if (art.parentElement !== container) art.remove();
    if (art.getAttribute('data') !== src) art.setAttribute('data', src);
    if (!art.isConnected) container.append(art);
  }

  privacy.addEventListener('click', event => {
    const button = event.target.closest('[data-art][aria-expanded="true"]');
    if (!button) return;
    selected = button;
    showArt();
    // Closing a taller panel above can leave the new heading behind the sticky tabs.
    if (narrow.matches && button.getBoundingClientRect().top < sections.getBoundingClientRect().bottom) {
      button.scrollIntoView({block: 'start', behavior: reduced.matches ? 'instant' : 'smooth'});
    }
  });
  narrow.addEventListener('change', showArt);
  document.addEventListener('ala:language', showArt);
  showArt();
}
