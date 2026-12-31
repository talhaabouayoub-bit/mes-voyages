/* Règles de l'appli, sans affichage : types d'étapes, heures, tri, partage. Testé par ../essais.mjs */
export const TYPES = {
  avion: { nom: 'Avion', sens: 1, champs: { num: 'Compagnie et n° de vol', de: 'Aéroport de départ', a: "Aéroport d'arrivée", ref: 'N° de réservation', place: 'Siège', quai: 'Terminal, porte', bagage: 'Bagages' } },
  bus: { nom: 'Bus', sens: 1, champs: { num: 'Compagnie et ligne', de: 'Départ', a: 'Arrivée', ref: 'N° de réservation', place: 'Place', quai: 'Quai', bagage: 'Bagages' } },
  train: { nom: 'Train', sens: 1, champs: { num: 'Compagnie et n° de train', de: 'Gare de départ', a: "Gare d'arrivée", ref: 'N° de réservation', place: 'Voiture et place', quai: 'Quai', bagage: 'Bagages' } },
  taxi: { nom: 'Taxi', sens: 1, champs: { de: 'Départ', a: 'Arrivée', contact: 'Chauffeur ou société', tel: 'Téléphone', prix: 'Prix convenu', ref: 'N° de réservation' } },
  voiture: { nom: 'Véhicule personnel', sens: 1, champs: { de: 'Départ', a: 'Arrivée', num: 'Véhicule', quai: 'Parking prévu' } },
  hotel: { nom: 'Hôtel', nuit: 1, champs: { nom: "Nom de l'hôtel", adresse: 'Adresse', ref: 'N° de réservation', tel: 'Téléphone', prix: 'Prix', acces: 'Accès : étage, codes, Wi-Fi' } },
  airbnb: { nom: 'Airbnb', nuit: 1, champs: { nom: 'Nom du logement', adresse: 'Adresse', ref: 'N° de réservation', contact: "Nom de l'hôte", tel: 'Téléphone', prix: 'Prix', acces: 'Accès : codes, clés, Wi-Fi' } },
  miqat: { nom: 'Miqat', champs: { nom: 'Miqat', adresse: 'Précision (en avion, en train, sur place)' } },
  visite: { nom: 'Lieu à visiter', champs: { nom: 'Lieu', adresse: 'Adresse', tel: 'Téléphone' } },
  autre: { nom: 'Autre', champs: { nom: 'Titre', adresse: 'Adresse', tel: 'Téléphone', ref: 'N° de réservation' } },
};
export const ETATS = { reserver: 'À réserver', reserve: 'Réservé', paye: 'Payé' };
export const TEINTES = ['nuit', 'emeraude', 'terre', 'prune', 'ardoise'];
export const PAYS = [['Europe/Paris', 'France'], ['Asia/Riyadh', 'Arabie saoudite'], ['Africa/Algiers', 'Algérie'], ['Africa/Casablanca', 'Maroc'], ['Africa/Tunis', 'Tunisie'], ['Europe/Istanbul', 'Turquie'], ['Africa/Cairo', 'Égypte'], ['Asia/Dubai', 'Émirats arabes unis'], ['Asia/Qatar', 'Qatar'], ['Asia/Amman', 'Jordanie'], ['Europe/Zurich', 'Suisse'], ['Europe/Brussels', 'Belgique'], ['Europe/Madrid', 'Espagne'], ['Europe/Rome', 'Italie'], ['Europe/Berlin', 'Allemagne'], ['Europe/London', 'Royaume-Uni'], ['Europe/Lisbon', 'Portugal'], ['Africa/Dakar', 'Sénégal']];
/* Ce qu'un lien « sans numéros » n'emporte jamais. */
export const PRIVES = ['ref', 'tel', 'contact', 'acces', 'place', 'note', 'prix'];
const TEXTES = ['nom', 'de', 'a', 'num', 'ref', 'place', 'quai', 'bagage', 'contact', 'tel', 'prix', 'adresse', 'acces', 'note'];

export const nouvelId = () => [...crypto.getRandomValues(new Uint8Array(9))].map((b) => (b % 36).toString(36)).join('') + Date.now().toString(36);
export function zoneOk(z) { try { new Intl.DateTimeFormat('fr', { timeZone: z }); return typeof z === 'string' && !!z; } catch { return false; } }

function decalage(ms, zone) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(ms).map((x) => [x.type, +x.value]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
}
/* Heure affichée sur place → instant réel. Sans heure : fin de journée, pour rester « à venir » tout le jour. */
export function instant(jour, heure, zone) {
  if (!jour) return NaN;
  const u = Date.parse(`${jour}T${heure || '23:59'}:00Z`); let t = u - decalage(u, zone); t = u - decalage(t, zone); return t;
}
const vaA = (e) => (e.de || '?') + ' → ' + (e.a || '?');
export function titre(e) {
  const T = TYPES[e.type];
  if (T.sens) return e.de || e.a ? vaA(e) : e.num || T.nom;
  return (e.type === 'miqat' ? 'Miqat : ' : '') + (e.nom || T.nom);
}
/* Tous les moments du voyage, dans l'ordre réel : départs, arrivées, entrées et sorties de logement. */
export function moments(v) {
  const M = [];
  for (const e of v.etapes) {
    const T = TYPES[e.type], base = { e, id: e.id };
    M.push({ ...base, quoi: 'debut', t: instant(e.jd, e.hd, e.zd), jour: e.jd, heure: e.hd, zone: e.zd, titre: T.nuit ? 'Arrivée : ' + titre(e) : titre(e) });
    if (e.jf && (T.sens || T.nuit)) M.push({ ...base, quoi: 'fin', t: instant(e.jf, e.hf, e.zf), jour: e.jf, heure: e.hf, zone: e.zf, titre: T.nuit ? 'Quitter : ' + titre(e) : 'Arrivée : ' + (e.a || T.nom) });
  }
  return M.sort((a, b) => a.t - b.t || (a.quoi === 'fin' ? -1 : 1));
}
export function situer(v, now) {
  const M = moments(v), i = M.findIndex((m) => m.t > now);
  return { M, suivant: i < 0 ? null : M[i], dernier: i < 0 ? M.at(-1) : M[i - 1], avant: i === 0, fini: M.length > 0 && i < 0, enRoute: i > 0 && M[i].quoi === 'fin' && !!TYPES[M[i].e.type].sens };
}
export function reste(ms) {
  const m = Math.max(0, Math.ceil(ms / 60000)), j = Math.floor(m / 1440), h = Math.floor(m / 60);
  if (j >= 2) return { n: j, u: 'jours' };
  if (h >= 1) return { n: `${h} h ${String(m % 60).padStart(2, '0')}`, u: '' };
  return { n: m, u: m > 1 ? 'minutes' : 'minute' };
}
export function dates(v) { const J = v.etapes.flatMap((e) => [e.jd, e.jf]).filter(Boolean).sort(); return J.length ? [J[0], J.at(-1)] : null; }
export function verifier(e) {
  if (!e.jd) return 'Il manque la date.';
  const T = TYPES[e.type];
  if (T.champs.nom && !e.nom) return `Il manque : ${T.champs.nom.toLowerCase()}.`;
  if (T.sens && !e.de && !e.a) return "Indiquez au moins le départ ou l'arrivée.";
  if (e.hf && !e.jf) return "Il manque la date d'arrivée.";
  if (e.jf && (e.hd && e.hf ? instant(e.jf, e.hf, e.zf) <= instant(e.jd, e.hd, e.zd) : e.jf < e.jd)) return T.nuit ? "Le départ est avant l'arrivée." : "L'arrivée est avant le départ. Vérifiez aussi les pays.";
  return '';
}

/* Tout ce qui vient de l'extérieur (lien, fichier) passe ici : rien d'inconnu n'est gardé. */
const tx = (x, n = 300) => (typeof x === 'string' ? x : '').slice(0, n), idOk = (x) => (typeof x === 'string' && /^[\w-]{4,40}$/.test(x) ? x : nouvelId());
const jr = (x) => { if (!/^\d{4}-\d\d-\d\d$/.test(x || '')) return ''; const d = new Date(x + 'T00:00Z'); return !isNaN(d) && d.toISOString().startsWith(x) ? x : ''; };
const hr = (x) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(x || '') ? x : '');
export function nettoyer(v) {
  if (!v || typeof v !== 'object' || !Array.isArray(v.etapes)) throw Error("Ce n'est pas un voyage de l'appli.");
  return { id: idOk(v.id), nom: tx(v.nom, 80) || 'Voyage', genre: v.genre === 'omra' ? 'omra' : 'voyage', teinte: TEINTES.includes(v.teinte) ? v.teinte : 'nuit', maj: Number(v.maj) || Date.now(), masque: !!v.masque,
    etapes: v.etapes.slice(0, 300).filter((e) => e && TYPES[e.type] && Object.hasOwn(TYPES, e.type) && jr(e.jd)).map((e) => {
      const o = { id: idOk(e.id), type: e.type, jd: jr(e.jd), hd: hr(e.hd), zd: zoneOk(e.zd) ? e.zd : 'Europe/Paris', jf: jr(e.jf), hf: hr(e.hf), zf: zoneOk(e.zf) ? e.zf : zoneOk(e.zd) ? e.zd : 'Europe/Paris', etat: Object.hasOwn(ETATS, e.etat) ? e.etat : '', gps: /^-?\d{1,2}\.\d{1,7},-?\d{1,3}\.\d{1,7}$/.test(e.gps || '') ? e.gps : '' };
      for (const c of TEXTES) if (e[c]) o[c] = tx(e[c], c === 'note' || c === 'acces' ? 2000 : 300);
      o.pj = (Array.isArray(e.pj) ? e.pj : []).filter((x) => typeof x === 'string' && /^[\w-]{4,40}$/.test(x)).slice(0, 20); return o; }),
    liste: (Array.isArray(v.liste) ? v.liste : []).slice(0, 200).filter((x) => x && x.t).map((x) => ({ id: idOk(x.id), t: tx(x.t, 200), fait: !!x.fait })) };
}
/* Copie à envoyer : jamais les cases cochées ; sans les numéros si « complet » est faux. */
export function pourEnvoi(v, { numeros, billets }) {
  const c = structuredClone(v); c.masque = !numeros; c.liste.forEach((x) => { x.fait = false; });
  for (const e of c.etapes) { if (!billets) e.pj = []; if (!numeros) for (const p of PRIVES) delete e[p]; }
  return c;
}
/* Voyage reçu une 2e fois : on garde ses billets, ses cases cochées, et ses numéros si l'envoi n'en avait pas. */
export function fusionner(mien, recu) {
  const r = structuredClone(recu), vieux = new Map(mien.etapes.map((e) => [e.id, e])), f = new Map(mien.liste.map((x) => [x.id, x]));
  for (const e of r.etapes) { const m = vieux.get(e.id); if (!m) continue; e.pj = [...new Set([...m.pj, ...e.pj])]; if (r.masque) for (const p of PRIVES) if (m[p]) e[p] = m[p]; }
  r.liste.forEach((x) => { if (f.get(x.id)?.fait) x.fait = true; }); r.masque = false; return r;
}
const b64u = (o) => { let s = ''; for (let i = 0; i < o.length; i += 8192) s += String.fromCharCode(...o.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const deb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
async function passer(o, flux, max) {
  const l = new Blob([o]).stream().pipeThrough(flux).getReader(), M = []; let n = 0;
  for (;;) { const { done, value } = await l.read(); if (done) break; n += value.length; if (n > max) throw Error('Lien trop gros.'); M.push(value); }
  return new Uint8Array(await new Blob(M).arrayBuffer());
}
export async function versTexte(v) {
  const c = structuredClone(v); for (const e of c.etapes) for (const k of Object.keys(e)) if (e[k] === '' || (k === 'pj' && !e.pj.length)) delete e[k];
  const o = new TextEncoder().encode(JSON.stringify(c));
  return typeof CompressionStream === 'function' ? 'z' + b64u(await passer(o, new CompressionStream('deflate'), 1e7)) : 'j' + b64u(o);
}
export async function depuisTexte(s) {
  s = s.trim(); const i = s.indexOf('#v='); if (i >= 0) s = s.slice(i + 3); s = s.split(/\s/)[0];
  if (!/^[zj][\w-]+$/.test(s) || s.length > 400000) throw Error("Ce n'est pas un lien de voyage, ou il a été coupé.");
  let v;
  try { let o = deb64u(s.slice(1)); if (s[0] === 'z') o = await passer(o, new DecompressionStream('deflate'), 2e6); v = JSON.parse(new TextDecoder().decode(o)); } catch { throw Error('Le lien est incomplet. Demandez-le à nouveau, ou demandez le fichier.'); }
  const n = nettoyer(v); n.etapes.forEach((e) => { e.pj = []; }); return n;
}
