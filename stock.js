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
/* Relit la version en base, la change et l'enregistre d'un seul bloc : une autre fenêtre ouverte ne peut pas être écrasée. */
export async function changer(id, f) {
  const b = await ouvrirBase();
  return new Promise((ok, non) => {
    const t = b.transaction('voyages', 'readwrite'), s = t.objectStore('voyages'), g = s.get(id); let r, err;
    g.onsuccess = () => { try { if (!g.result) throw Error('Ce voyage a été supprimé dans une autre fenêtre.'); r = f(g.result); s.put(r); } catch (e) { err = e; t.abort(); } };
    t.oncomplete = () => ok(r); t.onerror = t.onabort = () => non(err || t.error || Error('Enregistrement impossible'));
  });
}
export const oter = (id) => op('voyages', 'readwrite', (s) => s.delete(id));
export const fichier = (id) => op('fichiers', 'readonly', (s) => s.get(id));
export const garderFichier = (f) => op('fichiers', 'readwrite', (s) => s.put(f));
/* Tout ce que les voyages citent, en texte : marche aussi pour un voyage abîmé, dont les billets ne doivent pas partir. */
const cites = async () => JSON.stringify(await tous());
/* Efface tout de suite ces billets, sauf si une étape s'en sert encore (suppression annulée, copie). */
export async function oterFichiers(ids) {
  const u = await cites(); for (const id of ids) if (!u.includes(`"${id}"`)) await op('fichiers', 'readwrite', (s) => s.delete(id));
}
/* Au démarrage : efface les billets qui n'appartiennent plus à aucune étape. Ceux de moins d'un jour restent : une saisie peut être ouverte dans une autre fenêtre. */
export async function menage() {
  const u = await cites(), k = await op('fichiers', 'readonly', (s) => s.getAllKeys());
  const recent = (id) => Date.now() - parseInt(id.slice(9), 36) < 864e5;
  for (const id of k) if (!u.includes(`"${id}"`) && !recent(id)) await op('fichiers', 'readwrite', (s) => s.delete(id));
}
