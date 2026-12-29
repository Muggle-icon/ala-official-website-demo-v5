// Static V5 documents only. Language and category are applied locally from the
// address bar. No external destinations, form data or other Pages sites.
const root = self.registration.scope;
const prefix = 'ala-demo-v5:' + root + ':';
const bucket = prefix + version;
const storage = caches.open(bucket).catch(() => null);
const documents = new Set(routes.map(path => root + path));
function keyFor(url) {
  if (typeof url !== "string" || !url.startsWith(root)) return;
  const u = new URL(url);
  u.hash = '';
  if (url.startsWith(root + 'assets/')) {
    if (!/\.(webp|png|svg|woff2)$/.test(u.pathname) || [...u.searchParams.keys()].some(k => k !== 'v')) return;
    return u.href;
  }
  u.search = '';
  const canonical = u.href.replace(/\/index\.html$/, '/');
  if (documents.has(canonical)) return canonical;
}
async function read(key) {
  const cache = await storage;
  return cache?.match(key).catch(() => null);
}
function valid(key, response) {
  return response.status === 200 && response.type === 'basic' && !response.redirected &&
    (documents.has(key) ? /^text\/html/ : /^(image\/|font\/|application\/(?:font|octet-stream))/)
      .test(response.headers.get('Content-Type') || '');
}
async function write(key, response) {
  const cache = await storage;
  if (cache) await cache.put(key, response).catch(() => {});
}
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  const keys = await caches.keys().catch(() => []);
  await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== bucket).map(k => caches.delete(k)));
})()));
let warming;
async function warmSections() {
  // Small, uncropped copies also cover an offline change of screen size.
  const sections = routes.filter(path => path.split('/').length <= 2);
  const art = sections.map(path => 'assets/screen/' + (path ?
    'banner-' + path.slice(0,-1) + '-960.webp' : 'retrato-640.webp'));
  for (const path of [...sections,...art]) {
    const key = root + path;
    if (await read(key)) continue;
    try {
      const response = await fetch(key, {cache:'force-cache', priority:'low'});
      if (!valid(key,response)) break;
      await write(key,response);
    } catch { break; }
  }
}
self.addEventListener('message', event => {
  if (!documents.has(keyFor(event.source?.url))) return;
  if (event.data?.type === 'sections') {
    if (!warming) warming = warmSections().finally(() => { warming = null; });
    event.waitUntil(warming);
    return;
  }
  if (event.data?.type !== 'prime' || !Array.isArray(event.data.assets)) return;
  const urls = new Set([event.source.url, ...event.data.assets]);
  event.waitUntil(Promise.all([...urls].map(async url => {
    const key = keyFor(url);
    if (!key || await read(key)) return;
    try {
      const response = await fetch(url, {
        cache: documents.has(key) ? 'force-cache' : 'only-if-cached', mode:'same-origin'
      });
      if (valid(key,response)) await write(key,response);
    } catch { /* Uncached assets are picked up on the next online visit. */ }
  })));
});
async function fallback(key, cached, error) {
  const hit = await cached;
  if (hit) return hit;
  const name = key.split('/').pop();
  const banner = name.match(/^(banner-[a-z]+)-\d+\.webp$/);
  const small = banner ? banner[1] + '-960.webp' : /^retrato(-\d+)?\.webp$/.test(name) && 'retrato-640.webp';
  if (small) return (await read(root + 'assets/screen/' + small)) || error;
  return error;
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const key = keyFor(request.url);
  if (!key || (documents.has(key) && request.mode !== 'navigate')) return;
  const cached = read(key);
  // Allow the original link to get a fresh page. If the network hangs, serve
  // the last valid copy and let the update finish outside the critical path.
  let saved;
  const online = (async () => {
    if (!documents.has(key) && request.cache !== 'reload') {
      const hit = await cached;
      if (hit) return hit;
    }
    try {
      const response = await fetch(request);
      if (valid(key,response)) saved = write(key,response.clone());
      else return fallback(key,cached,response);
      return response;
    } catch {
      return fallback(key,cached,Response.error());
    }
  })();
  event.waitUntil(online.then(() => saved));
  event.respondWith(documents.has(key) ? Promise.race([
    online,
    new Promise(resolve => setTimeout(() => resolve(cached.then(hit => hit || online)), 1200))
  ]) : online);
});
