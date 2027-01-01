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
/* Minutes conseillées sur place avant le départ : proposées, toujours modifiables. */
export const AVANCE = { avion: 180, train: 30, bus: 15 };
export const ETATS = { reserver: 'À réserver', reserve: 'Réservé', paye: 'Payé' };
export const TEINTES = ['nuit', 'emeraude', 'terre', 'prune', 'ardoise'];
export const PAYS = [['Europe/Paris', 'France'], ['Asia/Riyadh', 'Arabie saoudite'], ['Africa/Algiers', 'Algérie'], ['Africa/Casablanca', 'Maroc'], ['Africa/Tunis', 'Tunisie'], ['Europe/Istanbul', 'Turquie'], ['Africa/Cairo', 'Égypte'], ['Asia/Dubai', 'Émirats arabes unis'], ['Asia/Qatar', 'Qatar'], ['Asia/Amman', 'Jordanie'], ['Europe/Zurich', 'Suisse'], ['Europe/Brussels', 'Belgique'], ['Europe/Madrid', 'Espagne'], ['Europe/Rome', 'Italie'], ['Europe/Berlin', 'Allemagne'], ['Europe/London', 'Royaume-Uni'], ['Europe/Lisbon', 'Portugal'], ['Africa/Dakar', 'Sénégal']];
/* Ce qu'un lien « sans numéros » n'emporte jamais. */
export const PRIVES = ['ref', 'tel', 'contact', 'acces', 'place', 'note', 'prix'];
/* Pour un véhicule personnel, `num` peut porter la plaque. */
const prives = (e) => (e.type === 'voiture' ? [...PRIVES, 'num'] : PRIVES);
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
/* Instant réel → jour et heure affichés sur place. */
export function surPlace(ms, zone) { const s = new Date(ms + decalage(ms, zone)).toISOString(); return { jour: s.slice(0, 10), heure: s.slice(11, 16) }; }
/* Quand être sur place, et quand partir si le temps de route est connu. */
export function depart(e) {
  if (!(e.type in AVANCE) || !e.jd || !e.hd) return null;
  const av = Number.isInteger(e.av) ? e.av : AVANCE[e.type], la = instant(e.jd, e.hd, e.zd) - av * 60000;
  return { av, la, partir: Number.isInteger(e.rt) && e.rt > 0 ? la - e.rt * 60000 : null };
}
export const duree = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`);
const partirPour = (e) => (e.de ? 'Partir pour ' + e.de : 'Partir prendre : ' + TYPES[e.type].nom.toLowerCase());
const etreLa = (e) => 'Être sur place\u00a0: ' + (e.de || TYPES[e.type].nom);
const vaA = (e) => (e.de || '?') + ' → ' + (e.a || '?');
export function titre(e) {
  const T = TYPES[e.type];
  if (T.sens) return e.de || e.a ? vaA(e) : e.num || T.nom;
  return (e.type === 'miqat' ? 'Miqat : ' : '') + (e.nom || T.nom);
}
/* Pays (fuseau) où se trouve le voyageur à cette date. Sans heure : fin de journée. Avant la première étape : son pays de départ. */
export function zoneLe(v, jour, heure) {
  const P = v.etapes.flatMap((e) => (TYPES[e.type].sens ? [{ t: instant(e.jd, e.hd, e.zd), z: e.zd }, { t: e.jf ? instant(e.jf, e.hf, e.zf) : instant(e.jd, e.hd, e.zd), z: e.zf }] : [{ t: instant(e.jd, e.hd, e.zd), z: e.zd }])).sort((a, b) => a.t - b.t);
  if (!P.length) return 'Europe/Paris'; if (!jour) return P.at(-1).z;
  let z = P[0].z; for (const p of P) if (p.t <= instant(jour, heure, p.z)) z = p.z; return z;
}
export const nomPays = (z) => PAYS.find((p) => p[0] === z)?.[1] || String(z).split('/').at(-1).replace(/_/g, ' ');
/* Quitter un logement sans heure : à midi, ou au premier départ du jour s'il est plus tôt. */
function sortie(v, e) {
  if (e.hf) return instant(e.jf, e.hf, e.zf); const L = [instant(e.jf, '12:00', e.zf)];
  for (const x of v.etapes) if (TYPES[x.type].sens && x.hd) { const p = depart(x), t = [p?.partir, p?.la, instant(x.jd, x.hd, x.zd)].find((y) => y && surPlace(y, x.zd).jour === e.jf); if (t) L.push(t); }
  return Math.min(...L);
}
/* Un billet a servi : arrivée passée, ou jour passé sans heure d'arrivée. Un logement sans date de sortie reste utile. */
export const servi = (e, now) => (e.jf ? instant(e.jf, e.hf, e.zf) : TYPES[e.type].nuit ? Infinity : instant(e.jd, '', e.zd)) <= now;
/* Tous les moments du voyage, dans l'ordre réel : départs, arrivées, entrées et sorties de logement. */
const RANG = { fin: 0, partir: 1, place: 2, debut: 3 };
export function moments(v) {
  const M = [];
  for (const e of v.etapes) {
    const T = TYPES[e.type], base = { e, id: e.id }, p = depart(e);
    if (p?.partir) M.push({ ...base, quoi: 'partir', t: p.partir, ...surPlace(p.partir, e.zd), zone: e.zd, titre: partirPour(e), note: `Être sur place à ${surPlace(p.la, e.zd).heure}, soit ${duree(p.av)} avant. Route : ${duree(e.rt)}.` });
    if (p?.av) M.push({ ...base, quoi: 'place', t: p.la, ...surPlace(p.la, e.zd), zone: e.zd, titre: etreLa(e), note: `Départ à ${e.hd}.` });
    const d = instant(e.jd, e.hd, e.zd); let f = e.jf && (T.sens || T.nuit) ? (T.nuit ? sortie(v, e) : instant(e.jf, e.hf, e.zf)) : null;
    /* Une heure manque : l'autre sert de limite, jamais « arrivé » avant « parti ». */
    if (f !== null && e.hd && !e.hf) f = Math.max(f, d + 60000);
    M.push({ ...base, quoi: 'debut', t: f !== null && !e.hd ? Math.min(d, f - 60000) : d, jour: e.jd, heure: e.hd, zone: e.zd, titre: T.nuit ? 'Arrivée : ' + titre(e) : titre(e) });
    if (f !== null) M.push({ ...base, quoi: 'fin', t: f, jour: e.jf, heure: e.hf, zone: e.zf, titre: T.nuit ? 'Quitter : ' + titre(e) : 'Arrivée : ' + (e.a || T.nom) });
  }
  return M.sort((a, b) => a.t - b.t || RANG[a.quoi] - RANG[b.quoi]);
}
export function situer(v, now) {
  const M = moments(v), i = M.findIndex((m) => m.t > now);
  /* En route : un trajet commencé et pas fini, même si un miqat tombe pendant le vol. */
  const enRoute = M.some((m) => m.quoi === 'fin' && TYPES[m.e.type].sens && m.t > now && M.some((d) => d.id === m.id && d.quoi === 'debut' && d.t <= now));
  /* Logement sans date de sortie, et aucun trajet ni logement après : on y est encore. Au bout de 30 jours, on considère le voyage fini. */
  const der = M.filter((m) => m.quoi === 'debut' && (TYPES[m.e.type].nuit || TYPES[m.e.type].sens)).at(-1), sejour = i < 0 && der && TYPES[der.e.type].nuit && !der.e.jf && now - der.t < 30 * 864e5 ? der : null;
  return { M, suivant: i < 0 ? null : M[i], dernier: i < 0 ? M.at(-1) : M[i - 1], avant: i === 0, sejour, fini: M.length > 0 && i < 0 && !sejour, enRoute };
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
  if (e.type === 'avion' && e.zf === '') return "Choisissez le pays d'arrivée, pour la bonne heure.";
  if (Number.isInteger(e.rt) && e.rt > 0 && e.type in AVANCE && !e.hd) return "Il manque l'heure de départ, pour calculer quand partir.";
  if (e.hf && !e.jf) return T.nuit ? 'Il manque la date de départ.' : "Il manque la date d'arrivée.";
  if (e.jf && (e.hd && e.hf ? instant(e.jf, e.hf, e.zf) <= instant(e.jd, e.hd, e.zd) : e.jf < e.jd)) return T.nuit ? "Le départ est avant l'arrivée." : "L'arrivée est avant le départ. Vérifiez aussi les pays.";
  return '';
}

/* Tout ce qui vient de l'extérieur (lien, fichier) passe ici : rien d'inconnu n'est gardé. */
const tx = (x, n = 300) => (typeof x === 'string' ? x : '').slice(0, n), idOk = (x) => (typeof x === 'string' && /^[\w-]{4,40}$/.test(x) ? x : nouvelId());
const mn = (x) => (Number.isInteger(x) && x >= 0 && x <= 1440 ? x : undefined);
const jr = (x) => { if (!/^\d{4}-\d\d-\d\d$/.test(x || '')) return ''; const d = new Date(x + 'T00:00Z'); return !isNaN(d) && d.toISOString().startsWith(x) ? x : ''; };
const hr = (x) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(x || '') ? x : '');
const pos = (x) => (/^-?\d{1,2}\.\d{1,7},-?\d{1,3}\.\d{1,7}$/.test(x || '') ? x : '');
/* Contenu des codes-barres, même format que l'appli Rihla. `nom` : à qui est ce billet. */
export const FORMES = ['qr', 'aztec', 'pdf417', 'code128'];
const cds = (L) => (Array.isArray(L) ? L : []).filter((c) => c && FORMES.includes(c.forme) && typeof c.valeur === 'string' && c.valeur && c.valeur.length <= 4000).slice(0, 20).map((c) => ({ forme: c.forme, valeur: c.valeur, ...(tx(c.nom, 120) ? { nom: tx(c.nom, 120) } : {}) }));
export const aBillet = (e) => e.pj.length > 0 || !!e.codes?.length;
/* Type ajouté par une version plus récente : l'étape est gardée en « Autre », avec un mot, au lieu de disparaître. */
const connu = (e) => (e && typeof e.type === 'string' && !Object.hasOwn(TYPES, e.type) && /^[a-z]{2,20}$/.test(e.type) ? { ...e, type: 'autre', nom: tx(e.nom) || [e.de, e.a].map((x) => tx(x, 140)).filter(Boolean).join(' → ') || e.type, note: `Étape « ${e.type} » : mettez l'appli à jour, puis demandez le voyage à nouveau.\n${tx(e.note, 1800)}`.trim() } : e);
/* Jours entre le départ et l'arrivée d'un trajet. */
export const jours = (e) => (e.jf ? Math.round((Date.parse(e.jf) - Date.parse(e.jd)) / 864e5) : 0);
export function nettoyer(v) {
  if (!v || typeof v !== 'object' || !Array.isArray(v.etapes)) throw Error("Ce n'est pas un voyage de l'appli.");
  return { id: idOk(v.id), nom: tx(v.nom, 80) || 'Voyage', genre: v.genre === 'omra' ? 'omra' : 'voyage', teinte: TEINTES.includes(v.teinte) ? v.teinte : 'nuit', maj: Number(v.maj) || Date.now(), masque: !!v.masque,
    ...(Array.isArray(v.recus) ? { recus: v.recus.filter((x) => typeof x === 'string' && /^[\w-]{4,40}$/.test(x)).slice(0, 1000) } : {}), ...(Number(v.majRecue) > 0 ? { majRecue: Number(v.majRecue) } : {}),
    etapes: v.etapes.slice(0, 300).map(connu).filter((e) => e && TYPES[e.type] && Object.hasOwn(TYPES, e.type) && jr(e.jd)).map((e) => {
      const o = { id: idOk(e.id), type: e.type, jd: jr(e.jd), hd: hr(e.hd), zd: zoneOk(e.zd) ? e.zd : 'Europe/Paris', jf: jr(e.jf), hf: hr(e.hf), zf: zoneOk(e.zf) ? e.zf : zoneOk(e.zd) ? e.zd : 'Europe/Paris', etat: Object.hasOwn(ETATS, e.etat) ? e.etat : '', gps: pos(e.gps) };
      if (pos(e.gpsf)) o.gpsf = e.gpsf; const k = cds(e.codes); if (k.length) o.codes = k;
      for (const c of TEXTES) if (e[c]) o[c] = tx(e[c], c === 'note' || c === 'acces' ? 2000 : 300);
      for (const c of ['av', 'rt']) if (mn(e[c]) !== undefined) o[c] = e[c];
      o.pj = (Array.isArray(e.pj) ? e.pj : []).filter((x) => typeof x === 'string' && /^[\w-]{4,40}$/.test(x)).slice(0, 20); return o; }),
    liste: (Array.isArray(v.liste) ? v.liste : []).slice(0, 200).filter((x) => x && x.t).map((x) => ({ id: idOk(x.id), t: tx(x.t, 200), fait: !!x.fait, ...(x.s === 'avant' || x.s === 'soi' ? { s: x.s } : {}) })) };
}
/* Voyage abîmé : garde tout ce qui est lisible. `perdues` = étapes illisibles, retirées. */
export const billets = (v) => (Array.isArray(v?.etapes) ? v.etapes : []).flatMap((e) => (Array.isArray(e?.pj) ? e.pj : [])).filter((x) => typeof x === 'string');
export function reparer(v) {
  const L = Array.isArray(v?.etapes) ? v.etapes : [], n = nettoyer({ ...v, etapes: L }); return { v: n, perdues: L.length - n.etapes.length };
}
/* Copie à envoyer : jamais les cases cochées ; sans les numéros si « complet » est faux. */
export function pourEnvoi(v, { numeros, billets }) {
  const c = structuredClone(v); c.masque = !numeros; delete c.recus; delete c.majRecue; c.liste.forEach((x) => { x.fait = false; });
  for (const e of c.etapes) { if (!billets) e.pj = []; if (!billets || !numeros) delete e.codes; if (!numeros) for (const p of prives(e)) delete e[p]; }
  return c;
}
/* Ce qui vient d'un envoi : sert à distinguer « retiré par l'expéditeur » de « ajouté par moi ». Ne part jamais dans un envoi. */
export function marquerRecu(r) { r.recus = [...r.etapes, ...r.liste].map((x) => x.id); r.majRecue = r.maj; r.masque = false; return r; }
/* maj change aussi quand j'accepte un envoi : on compare donc à la date du dernier envoi accepté, s'il y en a un. */
export const plusAncien = (mien, recu, sauvegarde) => recu.maj < ((!sauvegarde && mien.majRecue) || mien.maj);
/* Étapes que l'expéditeur a retirées depuis son dernier envoi. Celles qui portent mes billets restent. */
export function retirees(mien, recu, sauvegarde) {
  if (sauvegarde || plusAncien(mien, recu)) return [];
  const la = new Set(recu.etapes.map((e) => e.id)), venus = new Set(mien.recus || []);
  return mien.etapes.filter((e) => !la.has(e.id) && venus.has(e.id) && !aBillet(e));
}
/* Voyage reçu une 2e fois : on garde ses étapes ajoutées, ses billets, ses cases cochées, et ses numéros là où l'envoi n'en a pas. */
export function fusionner(mien, recu, sauvegarde = false) {
  const r = structuredClone(recu), vieux = new Map(mien.etapes.map((e) => [e.id, e])), f = new Map(mien.liste.map((x) => [x.id, x]));
  const ancien = plusAncien(mien, recu, sauvegarde), otees = new Set(retirees(mien, recu, sauvegarde).map((e) => e.id)), venus = new Set(ancien || sauvegarde ? [] : mien.recus || []);
  for (const e of r.etapes) { const m = vieux.get(e.id); if (!m) continue; e.pj = [...new Set([...m.pj, ...e.pj])];
    /* le code le plus récent est présenté en premier ; la position d'arrivée reste si le lieu n'a pas changé */
    const [x, y] = ancien ? [m.codes || [], e.codes || []] : [e.codes || [], m.codes || []], k = [...x, ...y.filter((c) => !x.some((d) => d.forme === c.forme && d.valeur === c.valeur))]; if (k.length) e.codes = k;
    if (!e.gpsf && m.gpsf && e.a === m.a) e.gpsf = m.gpsf; for (const p of prives(e)) if (!e[p] && m[p]) e[p] = m[p]; }
  r.liste.forEach((x) => { const m = f.get(x.id); if (m?.fait) x.fait = true; if (m?.s && !x.s) x.s = m.s; }); /* envoi d'une appli sans sections : garder les miennes */
  if (sauvegarde) { r.recus = mien.recus; r.majRecue = mien.majRecue; r.masque = false; }
  else { marquerRecu(r); if (ancien) { r.recus = [...new Set([...(mien.recus || []), ...r.recus])]; r.majRecue = Math.max(r.maj, mien.majRecue || 0); } }
  const E = new Set(r.etapes.map((e) => e.id)), T = new Set(r.liste.map((x) => x.id));
  r.etapes.push(...structuredClone(mien.etapes.filter((e) => !E.has(e.id) && !otees.has(e.id)))); r.liste.push(...structuredClone(mien.liste.filter((x) => !T.has(x.id) && !venus.has(x.id))));
  return r;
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
  const n = nettoyer(v); n.etapes.forEach((e) => { e.pj = []; }); delete n.recus; delete n.majRecue; return n;
}

/* ---------- Alertes de calendrier ---------- */
/* Départs à venir : l'heure de partir si la route est connue, sinon l'heure d'être sur place. */
export function alertes(v, now) {
  const L = [];
  for (const e of v.etapes) {
    if (!TYPES[e.type].sens || !e.jd || !e.hd) continue;
    const p = depart(e), debut = instant(e.jd, e.hd, e.zd), t = p ? p.partir ?? p.la : debut; if (t <= now) continue;
    const lieu = e.de || '', quoi = `${TYPES[e.type].nom} ${titre(e)} à ${e.hd} (heure locale, ${nomPays(e.zd)})`;
    L.push({ id: e.id, e, t, fin: Math.max(debut, t + 15 * 60000), ...surPlace(t, e.zd), zone: e.zd, lieu, sansRoute: !!p && !p.partir, titre: !p ? `Départ : ${titre(e)}` : p.partir ? partirPour(e) : etreLa(e), texte: quoi + (p ? `. Être sur place à ${surPlace(p.la, e.zd).heure}.` : '.') });
  }
  return L.sort((a, b) => a.t - b.t);
}
export const tUtc = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '');
/* Lignes de 75 octets au plus, sans couper un caractère. */
function plier(l) { const o = []; let c = '', n = 0; for (const x of l) { const k = new TextEncoder().encode(x).length; if (n + k > 74) { o.push(c); c = ' '; n = 1; } c += x; n += k; } return [...o, c].join('\r\n'); }
const ech = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
/* Deux rendez-vous par départ : la veille à 20:00 (alerte à l'heure) et le départ (30 min avant, puis à l'heure). Aucun numéro de réservation dedans. */
export function calendrier(L, now) {
  const seq = Math.floor((now - Date.UTC(2026, 0, 1)) / 60000), ev = (id, t, fin, titre, texte, lieu, rappels) => ['BEGIN:VEVENT', `UID:${id}@mes-voyages`, `DTSTAMP:${tUtc(now)}`, `SEQUENCE:${seq}`, `DTSTART:${tUtc(t)}`, `DTEND:${tUtc(fin)}`, `SUMMARY:${ech(titre)}`, `DESCRIPTION:${ech(texte)}`, ...(lieu ? [`LOCATION:${ech(lieu)}`] : []), ...rappels.flatMap((r) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${ech(titre)}`, `TRIGGER:${r}`, 'END:VALARM']), 'END:VEVENT'];
  const l = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mes Voyages//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const a of L) {
    const j = new Date(Date.parse(a.jour + 'T00:00Z') - 864e5).toISOString().slice(0, 10), veille = instant(j, '20:00', a.zone);
    if (veille > now) l.push(...ev(a.id + '-veille', veille, veille + 15 * 60000, `Demain ${a.heure} : ${a.titre}`, a.texte + ' Réglez un vrai réveil.', '', ['PT0S']));
    l.push(...ev(a.id + '-depart', a.t, a.fin, a.titre, a.texte, a.lieu, ['-PT30M', 'PT0S']));
  }
  return [...l, 'END:VCALENDAR', ''].map(plier).join('\r\n');
}
export const lienGoogle = (a) => 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: a.titre, dates: `${tUtc(a.t)}/${tUtc(a.fin)}`, details: a.texte, location: a.lieu });
