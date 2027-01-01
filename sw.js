const VERSION = 'mes-voyages-dce0dcf585';
const FICHIERS = ['./', 'index.html', 'style.css', 'app.js', 'coeur.js', 'lieux.js', 'propositions.js', 'douaa.js', 'codes.js', 'sons/douaa-depart.m4a', 'sons/douaa-retour.m4a', 'aeroports.js', 'stock.js', 'manifest.webmanifest', 'icone-180.png', 'icone-192.png', 'icone-512.png',
  ...['pdf.js', 'pdf-ouvrier.js', 'jbig2.wasm', 'openjpeg.wasm', 'qcms_bg.wasm', 'FoxitSymbol.pfb', 'FoxitDingbats.pfb', 'LiberationSans-Regular.ttf', 'LiberationSans-Bold.ttf', 'LiberationSans-Italic.ttf', 'LiberationSans-BoldItalic.ttf'].map((f) => 'lecteur/' + f)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
/* Le cache est commun à tout le site : n'effacer que les siens. */
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('mes-voyages-') && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
/* Safari demande les sons par morceaux : une réponse entière tirée du cache serait refusée. */
async function morceau(r, plage) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(plage), b = await r.arrayBuffer(), n = b.byteLength; if (!m || !(m[1] || m[2])) return new Response(b, { headers: r.headers });
  const d = m[1] ? +m[1] : Math.max(0, n - m[2]), f = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (d > f) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  return new Response(b.slice(d, f + 1), { status: 206, headers: { 'Content-Type': 'audio/mp4', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${d}-${f}/${n}`, 'Content-Length': String(f - d + 1) } });
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => !r ? fetch(e.request) : e.request.headers.has('range') ? morceau(r, e.request.headers.get('range')) : r));
});
