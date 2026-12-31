/* Tout reste dans ce téléphone (IndexedDB). Aucun envoi. */
let base;
const ouvrirBase = () => base ||= new Promise((ok, non) => {
  const r = indexedDB.open('mes-voyages', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('voyages', { keyPath: 'id' }); r.result.createObjectStore('fichiers', { keyPath: 'id' }); };
  r.onsuccess = () => { r.result.onclose = () => { base = null; }; ok(r.result); }; r.onerror = () => { base = null; non(r.error); };
});
async function op(magasin, mode, f) {
  const b = await ouvrirBase();
  return new Promise((ok, non) => { const t = b.transaction(magasin, mode), r = f(t.objectStore(magasin)); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => non(t.error || Error('Enregistrement impossible')); });
}
export const tous = () => op('voyages', 'readonly', (s) => s.getAll());
export const garder = (v) => op('voyages', 'readwrite', (s) => s.put(v));
export const oter = (id) => op('voyages', 'readwrite', (s) => s.delete(id));
export const fichier = (id) => op('fichiers', 'readonly', (s) => s.get(id));
export const garderFichier = (f) => op('fichiers', 'readwrite', (s) => s.put(f));
/* Au démarrage : efface les billets qui n'appartiennent plus à aucune étape. */
export async function menage(V) {
  const u = new Set(V.flatMap((v) => v.etapes.flatMap((e) => e.pj))), k = await op('fichiers', 'readonly', (s) => s.getAllKeys());
  for (const id of k) if (!u.has(id)) await op('fichiers', 'readwrite', (s) => s.delete(id));
}
