(() => {
  // Keyboard focus is distinct from the implicit focus browsers give a tapped range.
  document.addEventListener('keydown',e=>{
    if (e.key==='Tab' || e.key.startsWith('Arrow') || ['Home','End','PageUp','PageDown'].includes(e.key))
      document.documentElement.dataset.keyboard='';
  },true);
  document.addEventListener('pointerdown',()=>delete document.documentElement.dataset.keyboard,true);
})();

document.querySelectorAll('button[data-copy]').forEach(button => {
  const text = button.querySelector('span');
  const original = text.textContent;
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      text.textContent = '¡Copiado!';
    } catch {
      // Keep the original value available even when the browser blocks clipboard access.
      window.prompt(text.textContent, button.dataset.copy);
    }
    timer = setTimeout(() => { text.textContent = original; },1900);
  });
});
