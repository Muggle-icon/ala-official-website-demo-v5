(() => {
  // Before the parser reaches below-the-fold art, defer only its bitmaps.
  // Leave text, controls, gradients and section geometry intact.
  if ('IntersectionObserver' in window) {
    const html = document.documentElement;
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.setAttribute('data-art-visible', '');
        observer.unobserve(target);
      }
    }, {rootMargin: '360px 0px'});
    html.dataset.deferArt = '';
    const fallback = setTimeout(() => { delete html.dataset.deferArt; }, 8000);
    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('main > :not(:first-child), [data-footer-root]')
        .forEach(el => observer.observe(el));
      clearTimeout(fallback);
    }, {once:true});
  }

  if (!('serviceWorker' in navigator) || !isSecureContext || location.protocol === 'file:') return;
  const root = new URL(document.currentScript.dataset.root, location.href);
  // Never claim another site's root when embedded or copied into a report.
  if (root.pathname !== '/ala-official-website-demo-v5/' &&
      !['127.0.0.1','localhost'].includes(root.hostname)) return;
  const sw = navigator.serviceWorker;
  const firstView = !sw.controller;
  sw.register(new URL('sw.js', root), {scope:root.href, updateViaCache:'none'})
    .then(() => sw.ready).then(reg => {
      if (reg.scope !== root.href) return;
      // The worker did not see the request that installed it. Reuse the HTTP
      // cache for that document and its artwork, even if one image hangs.
      if (firstView || sw.controller !== reg.active) {
        const prime = () => {
          const assets = performance.getEntriesByType('resource')
            .filter(e => e.name.startsWith(root.href+'assets/') && e.decodedBodySize > 0)
            .map(e => e.name);
          reg.active?.postMessage({type:'prime', assets});
        };
        prime();
        if (document.readyState !== 'complete') addEventListener('load', prime, {once:true});
      }
      // Idle, one document at a time, and never prefetch on constrained links.
      setTimeout(() => {
        const net = navigator.connection;
        if (document.hidden || !navigator.onLine || net?.saveData ||
            (net?.effectiveType && net.effectiveType !== '4g')) return;
        reg.active?.postMessage({type:'sections'});
      }, 6500);
    }).catch(() => {}); // Storage restrictions must not prevent normal navigation.
})();
