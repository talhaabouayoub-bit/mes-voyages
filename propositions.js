/* Exemples en gris et propositions pendant la frappe. Tout est dans l'appli : rien n'est envoyé. Testé par ../essais.mjs */
import { LIEUX } from './lieux.js';
export const EXEMPLES = {
  avion: { num: 'Saudia SV 123', de: 'Genève, ou GVA', a: 'Djeddah, ou JED', ref: 'ABC123, sur votre billet', place: '24A', quai: 'Terminal 1, porte B12', bagage: '1 en soute 23 kg, 1 cabine' },
  bus: { num: 'FlixBus 1234', de: 'Chambéry, gare routière', a: "Genève, gare routière", ref: '12345678', place: '12', quai: 'Quai 3', bagage: '1 valise en soute' },
  train: { num: 'TGV INOUI 6912', de: 'Paris Gare de Lyon', a: 'Lyon Part-Dieu', ref: 'ABC123', place: 'Voiture 7, place 42', quai: 'Quai 5, affiché 20 min avant', bagage: '2 valises' },
  taxi: { de: "Hôtel, à l'accueil", a: 'Aéroport de Djeddah', contact: 'Nom du chauffeur', tel: '+966 50 123 4567', prix: '150 riyals', ref: '12345' },
  voiture: { de: 'Maison', a: "Parking de l'aéroport", num: 'Voiture de Karim', quai: 'Parking P3, réservé' },
  hotel: { nom: 'Hôtel Al-Safwah', adresse: 'Rue et ville', ref: '1234567890', tel: '+966 12 345 6789', prix: '450 € pour 3 nuits', acces: 'Étage 5, chambre 512, code Wi-Fi' },
  airbnb: { nom: 'Appartement centre-ville', adresse: '5 rue des Fleurs, Médine', ref: 'HMABC12345', contact: "Prénom de l'hôte", tel: '+966 50 123 4567', prix: '300 € pour 4 nuits', acces: 'Boîte à clés, code, Wi-Fi' },
  miqat: { adresse: "en avion, avant l'arrivée à Djeddah" },
  visite: { nom: 'Masjid Qouba', adresse: 'Rue et ville', tel: '+966 12 345 6789' },
  autre: { nom: 'Rendez-vous avec le groupe', adresse: "Hall de l'hôtel", tel: '+33 6 12 34 56 78', ref: '12345' },
};
export const EXEMPLE_NOTE = 'Ce que vous ne voulez pas oublier';
const P = 'Europe/Paris', G = 'Europe/Zurich', R = 'Asia/Riyadh', M = 'Africa/Casablanca';
/* gare | autres mots pour la trouver */
const GARES = [
  [R, 'Arabie saoudite', "La Mecque, gare Haramain|Makkah Mecca|Médine, gare Haramain|Madinah Medina|Djeddah, gare Haramain Al-Sulaymaniyah|Jeddah|Djeddah, gare Haramain de l'aéroport|Jeddah KAIA JED|Cité du roi Abdallah, gare Haramain|KAEC Rabigh"],
  [P, 'France', "Paris Gare de Lyon||Paris Gare du Nord||Paris Montparnasse||Paris Gare de l'Est||Paris Saint-Lazare||Paris Austerlitz||Paris Bercy||Aéroport Charles de Gaulle 2 TGV|Paris Roissy CDG|Marne-la-Vallée Chessy|Disneyland|Massy TGV||Lyon Part-Dieu||Lyon Perrache||Lyon Saint-Exupéry TGV|aéroport LYS|Marseille Saint-Charles||Aix-en-Provence TGV||Avignon TGV||Valence TGV||Valence Ville||Nice Ville||Cannes||Antibes||Toulon||Montpellier Saint-Roch||Montpellier Sud de France||Nîmes Centre||Nîmes Pont-du-Gard||Perpignan||Toulouse Matabiau||Bordeaux Saint-Jean||Nantes||Rennes||Brest||Quimper||Lille Flandres||Lille Europe||Strasbourg||Mulhouse||Colmar||Metz||Nancy||Lorraine TGV||Reims||Champagne-Ardenne TGV||Dijon||Besançon Franche-Comté TGV||Besançon Viotte||Belfort-Montbéliard TGV||Le Mans||Tours||Saint-Pierre-des-Corps||Angers Saint-Laud||Poitiers||La Rochelle||Limoges Bénédictins||Clermont-Ferrand||Saint-Étienne Châteaucreux||Grenoble||Chambéry||Aix-les-Bains Le Revard||Annecy||Annemasse||Albertville||Moûtiers - Salins - Brides-les-Bains||Aime - La Plagne||Bourg-Saint-Maurice|Les Arcs|Saint-Jean-de-Maurienne||Modane||Bellegarde||Bourg-en-Bresse||Thonon-les-Bains||Évian-les-Bains||Cluses||Saint-Gervais-les-Bains||Rouen Rive-Droite||Le Havre||Caen||Amiens||Orléans|"],
  [G, 'Suisse', 'Genève Cornavin|gare centrale|Genève Aéroport|GVA|Lausanne||Zurich HB|gare centrale|Zurich Aéroport|ZRH|Berne||Bâle CFF|Basel SBB|Fribourg||Neuchâtel||Montreux||Sion|'],
  [M, 'Maroc', 'Tanger Ville||Kénitra||Rabat Agdal||Rabat Ville||Casablanca Casa-Voyageurs||Casablanca Casa-Port||Marrakech||Fès|'],
  ['Europe/Brussels', 'Belgique', 'Bruxelles-Midi|Brussels Zuid|Anvers-Central|Antwerpen|Liège-Guillemins|'], ['Europe/London', 'Royaume-Uni', 'Londres St Pancras|London'], ['Europe/Rome', 'Italie', 'Milan Centrale|Milano|Turin Porta Susa|Torino|Rome Termini|Roma'],
  ['Europe/Madrid', 'Espagne', 'Barcelone Sants|Barcelona|Madrid Atocha|'], ['Europe/Berlin', 'Allemagne', 'Francfort Hbf|Frankfurt|Cologne Hbf|Köln|Berlin Hbf|'], ['Europe/Amsterdam', 'Pays-Bas', 'Amsterdam Centraal|'], ['Europe/Luxembourg', 'Luxembourg', 'Luxembourg|'],
];
const AIR = 'Saudia SV|flynas XY|flyadeal F3|Riyadh Air RX|Air France AF|Transavia France TO|Air Algérie AH|Tunisair TU|Nouvelair BJ|Royal Air Maroc AT|Air Arabia Maroc 3O|Air Arabia G9|Egyptair MS|Turkish Airlines TK|Pegasus PC|SunExpress XQ|Emirates EK|flydubai FZ|Etihad EY|Qatar Airways QR|Royal Jordanian RJ|Kuwait Airways KU|Gulf Air GF|Oman Air WY|Middle East Airlines ME|SWISS LX|easyJet U2|easyJet Switzerland DS|Ryanair FR|Vueling VY|Volotea V7|Wizz Air W6|Lufthansa LH|Eurowings EW|Austrian Airlines OS|British Airways BA|KLM KL|Brussels Airlines SN|Iberia IB|TAP Air Portugal TP|ITA Airways AZ|Aegean A3|LOT LO|Norwegian DY|SAS SK|Finnair AY|Air Senegal HC|Ethiopian Airlines ET|Corsair SS|Air Caraïbes TX|French bee BF|Air Austral UU|Delta DL|United UA|American Airlines AA|Air Canada AC|Air Transat TS|Singapore Airlines SQ|Pakistan International Airlines PK|Air India AI';
const RAIL = 'TGV INOUI|OUIGO|TER|Intercités|Haramain High Speed Railway|Eurostar|TGV Lyria|CFF|Trenitalia Frecciarossa|Renfe AVE|DB ICE|Al Boraq', ROUTE = 'FlixBus|BlaBlaCar Bus|SAPTCO|Car Région';

/* Sans accents, sans majuscules, sans ponctuation. */
export const plat = (s) => String(s ?? '').normalize('NFD').replace(/\p{M}/gu, '').replace(/[œŒ]/g, 'oe').replace(/ı/g, 'i').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const cle = (code, debut, mots) => ({ code: plat(code), debut: debut.map(plat).filter(Boolean), mots: ' ' + plat(mots.join(' ')) });
let pays = null; const nomDuPays = (c) => { try { pays ||= new Intl.DisplayNames(['fr'], { type: 'region' }); return pays.of(c); } catch { return c; } };

/* Une fiche : v = texte mis dans la case, t = titre, s = précision, z = fuseau, r = rang (petit = d'abord). */
const gares = GARES.flatMap(([z, p, l]) => { const L = l.split('|'), O = []; for (let i = 0; i < L.length; i += 2) O.push({ v: L[i], t: L[i], s: 'Gare, ' + p, z, p, r: 1, k: cle('', [L[i]], [L[i], L[i + 1] || '', 'gare', p]) }); return O; });
const lieux = LIEUX.filter((l) => l.v !== 'miqat').map((l) => ({ v: l.nom, t: l.nom, s: l.v === 'mekkah' ? 'La Mecque' : 'Médine', z: 'Asia/Riyadh', p: 'Arabie saoudite', r: 0, k: cle('', [l.nom], [l.nom, l.v === 'mekkah' ? 'La Mecque Makkah' : 'Médine Madinah']) }));
const air = AIR.split('|').map((x, i) => { const c = x.slice(-2), n = x.slice(0, -3); return { v: x + ' ', t: n, s: `Code ${c}, puis le numéro du vol`, r: i / 100, k: cle(c, [n], [n]) }; });
const simple = (l, s) => l.split('|').map((x, i) => ({ v: x + ' ', t: x, s, r: i / 100, k: cle('', [x], [x]) }));
const rail = simple(RAIL, 'Train, puis le numéro'), route = simple(ROUTE, 'Bus, puis la ligne');
let aeroports = null;
/* Chargé à la première étape ouverte : 3 858 aéroports. Sans lui, la saisie libre marche quand même. */
export async function charger() {
  if (aeroports) return; const { LISTE, ZONES } = await import('./aeroports.js'), L = LISTE.split('\n').map((l) => l.split('|')), n = new Map(); for (const [, v] of L) n.set(v, (n.get(v) || 0) + 1);
  const proches = { SA: 0, FR: 1, CH: 1, DZ: 1, MA: 1, TN: 1 };
  aeroports = L.map(([code, ville, autre, nom, p, z, taille]) => {
    /* Plusieurs aéroports dans la même ville : le nom les distingue. */
    const court = n.get(ville) > 1 && nom ? nom.replace(new RegExp('^(' + [ville, { Londres: 'London', Milan: 'Milano' }[ville]].filter(Boolean).map((y) => y.replace(/[^\p{L}\p{N}]/gu, '.')).join('|') + ')[\\s–-]+', 'iu'), '') : '', v = `${ville}${court ? ' ' + court : ''} (${code})`;
    return { v, t: v, s: [court ? '' : nom, nomDuPays(p)].filter(Boolean).join(', '), z: ZONES[+z], p: nomDuPays(p), r: +taille * 3 + (proches[p] ?? 2), avion: 1, k: cle(code, [ville, autre], [ville, autre, nom, nomDuPays(p), 'aeroport', code]) };
  });
}
/* Ce qui peut être proposé dans une case. */
export function sources(type, champ) {
  const T = aeroports || [];
  if (champ === 'num') return { avion: air, train: rail, bus: route }[type] || null;
  if (champ === 'nom') return type === 'visite' ? lieux : null;
  if (champ !== 'de' && champ !== 'a') return null;
  return { avion: T, train: gares, bus: [...gares, ...T], taxi: [...lieux, ...gares, ...T], voiture: [...gares, ...T] }[type] || null;
}
/* Rang : grande ville proche dont le nom commence ainsi (« riy » = Riyad, pas le code RIY au Yémen), code exact, début du nom, début d'un mot. Tous les mots tapés doivent être trouvés. */
export function chercher(L, texte, max = 5) {
  const q = plat(texte); if (q.length < 2 || !L) return []; const mots = q.split(' '), O = [];
  for (const x of L) { const k = x.k, rang = k.debut[0]?.startsWith(q) && x.r <= 1 ? 0 : k.code === q ? 0.5 : k.debut[0]?.startsWith(q) ? 1 : k.debut.slice(1).some((d) => d.startsWith(q)) ? 2 : mots.every((m) => k.mots.includes(' ' + m) || k.code === m) ? 3 : -1; if (rang >= 0) O.push([rang, x]); }
  /* Un nom qui commence ainsi suffit : pas de hasard du genre « General Álvarez » à Acapulco pour « gen ». */
  const net = O.some((x) => x[0] < 3) ? O.filter((x) => x[0] < 3) : O;
  return net.sort((a, b) => a[0] - b[0] || a[1].r - b[1].r || a[1].t.localeCompare(b[1].t, 'fr')).slice(0, max).map((x) => x[1]);
}
/* Dans un taxi, un bus ou une voiture, on dit que c'est l'aéroport : la ville seule tromperait Waze. */
export const texte = (x, type) => (x.avion && type !== 'avion' ? 'Aéroport ' + x.v : x.v);
