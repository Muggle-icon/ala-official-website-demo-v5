(() => {
  const root = document.documentElement;
  const key = 'ala-official-website-demo-v5:language';
  function preference() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  const requested = new URL(location.href).searchParams.get('lang');
  const viaHistory = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  const saved = preference();
  const initial = (viaHistory && saved) || (['es', 'zh'].includes(requested) ? requested : saved);
  // Set the locale before layout, including when opening a shared article directly.
  if (initial === 'zh') {
    root.lang = 'zh-CN';
    root.dataset.translating = '';
    // A truncated response must not leave an otherwise readable page hidden.
    setTimeout(() => { delete root.dataset.translating; }, 1250);
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (typeof ALA_ZH === 'undefined') {
      root.lang = 'es-MX';
      delete root.dataset.translating;
      return;
    }
    const group = document.querySelector('.language-switch');
    const buttons = group.querySelectorAll('button');
    const attributes = ['aria-label', 'aria-roledescription', 'alt', 'title', 'href'];
    // Keep the actual nodes (including whitespace), so toggling never resets a
    // slider, a selected filter, a disclosure or keyboard focus.
    const originals = new WeakMap();
    function translate(text) {
      if (Object.hasOwn(ALA_ZH, text)) return ALA_ZH[text];
      const count = text.match(/^(.+) (\(\d+\))$/);
      if (count && ALA_ZH[count[1]]) return ALA_ZH[count[1]] + ' ' + count[2];
      const slide = text.match(/^(Noticia|Opinión) (\d+) de (\d+)\. (.+)$/);
      if (slide) {
        const type = slide[1] === 'Noticia' ? '新闻' : '评论';
        return '第 ' + slide[2] + ' 条' + type + '，共 ' + slide[3] + ' 条。' + (ALA_ZH[slide[4]] || slide[4]);
      }
      return text;
    }
    function localLink(value) {
      // Keep fragment-only links and external destinations untouched.
      if (!/^\.\.?\//.test(value)) return value;
      const url = new URL(value, location.href);
      url.searchParams.set('lang', 'zh');
      return value.split(/[?#]/)[0] + url.search + url.hash;
    }
    function update(node, chinese) {
      if (!node) return;
      const value = node.nodeValue;
      const old = originals.get(node);
      if (old && value === old.result) {
        if (!chinese) {
          originals.delete(node);
          node.nodeValue = old.source;
        }
        return;
      }
      if (!chinese || !value) return;
      let result;
      if (node.name === 'href') result = localLink(value);
      else {
        const text = value.trim().replace(/\s+/g, ' ');
        const translated = translate(text);
        if (translated === text) return;
        result = value.replace(value.trim(), () => translated);
        // Avoid a Latin word space between the two colors of a Chinese heading.
        if (node.parentElement?.matches('h1,h2,h3') && /[\p{Script=Han}]\s+$/u.test(result)) {
          const next = node.nextElementSibling;
          if (next && /^[\p{Script=Han}]/u.test(translate(next.textContent.trim()))) result = result.trimEnd();
        }
      }
      if (result !== value) {
        originals.set(node, {source: value, result});
        node.nodeValue = result;
      }
    }
    function localize(node, chinese) {
      if (node.nodeType === Node.TEXT_NODE) return update(node, chinese);
      if (node.nodeType !== Node.ELEMENT_NODE || node.matches('script,style,noscript')) return;
      for (const attr of attributes) update(node.getAttributeNode(attr), chinese);
      for (const child of node.childNodes) localize(child, chinese);
    }
    // Dynamic news, FAQs and cards are created from the same Spanish sources.
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'attributes') update(record.target.getAttributeNode(record.attributeName), true);
        else if (record.type === 'characterData') update(record.target, true);
        else for (const child of record.addedNodes) localize(child, true);
      }
    });
    function apply(lang, fromButton = false) {
      const chinese = lang === 'zh';
      const changed = !root.lang.startsWith(lang);
      const url = new URL(location.href);
      if (chinese || fromButton || url.searchParams.has('lang')) {
        url.searchParams.set('lang', lang);
        if (url.href !== location.href) history.replaceState(history.state, '', url);
      }
      try { localStorage.setItem(key, lang); } catch { /* Links also carry the locale. */ }
      const anchor = fromButton && scrollY > 0 && document.elementFromPoint(innerWidth / 2, innerHeight * .35);
      const before = anchor && anchor.getBoundingClientRect().top;
      observer.disconnect();
      root.lang = chinese ? 'zh-CN' : 'es-MX';
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
      localize(document.querySelector('title'), chinese);
      localize(document.body, chinese);
      if (chinese) observer.observe(document.body, {
        subtree: true, childList: true, characterData: true, attributeFilter: attributes
      });
      if (changed) document.dispatchEvent(new Event('ala:language'));
      if (anchor && anchor.isConnected) {
        scrollBy({top: anchor.getBoundingClientRect().top - before, behavior: 'instant'});
      }
    }
    for (const button of buttons) button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') !== 'true') apply(button.dataset.lang, true);
    });
    group.hidden = false;
    try { apply(initial === 'zh' ? 'zh' : 'es'); }
    finally { delete root.dataset.translating; }
    window.addEventListener('pageshow', event => {
      const saved = preference();
      if (event.persisted && ['es','zh'].includes(saved) && !root.lang.startsWith(saved)) apply(saved);
    });
    // In-page history entries made before a toggle may still carry the old query.
    window.addEventListener('popstate', () => {
      const lang = root.lang.slice(0, 2);
      const url = new URL(location.href);
      if ((url.searchParams.get('lang') || 'es') === lang) return;
      url.searchParams.set('lang', lang);
      history.replaceState(history.state, '', url);
    });
  });
})();
