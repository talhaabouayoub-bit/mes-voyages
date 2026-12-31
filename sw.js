const VERSION = 'mes-voyages-a896437e7f';
const FICHIERS = ['./', 'index.html', 'style.css', 'app.js', 'coeur.js', 'lieux.js', 'propositions.js', 'aeroports.js', 'stock.js', 'manifest.webmanifest', 'icone-180.png', 'icone-192.png', 'icone-512.png',
  ...['pdf.js', 'pdf-ouvrier.js', 'jbig2.wasm', 'openjpeg.wasm', 'qcms_bg.wasm', 'FoxitSymbol.pfb', 'FoxitDingbats.pfb', 'LiberationSans-Regular.ttf', 'LiberationSans-Bold.ttf', 'LiberationSans-Italic.ttf', 'LiberationSans-BoldItalic.ttf'].map((f) => 'lecteur/' + f)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
/* Le cache est commun à tout le site : n'effacer que les siens. */
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('mes-voyages-') && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
