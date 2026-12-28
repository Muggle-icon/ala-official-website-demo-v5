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

const recruit = document.querySelector('.slice-recruit button');
if (recruit) {
  const note = document.getElementById('recruit-note');
  recruit.addEventListener('click', () => {
    note.hidden = !note.hidden;
    recruit.setAttribute('aria-expanded', String(!note.hidden));
  });
}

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
