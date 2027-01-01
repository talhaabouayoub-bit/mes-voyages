import * as C from './coeur.js'; import * as S from './stock.js'; import { LIEUX, VILLES, MOTS, LISTES, SECTIONS, section } from './lieux.js'; import * as P from './propositions.js'; import { DOUAA } from './douaa.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $('#app'), barre = $('#barre'), F = $('#feuille');
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const T = {
  lecture: '<path d="M8 5v14l11-7z"/>', pause: '<path d="M9 5v14M15 5v14"/>',
  avion: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>', bus: '<rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M8 17v3M16 17v3"/>', train: '<rect x="6" y="3" width="12" height="14" rx="4"/><path d="M6 10h12M9 14h.01M15 14h.01M8 21l2-4M16 21l-2-4"/>',
  taxi: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v2M17 16v2M10 7V4h4v3"/>', voiture: '<path d="M3 16v-4l3-5h10l4 5 1 1v3zM3 12h17"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>', hotel: '<path d="M3 19V6M3 15h18v4M21 15v-2a4 4 0 0 0-4-4h-6v6"/><circle cx="7" cy="11" r="1.8"/>',
  airbnb: '<path d="m3 11 9-7 9 7M5.5 9.5V20h13V9.5M10 20v-6h4v6"/>', miqat: '<path d="M4 21V11a8 8 0 0 1 16 0v10M2.5 21h19M9 21v-7a3 3 0 0 1 6 0v7"/>', visite: '<path d="M12 21s7-6 7-11.5a7 7 0 0 0-14 0C5 15 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/>', autre: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  tel: '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z"/>', billet: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM14 6v12"/>', route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a4 4 0 0 0 0-8H9a3 3 0 0 1 0-6h7"/>',
  boussole: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>', liste: '<path d="m4 6 1.5 1.5L8 5M4 13l1.5 1.5L8 12M4 20l1.5 1.5L8 19M12 6h8M12 13h8M12 20h8"/>', cloche: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4"/>', fermer: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', retour: '<path d="m15 5-7 7 7 7"/>', envoi: '<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>', points: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>', crayon: '<path d="m4 20 1-4L16 5l3 3L8 19z"/>', corbeille: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>', photo: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="m8 7 1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>', pdf: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6"/>', fleche: '<path d="M4 12h16M14 6l6 6-6 6"/>', recevoir: '<path d="M12 3v12M8 11l4 4 4-4M5 14v6h14v-6"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>' };
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${T[n]}</svg>`;
const ETOILE = '<path d="M50 6 63 19H81V37L94 50 81 63V81H63L50 94 37 81H19V63L6 50 19 37V19H37ZM50 22 58 31H69V42L78 50 69 58V69H58L50 78 42 69H31V58L22 50 31 42V31H42Z"/><circle cx="50" cy="50" r="13"/>', ARCS = '<circle cx="50" cy="50" r="14"/><circle cx="50" cy="50" r="27"/><circle cx="50" cy="50" r="40"/><path d="M4 74Q50 14 96 58"/>';
const deco = (v) => `<svg class="deco" viewBox="0 0 100 100" aria-hidden="true">${v.genre === 'omra' ? ETOILE : ARCS}</svg>`;
let V = [], abimes = [], v = null, onglet = 'now', ville = 'mekkah', sale = false, modif = false; /* modif : crayons et corbeilles de « À préparer » */
const installee = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone === true, iphone = /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const jourTxt = (j, o = { weekday: 'long', day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat('fr', { timeZone: 'UTC', ...o }).format(new Date(j + 'T00:00Z')), maj1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const plage = (x) => { const d = C.dates(x), o = { day: 'numeric', month: 'long', year: 'numeric' }; return !d ? 'Dates à remplir' : d[0] === d[1] ? jourTxt(d[0], o) : `${jourTxt(d[0], { day: 'numeric', month: d[0].slice(0, 7) === d[1].slice(0, 7) ? undefined : 'long', year: d[0].slice(0, 4) === d[1].slice(0, 4) ? undefined : 'numeric' })} → ${jourTxt(d[1], o)}`; };

function bulle(t, action) {
  const b = $('#bulle'); (F.open ? F : document.body).append(b); b.innerHTML = `<span>${h(t)}</span>${action ? `<button>${h(action.t)}</button>` : ''}`; b.className = 'vu';
  if (action) $('button', b).onclick = () => { b.className = ''; action.f(); };
  clearTimeout(bulle.m); bulle.m = setTimeout(() => { b.className = ''; }, action ? 7000 : 2600);
}
const rate = (e) => { console.error(e); bulle(e?.name === 'QuotaExceededError' ? "Plus de place dans le téléphone pour l'appli." : e?.message || "Une erreur s'est produite."); };
/* Plusieurs fenêtres : chaque changement part de la version en base, puis les autres fenêtres relisent. */
const canal = typeof BroadcastChannel === 'function' ? new BroadcastChannel('mes-voyages') : null;
function ranger(x) { const i = V.findIndex((y) => y.id === x.id); if (i < 0) V.push(x); else V[i] = x; if (v?.id === x.id) v = x; canal?.postMessage(1); navigator.storage?.persist?.().catch(() => {}); return x; }
async function garder(x) { x.maj = Date.now(); await S.garder(x); return ranger(x); }
/* `date` faux : le programme n'a pas changé (case cochée), la date qui sert à comparer les envois ne bouge pas. */
const changer = async (id, f, date = true) => ranger(await S.changer(id, (y) => { const r = f(y) || y; if (date) r.maj = Date.now(); return r; }));
/* Billets à effacer : notés d'abord, effacés une fois le délai « Annuler » passé, ou au prochain démarrage. */
const CLE = 'mes-voyages-a-effacer', aEffacer = () => { try { const L = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(L) ? L : []; } catch { return []; } };
async function effacer() { const L = aEffacer(); if (!L.length) return; await S.oterFichiers(L); localStorage.setItem(CLE, JSON.stringify(aEffacer().filter((x) => !L.includes(x)))); }
function jeter(ids) { if (!ids.length) return; localStorage.setItem(CLE, JSON.stringify([...aEffacer(), ...ids])); setTimeout(() => effacer().catch(console.error), 9000); }
/* Un voyage qui ne s'affiche pas est mis de côté : les autres restent utilisables, et rien n'est effacé. */
function trier(L) {
  const g = [v, onglet], bon = (x) => { try { if (typeof x.id !== 'string' || !Array.isArray(x.liste) || x.etapes.some((e) => !Array.isArray(e.pj))) return false; v = x; plage(x); C.situer(x, Date.now()); C.alertes(x, 0); for (onglet of ['now', 'prog', 'billets', 'lieux', 'faire']) voyage(); return true; } catch (e) { console.warn('Voyage abîmé', e); return false; } };
  V = []; abimes = []; for (const x of L) (bon(x) ? V : abimes).push(x); [v, onglet] = g;
}
async function relire() { trier(await S.tous()); if (v) { const x = V.find((y) => y.id === v.id); if (x || !F.open) v = x || null; } if (!F.open && !$('input:focus')) rafraichir(); }
if (canal) canal.onmessage = () => relire().catch(rate);

/* ---------- Navigation : le bouton « retour » d'Android ferme la feuille, puis le voyage ---------- */
/* Le message « Annuler » vit dans la feuille quand elle est ouverte : le sortir avant de la vider. */
function remplir(html) { if (!html && attente) setTimeout(reprendre, 300); const b = $('#bulle'); document.body.append(b); F.innerHTML = html; if (html && b.className) F.append(b); }
let auRetour = null, attente = null, avaler = false; /* image ouverte depuis une saisie ; lien reçu pendant une saisie ; retour à ignorer */
function ouvrir(html, classe = '') { prop = null; sale = false; auRetour = null; F.className = classe; remplir(html); if (!F.open) { F.showModal(); history.pushState({ f: 1 }, ''); } F.scrollTop = 0; }
const fermer = () => { if (F.open) history.back(); };
function fini() { sale = false; fermer(); rendre(); }
F.addEventListener('cancel', (e) => { e.preventDefault(); fermer(); });
F.addEventListener('input', (ev) => { if (ev.target.getAttribute('role') === 'combobox') { oublierChoix(ev.target); proposer(ev.target); } if ($('form[data-saisie]', F)) sale = true; const z = $('.err', F); if (z) z.hidden = true; quandPartir(); });
addEventListener('popstate', () => {
  if (avaler) { avaler = false; return; }
  if (location.hash.startsWith('#v=')) return recevoirLien();
  if (auRetour) { const f = auRetour; auRetour = null; lacher(); return f(); }
  if (F.open) { if (sale && !confirm('Quitter sans enregistrer ?')) return history.pushState({ f: 1 }, ''); sale = false; F.close(); remplir(''); lacher(); return; }
  if (v) { v = null; rendre(); scrollTo(0, 0); }
});
function entrer(id, o = 'now') { v = V.find((x) => x.id === id); onglet = o; modif = false; history.pushState({ v: id }, ''); rendre(); scrollTo(0, 0); }

/* ---------- Écrans ---------- */
let affiche = '';
function rendre() { if (!v || onglet !== 'faire') taire(); barre.hidden = !v; app.innerHTML = affiche = v ? voyage() : accueil(); if (v) vignettes(app); }
/* Rafraîchissement automatique : ne touche à rien si rien n'a changé, sinon au seul compte à rebours, et garde la sélection (VoiceOver, clavier). */
function rafraichir() {
  const n = v ? voyage() : accueil(), R = /(<p class="cpt" id="cpt">)(.*?)<\/p>/; if (n === affiche) return;
  if ($('#cpt') && R.test(n) && n.replace(R, '') === affiche.replace(R, '')) { affiche = n; $('#cpt').innerHTML = n.match(R)[2]; return; }
  const q = 'button,a,input', i = $$(q, app).indexOf(document.activeElement); rendre(); if (i >= 0) $$(q, app)[i]?.focus({ preventScroll: true });
}
function voyage() {
  const O = [['now', 'boussole', 'Maintenant'], ['prog', 'route', 'Programme'], ['billets', 'billet', 'Billets'], ...(v.genre === 'omra' ? [['lieux', 'miqat', 'Lieux']] : []), ['faire', 'liste', 'À préparer']];
  barre.innerHTML = O.map(([k, i, t]) => `<button data-onglet="${k}"${k === onglet ? ' aria-current="page"' : ''}>${ic(i)}${t}</button>`).join('');
  return `<header class="haut"><button class="rond" data-do="retour" aria-label="Tous mes voyages">${ic('retour')}</button><div class="grow"><p>${h(v.nom)}</p><small>${h(plage(v))}</small></div><button class="rond" data-do="partage" aria-label="Partager ce voyage">${ic('envoi')}</button><button class="rond" data-do="reglages" aria-label="Modifier le voyage">${ic('points')}</button></header>`
    + { now: vueNow, prog: vueProg, billets: vueBillets, lieux: vueLieux, faire: vueFaire }[onglet]() + (onglet === 'prog' || onglet === 'now' && v.etapes.length ? `<button class="act plus" data-do="ajouter">${ic('plus')}Étape</button>` : '');
}
/* Rappel : un voyage rempli, pas terminé, changé depuis la dernière sauvegarde, elle-même vieille d'une semaine ou absente. */
const aSauver = (L) => { const d = +localStorage.getItem('mes-voyages-sauve') || 0; return Date.now() - d > 7 * 864e5 && L.some(({ x, s }) => x.etapes.length && !s.fini && x.maj > d); };
/* Android et ordinateur : le navigateur prête sa fenêtre d'installation. L'iPhone ne le fait pas. */
let invite = null; const invitation = (e) => { invite = e; if (affiche && !v && !F.open) rafraichir(); };
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); invitation(e); }); addEventListener('appinstalled', () => invitation(null));
function accueil() {
  const now = Date.now(), L = V.map((x) => ({ x, s: C.situer(x, now) })).sort((a, b) => a.s.fini - b.s.fini || (a.s.M[0]?.t || 9e15) - (b.s.M[0]?.t || 9e15));
  const quand = ({ s }) => { if (!s.M.length) return 'À remplir'; if (s.fini) return 'Terminé'; if (!s.avant) return 'En cours'; const r = C.reste(s.suivant.t - now); return `Dans ${r.n} ${r.u}`; };
  return `<header class="haut"><div class="grow"><h1>Mes Voyages</h1></div><button class="rond" data-do="outils" aria-label="Sauvegarde et aide">${ic('points')}</button></header>`
    + (L.length ? L.map((l) => `<button class="couv t-${l.x.teinte}" data-voyage="${h(l.x.id)}">${deco(l.x)}<span class="quand">${quand(l)}</span><h2>${h(l.x.nom)}</h2><p>${h(plage(l.x))}</p></button>`).join('') : abimes.length ? '' : `<div class="carte vide">${ic('avion')}<h2>Votre premier voyage</h2><p>Ajoutez vos trajets, vos logements et vos billets au fur et à mesure. Tout reste lisible sans réseau.</p></div>`)
    + abimes.map((x) => { const b = (k, t, c = '') => `<button class="act ${c}" data-abime="${k}" data-id="${h(x.id)}">${t}</button>`; return `<div class="carte abime"><h3>« ${h(nomDe(x))} » ne peut pas s'afficher</h3><p class="note">Ses données sont abîmées, mais toujours dans ce téléphone. Gardez d'abord une copie, puis réparez-le.</p><div class="acts">${b('copie', 'Garder une copie', 'fort')}${b('reparer', 'Réparer')}${b('supprimer', 'Supprimer', 'danger')}</div></div>`; }).join('')
    + (aSauver(L) ? `<div class="info">${ic('info')}<div><b>Pensez à sauvegarder</b><br>Vos voyages sont seulement dans ce téléphone, ${localStorage.getItem('mes-voyages-sauve') ? 'et ils ont changé depuis votre dernière sauvegarde' : 'sans aucune copie'}.<div class="acts"><button class="act fort" data-do="outils">Sauvegarder</button></div></div></div>` : '')
    + `<div class="pile"><button class="act fort plein" data-do="nouveau">${ic('plus')}Nouveau voyage</button><button class="act plein" data-do="recevoir">${ic('recevoir')}Ouvrir un voyage reçu</button></div>`
    + (installee() ? '' : `<div class="info">${ic('info')}<div>${iphone ? "<b>À installer avant de commencer</b><br>Touchez le bouton Partager, puis « Sur l'écran d'accueil ». Créez ensuite vos voyages depuis l'icône : sur iPhone, l'icône et le navigateur ne partagent pas leurs données. Si ce choix n'apparaît pas, ouvrez ce lien dans Safari."
      : `<b>Installer l'appli sur votre téléphone</b><br>${invite ? "Elle s'ouvrira depuis une icône, comme les autres." : "Ouvrez le menu du navigateur (⋮ ou ☰), puis touchez « Installer l'application » ou « Ajouter à l'écran d'accueil »."} Vous pouvez aussi l'utiliser ici, sans l'installer.${invite ? `<div class="acts"><button class="act fort" data-do="installer">${ic('recevoir')}Installer</button></div>` : ''}`}</div></div>`);
}
const puce = (e) => e.etat ? `<span class="puce ${e.etat}">${C.ETATS[e.etat]}</span>` : '';
/* En taxi ou en voiture, on va à l'arrivée ; pour les autres trajets, d'abord à la gare ou à l'aéroport de départ. */
const ouAller = (e, fin) => { const s = C.TYPES[e.type].sens, la = s && (fin || ['taxi', 'voiture'].includes(e.type)), g = la ? e.gpsf : fin ? '' : e.gps; if (g) return `ll=${encodeURIComponent(g)}`; let q = !s ? e.adresse || (e.type === 'miqat' ? '' : e.nom) : la ? e.a : e.de; if (q && e.type === 'avion' && !/a[ée]roport/i.test(q)) q = 'Aéroport ' + q; return q ? 'q=' + encodeURIComponent(q) : ''; };
function boutons(e, o = {}) {
  let s = ''; const g = o.fin && !C.TYPES[e.type].sens ? '' : ouAller(e, o.fin), t = (e.tel || '').replace(/[^\d+]/g, '');
  if (C.aBillet(e) && !o.billets) s += `<button class="act fort" data-billet="${h(e.id)}">${ic('billet')}Billet</button>`;
  if (g) s += `<a class="act" target="_blank" rel="noopener" href="https://waze.com/ul?${g}&amp;navigate=yes">${ic('route')}Y aller</a>`;
  if (t) s += `<a class="act" href="tel:${t}">${ic('tel')}Appeler</a>`;
  return s ? `<div class="acts">${s}</div>` : '';
}
const details = (e) => { const L = C.TYPES[e.type].champs; return ['num', 'quai', 'bagage', 'adresse', 'contact', 'prix', 'acces'].filter((k) => e[k] && L[k]).map((k) => (['num', 'adresse'].includes(k) ? '' : L[k].split(' :')[0] + ' : ') + e[k]).concat(e.note || []).join('\n'); };
const refs = (e) => { const L = C.TYPES[e.type].champs, R = ['ref', 'place'].filter((k) => e[k] && L[k]); return R.length ? `<div class="refs">${R.map((k) => `<button data-copie="${h(e[k])}"><small>${h(L[k])}</small><b>${h(e[k])}</b></button>`).join('')}</div>` : ''; };
const heure = (m) => m.heure || 'Dans la journée';

function vueNow() {
  const s = C.situer(v, Date.now()), m = s.suivant;
  if (!s.M.length) return vide('avion', 'Ajoutez votre première étape', "Un vol, un bus, un hôtel : commencez par ce que vous connaissez. L'appli range tout dans l'ordre.", 'ajouter', 'Ajouter une étape');
  const cl = `heros t-${v.teinte}`;
  if (s.sejour) { const e = s.sejour.e; return `<section class="${cl}">${deco(v)}<p class="sur">${h(v.nom)}</p><p class="cpt">Vous êtes sur place</p><div class="souche"><h1>${h(C.titre(e))}</h1>${details(e) ? `<p class="note">${h(details(e))}</p>` : ''}${refs(e)}${boutons(e)}</div></section><div class="info">${ic('info')}<div>Rien n'est prévu ensuite. Ajoutez votre retour, ou la date de départ de ce logement.</div></div>`; }
  if (!m) return `<section class="${cl}">${deco(v)}<p class="sur">${h(v.nom)}</p><h1>Voyage terminé</h1><p class="cpt">${v.genre === 'omra' ? "Qu'Allah accepte votre Omra ou votre Hajj." : 'Bon retour.'}</p></section>`;
  const r = C.reste(m.t - Date.now()), suite = s.M.slice(s.M.indexOf(m) + 1, s.M.indexOf(m) + 5), af = v.liste.filter((x) => !x.fait).length, fin = m.quoi === 'fin', pt = m.quoi === 'partir', pl = m.quoi === 'place', dt = pt || pl ? m.note : details(m.e);
  return `<section class="${cl}">${deco(v)}<p class="sur">${pt ? 'Il faut partir dans' : pl ? 'Être sur place dans' : s.avant || !s.enRoute && m.quoi === 'debut' && C.TYPES[m.e.type].sens ? 'Départ dans' : s.enRoute ? (fin && C.TYPES[m.e.type].sens ? 'En route, arrivée dans' : 'En route, prochaine étape dans') : 'Prochaine étape dans'}</p><p class="cpt" id="cpt"><b>${r.n}</b> ${r.u}</p>
    <div class="souche"><p class="hh">${h(heure(m))} <small>${h(maj1(jourTxt(m.jour)))}</small> ${fin ? '' : puce(m.e)}</p><h1>${h(m.titre)}</h1>${dt ? `<p class="note">${h(dt)}</p>` : ''}${pt ? '' : refs(m.e)}${boutons(m.e, { fin })}</div></section>
    ${af && s.avant ? `<div class="pile"><button class="act plein" data-onglet="faire">${ic('liste')}${af} chose${af > 1 ? 's' : ''} à préparer</button></div>` : ''}
    ${suite.length ? `<h2>Ensuite</h2><ol class="jour">${suite.map((x) => ligne(x, '')).join('')}</ol>` : ''}`;
}
const ligne = (m, cl, tout) => `<li class="${cl}"><span class="pic">${ic(['partir', 'place'].includes(m.quoi) ? 'cloche' : m.e.type)}</span><div class="corps"><button data-etape="${h(m.e.id)}"><p class="hh">${h(heure(m))}${tout ? '' : ` <small>${h(jourTxt(m.jour, { weekday: 'short', day: 'numeric', month: 'short' }))}</small>`} ${m.quoi === 'debut' ? puce(m.e) : ''}</p><h3>${h(m.titre)}</h3>${m.note ? `<p class="note">${h(m.note)}</p>` : ''}${tout && m.quoi === 'debut' ? `${C.depart(m.e)?.av ? `<p class="note">Être sur place à ${C.surPlace(C.depart(m.e).la, m.e.zd).heure}</p>` : ''}${m.e.jf && C.TYPES[m.e.type].sens ? `<p class="note">Arrivée ${h(m.e.hf || '')}${m.e.jf !== m.e.jd ? ' le ' + h(jourTxt(m.e.jf)) : ''}${m.e.zf !== m.e.zd ? ', heure locale' : ''}</p>` : ''}${details(m.e) ? `<p class="note">${h(details(m.e))}</p>` : ''}` : ''}<span class="lu"> Modifier</span></button>${tout && m.quoi === 'debut' ? refs(m.e) + boutons(m.e) : ''}</div></li>`;
function vueProg() {
  const s = C.situer(v, Date.now()), M = s.M.filter((m) => m.quoi !== 'place' && (m.quoi !== 'fin' || C.TYPES[m.e.type].nuit)), proch = M.find((m) => m.t > Date.now());
  if (!M.length) return vide('route', 'Le programme est vide', 'Ajoutez vos étapes dans le désordre si vous voulez : elles se rangent seules.', 'ajouter', 'Ajouter une étape');
  const J = []; for (const m of M) { if (J.at(-1)?.j !== m.jour) J.push({ j: m.jour, L: [] }); J.at(-1).L.push(m); }
  return (C.alertes(v, Date.now()).length ? `<button class="act plein" data-do="alertes">${ic('cloche')}Alertes de départ</button>` : '') + J.map((j) => `<section class="jour"><h2>${h(maj1(jourTxt(j.j)))}</h2><ol>${j.L.map((m) => ligne(m, m.t <= Date.now() ? 'passe' : m === proch ? 'proch' : '', true)).join('')}</ol></section>`).join('');
}
function vueBillets() {
  const B = C.moments(v).filter((m) => m.quoi === 'debut' && (m.e.ref || C.aBillet(m.e) || ['avion', 'bus', 'train'].includes(m.e.type)));
  if (!B.length) return vide('billet', 'Vos billets iront ici', 'Dans chaque étape : le numéro de réservation, une photo du QR code, ou le PDF du billet.', 'ajouter', 'Ajouter une étape');
  const now = Date.now(), P = B.filter((m) => C.servi(m.e, now)), A = B.filter((m) => !P.includes(m)), carte = (m) => { const e = m.e, s = C.TYPES[e.type].sens; return `<article class="billet t-${v.teinte}" id="b-${h(e.id)}"><div class="bh">${ic(e.type)}<div><b>${h(e.num || (s ? C.TYPES[e.type].nom : C.titre(e)))}</b><br>${h(maj1(jourTxt(e.jd)))}</div></div><div class="bb">${s ? `<div class="trajet"><div><b>${h(e.hd || '…')}</b>${h(e.de || '')}</div>${ic('fleche')}<div><b>${h(e.hf || '…')}</b>${h(e.a || '')}</div></div>` : ''}${refs(e)}${pjs(e)}${boutons(e, { billets: 1 })}<div class="acts"><button class="act" data-etape="${h(e.id)}">${ic(C.aBillet(e) ? 'crayon' : 'photo')}${C.aBillet(e) ? 'Modifier' : 'Ajouter le billet ou le QR code'}</button></div></div></article>`; };
  return (A.length ? `<h2>Billets et réservations</h2>` + A.map(carte).join('') : '') + (P.length ? `<h2>Déjà passés</h2>` + P.map(carte).join('') : '');
}
const pjs = (e, modif) => C.aBillet(e) ? `<div class="pjs">${(e.codes || []).map((c, i) => `<div class="pjb"><button type="button" class="pj" data-code="${h(e.id)} ${i}" aria-label="Afficher le code${c.nom ? ' de ' + h(c.nom) : ''}"></button>${modif ? `<button type="button" class="x" data-otecode="${i}" aria-label="Retirer ce code">${ic('fermer')}</button>` : ''}</div>`).join('')}${e.pj.map((id) => `<div class="pjb"><button type="button" class="pj" data-pj="${h(id)}" aria-label="Ouvrir le billet"></button>${modif ? `<button type="button" class="x" data-otepj="${h(id)}" aria-label="Retirer ce billet">${ic('fermer')}</button>` : ''}</div>`).join('')}</div>` : '';
function vueLieux() {
  const deja = new Set(v.etapes.map((e) => e.nom));
  return `<div class="seg">${Object.entries(VILLES).map(([k, t]) => `<button data-ville="${k}" aria-pressed="${k === ville}">${t}</button>`).join('')}</div><div class="info">${ic('info')}<div>${h(MOTS[ville])}</div></div><h2>${ville === 'miqat' ? 'Où entrer en ihram' : 'Lieux principaux'}</h2>`
    + LIEUX.filter((l) => l.v === ville).map((l) => `<article class="carte"><p class="arabe" lang="ar" dir="rtl">${h(l.ar)}</p><h3>${h(l.nom)}</h3><p class="note">${h(l.d)}</p><div class="acts"><button class="act fort" data-lieu="${l.id}">${ic('plus')}${deja.has(l.nom) ? 'Ajouter encore' : 'Au programme'}</button><a class="act" target="_blank" rel="noopener" href="https://waze.com/ul?ll=${encodeURIComponent(l.gps)}&amp;navigate=yes">${ic('route')}Y aller</a></div></article>`).join('');
}
/* Douaa du voyageur : le son vit hors de l'écran, cocher une case ne le coupe pas. */
let douaaOuverte = false, lu = null; const son = new Audio(); son.preload = 'none';
const motSon = (id) => lu === id && !son.paused ? `${ic('pause')}Pause` : `${ic('lecture')}${lu === id && son.currentTime > 0 && !son.ended ? 'Reprendre' : 'Écouter'}`;
const etatSon = () => { for (const b of $$('[data-son]', app)) { const t = motSon(b.dataset.son); if (b.innerHTML !== t) b.innerHTML = t; } };
const taire = () => { if (!son.paused) son.pause(); };
for (const e of ['play', 'pause', 'ended']) son.addEventListener(e, etatSon);
async function ecouter(id) {
  if (lu === id && !son.paused) return son.pause();
  if (lu !== id || son.error) { lu = id; son.src = DOUAA.find((d) => d.id === id).son; }
  try { await son.play(); } catch (e) { if (e.name !== 'AbortError') { console.warn(e); etatSon(); bulle("Le son n'a pas pu être lu."); } }
}
app.addEventListener('toggle', (ev) => { if (ev.target.id !== 'douaa') return; douaaOuverte = ev.target.open; if (!douaaOuverte) taire(); }, true);
const vueDouaa = () => `<details class="carte douaa" id="douaa"${douaaOuverte ? ' open' : ''}><summary><span>Douaa du voyageur</span>${ic('retour')}</summary>${DOUAA.map((d) => `<section><h3>${h(d.titre)}</h3><p class="note">${h(d.quand)}</p><button class="act fort" data-son="${d.id}">${motSon(d.id)}</button><p class="arabe" lang="ar" dir="rtl">${h(d.ar)}</p><h4>Phonétique</h4><p class="phon">${h(d.ph)}</p><h4>Traduction</h4><p>${h(d.fr)}</p><p class="note">${h(d.ref)}</p></section>`).join('')}<p class="note">Récitation : Muhammad Jumah pour <a href="https://opendua.org/licence/audio" target="_blank" rel="noopener">OpenDua, CC BY 4.0</a>, volume ajusté. Phonétique et traduction : IslamHouse.</p></details>`;
function vueFaire() {
  const ligne = (x) => modif ? `<div class="coche"><span class="grow">${h(x.t)}</span><button data-ligne="${h(x.id)}" aria-label="Corriger : ${h(x.t)}">${ic('crayon')}</button><button class="oter" data-oteliste="${h(x.id)}" aria-label="Supprimer : ${h(x.t)}">${ic('corbeille')}</button></div>`
    : `<div class="coche"><label><input type="checkbox" data-coche="${h(x.id)}"${x.fait ? ' checked' : ''}><span>${h(x.t)}</span></label></div>`;
  return `<h2>À préparer</h2><div class="outils"><button class="act" data-do="ligne">${ic('plus')}Ajouter</button><button class="act${modif ? ' fort' : ''}" data-do="modif">${modif ? 'Terminé' : `${ic('crayon')}Modifier`}</button></div>${vueDouaa()}`
    + Object.entries(SECTIONS).map(([k, n]) => `<h3 class="sect">${n}</h3><div class="carte">${v.liste.filter((x) => section(x) === k).map(ligne).join('') || '<p class="note">Cette liste est vide.</p>'}</div>`).join('');
}
function feuilleLigne(x) {
  ouvrir(`<form class="f" data-form="ligne" data-saisie data-id="${h(x?.id || '')}">${tete(x ? 'Corriger' : 'Ajouter')}
    <fieldset class="radios"><legend><b>Dans quelle liste ?</b></legend>${Object.entries(SECTIONS).map(([k, n]) => `<label><input type="radio" name="s" value="${k}"${k === (x ? section(x) : 'avant') ? ' checked' : ''}><span>${n}</span></label>`).join('')}</fieldset>
    <label class="ch">Quoi ?<input name="t" maxlength="200" value="${h(x?.t || '')}" autocomplete="off" enterkeyhint="done"></label>
    <div class="err" hidden></div><div class="pile"><button class="act fort plein">${x ? 'Enregistrer' : 'Ajouter'}</button></div></form>`);
  $('[name=t]', F).focus();
}
const vide = (i, t, d, a, b) => `<div class="carte vide">${ic(i)}<h2>${t}</h2><p>${d}</p><button class="act fort" data-do="${a}">${ic('plus')}${b}</button></div>`;

/* ---------- Feuilles ---------- */
const tete = (t) => `<div class="ft"><h1 id="titre">${h(t)}</h1><button type="button" class="rond" data-do="fermer" aria-label="Fermer">${ic('fermer')}</button></div>`;
function feuilleVoyage(x) {
  const g = x?.genre || 'omra';
  ouvrir(`<form class="f" data-form="voyage" data-saisie data-id="${h(x?.id || '')}">${tete(x ? 'Modifier le voyage' : 'Nouveau voyage')}
    <fieldset class="radios"><legend><b>Quel voyage ?</b></legend>${[['omra', 'Omra ou Hajj'], ['voyage', 'Autre voyage']].map(([k, t]) => `<label><input type="radio" name="genre" value="${k}"${k === g ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
    <label class="ch">Nom du voyage<input name="nom" maxlength="80" value="${h(x?.nom || '')}" placeholder="Omra Ramadan, Alger en famille…" autocomplete="off"></label>
    <fieldset class="radios"><legend><b>Couleur</b></legend>${C.TEINTES.map((t, i) => `<label><input type="radio" name="teinte" value="${t}" aria-label="Couleur ${i + 1}"${t === (x?.teinte || C.TEINTES[V.length % 5]) ? ' checked' : ''}><span class="teinte t-${t}"></span></label>`).join('')}</fieldset>
    <div class="err" hidden></div><div class="pile"><button class="act fort plein">${x ? 'Enregistrer' : 'Créer le voyage'}</button>${x ? `<button type="button" class="act danger plein" data-do="supvoyage">Supprimer ce voyage</button>` : ''}</div></form>`);
}
const choisirType = () => ouvrir(`<div class="f">${tete('Ajouter une étape')}<div class="choix">${Object.entries(C.TYPES).filter(([k]) => k !== 'miqat' || v.genre === 'omra').map(([k, t]) => `<button data-type="${k}">${ic(k)}${t.nom}</button>`).join('')}</div></div>`);
function options(z) {
  const connus = new Set(['', ...C.PAYS.map((p) => p[0])]), autres = (Intl.supportedValuesOf?.('timeZone') || []).filter((x) => !connus.has(x)); if (!connus.has(z) && !autres.includes(z)) autres.unshift(z);
  const o = (k, t) => `<option value="${h(k)}"${k === z ? ' selected' : ''}>${h(t)}</option>`; return (z ? '' : o('', 'Choisir')) + C.PAYS.map((p) => o(...p)).join('') + `<optgroup label="Autres villes">${autres.map((x) => o(x, x.replace(/_/g, ' ').replace('/', ' : '))).join('')}</optgroup>`;
}
let E = null; /* étape en cours de saisie */
function feuilleEtape(e, neuf) {
  E = structuredClone(e); E.neuf = !!neuf; E.saisie ??= { jd: e.jd, choix: Object.fromEntries(['de', 'a'].filter((k) => /\([A-Z]{3}\)$/.test(e[k] || '')).map((k) => [k, e[k]])) }; const t = C.TYPES[e.type], L = t.champs, ex = (k) => (P.EXEMPLES[e.type]?.[k] ? ` placeholder="Ex. ${h(P.EXEMPLES[e.type][k])}"` : ''), txt = (k) => {
    if (e.type === 'miqat' && k === 'nom') return `<label class="ch">Miqat<select name="nom"><option value="">Choisir</option>${LIEUX.filter((l) => l.v === 'miqat').map((l) => `<option${l.nom === e.nom ? ' selected' : ''}>${h(l.nom)}</option>`).join('')}</select></label>`;
    return `<label class="ch">${h(L[k])}${k === 'acces' ? `<textarea name="acces" maxlength="2000"${ex(k)}>${h(e.acces)}</textarea>` : `<input name="${k}" maxlength="300" value="${h(e[k])}" autocomplete="off"${ex(k)}${k === 'tel' ? ' type="tel" inputmode="tel"' : ''}${P.sources(e.type, k) ? ' role="combobox" aria-autocomplete="list" aria-expanded="false" autocorrect="off" spellcheck="false"' : ''}>`}</label>`;
  }, quand = (s, tj, th, tz) => `<div class="bloc"><div class="deux"><label class="ch">${tj}<input type="date" name="j${s}" value="${h(e['j' + s])}"></label><label class="ch">${th}<input type="time" name="h${s}" value="${h(e['h' + s])}"></label></div><label class="ch">${tz}<select name="z${s}">${options(e['z' + s])}</select></label></div>`;
  const haut = ['num', 'nom', 'de', 'a'].filter((k) => L[k]), bas = Object.keys(L).filter((k) => !haut.includes(k));
  ouvrir(`<form class="f" data-form="etape" data-saisie>${tete((neuf ? '' : 'Modifier : ') + t.nom)}
    ${e.type === 'miqat' ? `<div class="info">${ic('info')}<div>${h(MOTS.miqat)}</div></div>` : ''}${haut.map(txt).join('')}
    ${quand('d', t.nuit ? 'Arrivée le' : t.sens ? 'Départ le' : 'Date', 'Heure', t.sens ? 'Pays de départ, pour la bonne heure' : 'Pays, pour la bonne heure')}
    ${e.type in C.AVANCE ? `<div class="bloc"><div class="moitie"><label class="ch">Sur place avant<select name="av">${[...new Set([0, 10, 15, 20, 30, 45, 60, 90, 120, 150, 180, 210, 240, e.av ?? C.AVANCE[e.type]])].sort((a, b) => a - b).map((x) => `<option value="${x}"${x === (e.av ?? C.AVANCE[e.type]) ? ' selected' : ''}>${x ? C.duree(x) : 'Aucune avance'}</option>`).join('')}</select></label><label class="ch">Route, en minutes<input name="rt" type="number" inputmode="numeric" min="0" max="1440" step="1" value="${e.rt ?? ''}" placeholder="Ex. 30"></label></div><p class="note" id="partir"></p></div>` : ''}
    ${t.sens ? quand('f', 'Arrivée le', 'Heure', "Pays d'arrivée") : t.nuit ? `<div class="bloc"><div class="deux"><label class="ch">Départ le<input type="date" name="jf" value="${h(e.jf)}"></label><label class="ch">Heure<input type="time" name="hf" value="${h(e.hf)}"></label></div></div>` : ''}
    <fieldset class="radios"><legend class="etat"><b>Où en est la réservation ?</b></legend>${[['', 'Sans objet'], ...Object.entries(C.ETATS)].map(([k, n]) => `<label><input type="radio" name="etat" value="${k}"${k === e.etat ? ' checked' : ''}><span>${n}</span></label>`).join('')}</fieldset>
    ${bas.map(txt).join('')}<label class="ch">Note<textarea name="note" maxlength="2000" placeholder="${P.EXEMPLE_NOTE}">${h(e.note)}</textarea></label>
    <h2>Billets et QR codes</h2><p class="note">Une capture d'écran bien cadrée sur le QR code se scanne mieux qu'une photo du billet entier.</p><div id="pjs">${pjs(E, 1)}</div>
    <div class="acts"><label class="act">${ic('photo')}Photo ou capture<input type="file" accept="image/*" multiple hidden data-fichier></label><label class="act">${ic('pdf')}PDF<input type="file" accept="application/pdf" multiple hidden data-fichier></label></div>
    ${neuf ? '' : `<div class="pile"><button type="button" class="act plein" data-do="copieetape">Dupliquer</button><button type="button" class="act danger plein" data-do="supetape">Supprimer cette étape</button></div>`}
    <div class="bas"><div class="err" hidden></div><button class="act fort plein">Enregistrer</button></div></form>`); vignettes(F); quandPartir();
  P.charger().then(() => { const a = document.activeElement; if (a?.getAttribute('role') === 'combobox') proposer(a); }).catch(console.warn);
}
/* ---------- Propositions pendant la frappe ---------- */
let prop = null; /* { i : case, L : fiches, n : choisie au clavier } */
function fermerProp() { if (!prop) return; $('#prop', F)?.remove(); prop.i.setAttribute('aria-expanded', 'false'); prop.i.removeAttribute('aria-activedescendant'); prop = null; }
function proposer(i) {
  const L = P.chercher(P.sources(E.type, i.name), i.value).filter((x) => P.texte(x, E.type).trim() !== i.value.trim()); if (!L.length) return fermerProp();
  const neuf = prop?.i !== i; if (neuf) { fermerProp(); i.closest('.ch').insertAdjacentHTML('afterend', '<div id="prop" role="listbox" aria-label="Propositions"></div>'); i.setAttribute('aria-controls', 'prop'); i.setAttribute('aria-expanded', 'true'); }
  prop = { i, L, n: -1 }; i.removeAttribute('aria-activedescendant'); $('#prop', F).innerHTML = L.map((x, n) => `<button type="button" role="option" id="prop${n}" tabindex="-1" aria-selected="false" data-prop="${n}"><b>${h(P.texte(x, E.type).trim())}</b><small>${h(x.s)}</small></button>`).join('');
  if (neuf) i.closest('.ch').scrollIntoView({ block: 'start' }); /* la case en haut : la liste reste au-dessus du clavier */
}
const zoneDe = (k) => (k === 'a' ? 'zf' : 'zd');
function mettreZone(f, k, z) { const s = f.elements[k]; if (!s) return; if (![...s.options].some((o) => o.value === z)) s.add(new Option(z ? C.nomPays(z) : 'Choisir', z), 0); s.value = z; }
/* Choisir un lieu règle aussi son pays, donc la bonne heure. */
function choisir(n) {
  const { i, L } = prop, x = L[n], t = P.texte(x, E.type), f = i.form, k = zoneDe(i.name); i.value = t; fermerProp(); sale = true; const e = $('.err', F); if (e) e.hidden = true; i.focus({ preventScroll: true });
  if (x.z && f.elements[k]) { mettreZone(f, k, x.z); E.saisie[k] = false; (E.saisie.choix ??= {})[i.name] = t; if (k === 'zd') proposerPays(f); bulle(`Pays ${i.name === 'a' ? "d'arrivée" : i.name === 'de' ? 'de départ' : 'du lieu'} : ${x.p}`); }
  quandPartir();
}
/* Le lieu choisi est remplacé à la main : son pays ne vaut plus. */
function oublierChoix(i) {
  const c = E?.saisie?.choix; if (!c?.[i.name] || c[i.name] === i.value) return; delete c[i.name]; const k = zoneDe(i.name);
  if (E.type === 'avion' && k === 'zf') mettreZone(i.form, k, ''); else { E.saisie[k] = true; proposerPays(i.form); }
}
F.addEventListener('mousedown', (ev) => { if (ev.target.closest('#prop')) ev.preventDefault(); });
F.addEventListener('focusin', (ev) => { if (prop && ev.target !== prop.i && !ev.target.closest('#prop')) fermerProp(); });
F.addEventListener('keydown', (ev) => {
  if (!prop || ev.target !== prop.i || ev.isComposing) return; const N = prop.L.length, d = { ArrowDown: 1, ArrowUp: -1 }[ev.key];
  if (d) { ev.preventDefault(); prop.n = (prop.n + d + (prop.n < 0 && d < 0 ? 1 : 0) + N) % N; $$('[data-prop]', F).forEach((b, n) => b.setAttribute('aria-selected', n === prop.n)); prop.i.setAttribute('aria-activedescendant', 'prop' + prop.n); }
  else if (ev.key === 'Enter') { ev.preventDefault(); if (prop.n < 0) fermerProp(); else choisir(prop.n); } else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); fermerProp(); }
});
function quandPartir() {
  const z = $('#partir', F), f = $('form', F); if (!z) return; const g = (k) => f.elements[k].value, rt = g('rt') === '' ? undefined : Math.round(+g('rt')), d = C.depart({ type: E.type, jd: g('jd'), hd: g('hd'), zd: g('zd'), av: +g('av'), rt }), t = d && C.surPlace(d.partir ?? d.la, g('zd'));
  z.innerHTML = !d ? "Mettez la date et l'heure de départ : l'appli dira quand partir de la maison ou de l'hôtel." : d.partir ? `<b>Partir à ${t.heure}</b>, ${h(jourTxt(t.jour))}. Prévoyez large : les bouchons ne sont pas comptés.` : `Être sur place à ${t.heure}. Ajoutez le temps de route, avec les bagages, pour savoir quand partir.`;
}
/* Une étape neuve reprend le jour et le pays où l'on est arrivé juste avant. */
function neuve(type, plus = {}) {
  const d = C.moments(v).at(-1), z = C.zoneLe(v, d?.jour, ''), omra = v.genre === 'omra' && ['miqat', 'visite'].includes(type);
  return { id: C.nouvelId(), type, jd: d?.jour || '', hd: '', zd: omra ? 'Asia/Riyadh' : z, jf: '', hf: '', zf: omra ? 'Asia/Riyadh' : type === 'avion' ? '' : z, etat: '', gps: '', pj: [], saisie: { zd: !omra, zf: type !== 'avion', jd: d?.jour || '' }, ...plus };
}
/* `saisie` ne vit que pendant la saisie : pays encore proposés par l'appli (zd, zf), dernière date de départ (jd), arrivée choisie à la main (jf).
   Le pays suit la date et l'heure tant que la personne ne l'a pas choisi. Celui d'arrivée suit le départ, sauf en avion, où il faut le choisir. */
function proposerPays(f) {
  const s = E?.saisie; if (!s || !f.elements.zd) return; const z = s.zd ? C.zoneLe({ etapes: v.etapes.filter((e) => e.id !== E.id) }, f.elements.jd.value, f.elements.hd.value) : f.elements.zd.value;
  for (const k of ['zd', 'zf']) if (s[k]) mettreZone(f, k, z); quandPartir();
}
function lire(form) {
  /* lieu changé à la main : l'ancienne position ne vaut plus */
  const d = new FormData(form), autre = (k) => d.has(k) && d.get(k).trim() !== (E[k] || ''); if (C.TYPES[E.type].sens ? autre('de') : autre('adresse') || autre('nom')) E.gps = ''; if (autre('a')) delete E.gpsf;
  for (const k of [...Object.keys(C.TYPES[E.type].champs), 'note', 'jd', 'hd', 'zd', 'jf', 'hf', 'zf', 'etat']) if (d.has(k)) E[k] = d.get(k).trim();
  if (E.type in C.AVANCE) { E.av = +d.get('av'); const n = Math.round(+d.get('rt')); if (d.get('rt') === '' || !(n >= 0)) delete E.rt; else E.rt = Math.min(1440, n); }
  if (C.TYPES[E.type].nuit) E.zf = E.zd;
  if (['miqat', 'visite'].includes(E.type)) E.gps = E.adresse && E.type === 'visite' ? '' : LIEUX.find((l) => l.nom === E.nom)?.gps || '';
}

/* ---------- Billets : images et PDF ---------- */
let urls = new Map(), veille = null;
async function urlDe(id) { if (!urls.has(id)) { const f = await S.fichier(id); if (!f) return null; urls.set(id, { nom: f.nom, type: f.type, u: URL.createObjectURL(new Blob([f.buf], { type: f.type })) }); } return urls.get(id); }
/* Code-barres redessiné à partir de son contenu ; la bibliothèque n'est lue que s'il y en a un. */
const etapeVue = (id) => (E?.id === id && F.open && $('form[data-saisie]', F) ? E : v.etapes.find((e) => e.id === id));
async function svgCode(c) { const { dessiner } = await import('./codes.js'); return dessiner(c.forme, c.valeur); }
async function vignettes(r) { for (const b of $$('.pj:empty', r)) {
  if (b.dataset.code) { const [id, i] = b.dataset.code.split(' '), c = etapeVue(id)?.codes?.[i], s = c && await svgCode(c).catch((e) => console.warn(e)); b.innerHTML = `${s || ''}<span>${h(c?.nom || (s ? 'Code du billet' : 'Code illisible'))}</span>`; continue; }
  const f = await urlDe(b.dataset.pj).catch(() => null); b.innerHTML = !f ? '<span>Billet introuvable</span>' : f.type === 'application/pdf' ? `${ic('pdf')}<span>${h(f.nom)}</span>` : `<img alt="" src="${f.u}">`; } }
let lecture = null; /* PDF affiché : à fermer pour rendre la mémoire */
const lacher = () => { veille?.release().catch(() => {}); veille = null; lecture?.(); lecture = null; };
/* Nom avec la bonne extension : sans elle, Android refuse le partage. */
const nomFichier = (g) => { const x = { 'application/pdf': 'pdf', 'image/png': 'png', 'image/jpeg': 'jpg' }[g.type], n = g.nom || 'Billet'; return new RegExp(`\\.${x === 'jpg' ? 'jpe?g' : x}$`, 'i').test(n) ? n : n.replace(/\.(pdf|png|jpe?g|heic|heif|webp|gif|avif)$/i, '') + '.' + x; };
async function voirPj(id) {
  const f = await urlDe(id), g = f && await S.fichier(id); if (!g) return bulle('Billet introuvable. Ajoutez-le à nouveau.');
  const fi = new File([g.buf], nomFichier(g), { type: g.type });
  if (F.open && $('form[data-saisie]', F)) { lire($('form', F)); const e = E, n = E.neuf, s = sale; vuePj(f, fi, () => { feuilleEtape(e, n); sale = s; }); } else vuePj(f, fi);
}
async function voirCode(d) {
  const [id, i] = d.split(' '), e = etapeVue(id), c = e?.codes?.[i], s = c && await svgCode(c).catch((x) => console.warn(x)); if (!s) return bulle("Ce code ne peut pas être affiché. Ouvrez le billet d'origine.");
  const saisie = F.open && $('form[data-saisie]', F); let apres; if (saisie) { lire(saisie); const x = E, n = E.neuf, y = sale; apres = () => { feuilleEtape(x, n); sale = y; }; }
  ouvrir(`<div class="vue"><div class="ft"><h1 id="titre">${h(c.nom || 'Code du billet')}</h1><button class="rond" aria-label="Fermer">${ic('fermer')}</button></div><div class="code" role="img" aria-label="Code du billet">${s}</div><p class="sous-code"><b>${h(C.titre(e))}</b><br>${h([e.jd && maj1(jourTxt(e.jd)), e.hd, e.num].filter(Boolean).join(' · '))}</p></div>`, 'blanc');
  if (apres) { sale = true; auRetour = apres; history.pushState({ f: 2 }, ''); } $('.rond', F).onclick = fermer; eveiller();
}
const eveiller = () => navigator.wakeLock?.request('screen').then((w) => { if (F.open && $('.vue', F)) { veille?.release().catch(() => {}); veille = w; } else w.release(); }).catch(() => {});
/* Le billet s'ouvre ici ; l'envoi ne part que du bouton. */
function vuePj(f, fi, apres) {
  const pdf = f.type === 'application/pdf', partage = navigator.canShare?.({ files: [fi] });
  ouvrir(`<div class="vue"><div class="ft"><h1 id="titre">Billet</h1><button class="rond" aria-label="Fermer">${ic('fermer')}</button></div>${pdf ? '<div class="pages"><p class="note" role="status">Ouverture du billet…</p></div>' : `<button class="cadre" aria-label="Agrandir ou réduire"><img alt="Billet" src="${f.u}"></button>`}<div class="envoi"><button class="act fort">${ic(partage ? 'envoi' : 'pdf')}${partage ? 'Envoyer' : 'Télécharger'}</button></div></div>`, 'blanc');
  if (apres) { sale = true; auRetour = apres; history.pushState({ f: 2 }, ''); } $('.rond', F).onclick = fermer; $('.envoi button', F).onclick = () => envoyerFichier(fi).catch(rate);
  if (pdf) lirePdf(fi, $('.pages', F)); else $('.cadre', F).onclick = (e) => e.currentTarget.classList.toggle('zoom');
  eveiller();
}
/* Seules les pages proches de l'écran sont dessinées : un long PDF ne remplit pas la mémoire du téléphone. */
async function lirePdf(fi, z) {
  let tache, vu, fermee = false; lecture = () => { fermee = true; vu?.disconnect(); tache?.destroy().catch(() => {}); };
  try {
    const J = await import('./lecteur/pdf.js'), ici = new URL('lecteur/', document.baseURI).href; if (fermee) return;
    J.GlobalWorkerOptions.workerSrc = ici + 'pdf-ouvrier.js';
    const data = new Uint8Array(await fi.arrayBuffer()); if (fermee) return;
    tache = J.getDocument({ data, wasmUrl: ici, standardFontDataUrl: ici, useWorkerFetch: true, enableXfa: false });
    const doc = await tache.promise, P = []; for (let n = 1; n <= doc.numPages; n++) { const p = await doc.getPage(n); if (fermee) return; P.push(p); }
    z.innerHTML = P.map((p, i) => `<button class="page" aria-label="Page ${i + 1} sur ${P.length}, agrandir ou réduire"></button>`).join(''); const B = $$('.page', z);
    const dessiner = async (b, p) => {
      if (b.dessin) return; const t = p.getViewport({ scale: 1 }), c = document.createElement('canvas');
      /* assez fin pour un QR code agrandi, sans dépasser ce qu'un iPhone accepte */
      const k = Math.min(Math.max(2, 2.2 * z.clientWidth * (devicePixelRatio || 1) / t.width), Math.sqrt(8e6 / (t.width * t.height))), vp = p.getViewport({ scale: k });
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height); const d = b.dessin = p.render({ canvas: c, viewport: vp });
      try { await d.promise; if (b.dessin === d) b.replaceChildren(c); } catch (e) { if (b.dessin === d && !fermee) { console.warn(e); b.textContent = 'Cette page ne peut pas être affichée.'; } }
    };
    const effacer = (b) => { b.dessin?.cancel(); b.dessin = null; const c = $('canvas', b); if (c) { c.width = c.height = 0; c.remove(); } };
    vu = new IntersectionObserver((L) => { for (const x of L) if (x.isIntersecting) dessiner(x.target, P[B.indexOf(x.target)]); else effacer(x.target); }, { root: F, rootMargin: '60% 0px' });
    B.forEach((b, i) => { const t = P[i].getViewport({ scale: 1 }); b.style.aspectRatio = `${t.width} / ${t.height}`; b.onclick = (e) => { /* l'endroit touché reste au milieu de l'écran ; au clavier, le centre de la page */
      const r = b.getBoundingClientRect(), x = e.detail ? (e.clientX - r.left) / r.width : 0.5, y = e.detail ? (e.clientY - r.top) / r.height : 0.5; z.classList.toggle('zoom');
      const n = b.getBoundingClientRect(); z.scrollLeft += n.left + x * n.width - innerWidth / 2; F.scrollTop += n.top + y * n.height - innerHeight / 2; }; vu.observe(b); });
  } catch (e) {
    if (fermee) return; console.warn(e);
    z.innerHTML = `<div class="vide">${ic('pdf')}<h2>${e?.name === 'PasswordException' ? 'Ce PDF est protégé par un mot de passe' : 'Ce PDF ne peut pas être affiché ici'}</h2><p>Avec le bouton du bas, ouvrez-le dans une autre application de votre téléphone.</p></div>`;
  }
}
async function image(f) {
  const u = URL.createObjectURL(f), i = new Image(); i.src = u;
  try { await i.decode(); } catch { throw Error('Cette image ne peut pas être lue.'); } finally { setTimeout(() => URL.revokeObjectURL(u), 1000); }
  const k = Math.min(1, 2200 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height);
  const type = f.type === 'image/png' ? 'image/png' : 'image/jpeg', b = await new Promise((r) => c.toBlob(r, type, 0.92)); if (!b) throw Error('Image trop grande.'); return { type: b.type, buf: await b.arrayBuffer() };
}
let ajouts = Promise.resolve(), refuses = 0; /* ajouts en cours, l'un après l'autre : « Enregistrer » les attend */
const ajouter = (L) => { const id = E.id; sale = true; refuses = 0; $('#pjs', F)?.insertAdjacentHTML('beforeend', '<p class="note">Ajout du billet en cours…</p>'); ajouts = ajouts.then(() => ajouterFichiers(L, id)).catch(rate); };
async function ajouterFichiers(L, cible) {
  for (const f of L) try {
    if (f.size > 25e6) throw Error('Fichier trop gros : 25 Mo au maximum.');
    let o; if (f.type === 'application/pdf') { const buf = await f.arrayBuffer(); if (!new TextDecoder().decode(buf.slice(0, 1024)).includes('%PDF')) throw Error("Ce fichier n'est pas un PDF."); o = { type: f.type, buf }; } else o = await image(f);
    const id = C.nouvelId(); await S.garderFichier({ id, nom: f.name || 'Billet', ...o }); if (E?.id === cible) E.pj.push(id);
  } catch (e) { refuses++; rate(e); }
  const z = $('#pjs', F); if (z && E?.id === cible) { z.innerHTML = pjs(E, 1); vignettes(F); }
}

/* ---------- Partage et sauvegarde ---------- */
const b64 = (buf) => new Promise((r) => { const l = new FileReader(); l.onload = () => r(l.result.split(',')[1]); l.readAsDataURL(new Blob([buf])); });
const nomDe = (x) => (typeof x.nom === 'string' && x.nom) || 'Voyage sans nom';
const ABIME = {
  copie: async (x) => envoyerFichier(await paquet([x], 'Copie ' + nomDe(x), true)),
  reparer: async (x) => {
    const { v: r, perdues: n } = C.reparer(x); if (!confirm(`Réparer « ${nomDe(x)} » ?\n${r.etapes.length} étape${r.etapes.length > 1 ? 's' : ''} lisible${r.etapes.length > 1 ? 's' : ''} gardée${r.etapes.length > 1 ? 's' : ''}, ${n} illisible${n > 1 ? 's' : ''} retirée${n > 1 ? 's' : ''}. Gardez une copie avant.`)) return;
    await garder(r); if (r.id !== x.id) await S.oter(x.id); await relire(); bulle('Voyage réparé');
  },
  supprimer: async (x) => { if (!confirm(`Supprimer « ${nomDe(x)} » et ses billets de ce téléphone ?`)) return; await S.oter(x.id); jeter(C.billets(x)); canal?.postMessage(1); await relire(); bulle('Voyage supprimé', { t: 'Annuler', f: () => S.garder(x).then(relire).catch(rate) }); },
};
async function paquet(L, nom, sauvegarde = false) {
  const fichiers = []; for (const x of L) for (const id of C.billets(x)) { const f = await S.fichier(id); if (f) fichiers.push({ id, nom: f.nom, type: f.type, b: await b64(f.buf) }); }
  return new File([JSON.stringify({ app: 'mes-voyages', v: 1, sauvegarde, voyages: L, fichiers })], nom.replace(/[\\/:*?"<>|]/g, ' ').slice(0, 60) + '.txt', { type: 'text/plain' });
}
function telecharger(f) { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
async function envoyerFichier(f) { if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return true; } catch (e) { if (e.name === 'AbortError') return false; } } telecharger(f); return true; }
let pret = {};
function feuillePartage() {
  ouvrir(`<div class="f">${tete('Partager ce voyage')}<p>La personne reçoit une copie, qu'elle peut modifier de son côté. Si vous changez quelque chose, envoyez-la à nouveau : son voyage sera mis à jour.</p>
    <label class="carte inter"><span><b>Avec les numéros et les notes</b><br><small>Réservations, places, téléphones, prix, codes d'accès. À n'envoyer qu'à une personne de confiance.</small></span><input type="checkbox" id="num"></label>
    <div class="info">${ic('info')}<div>Même sans cette case, la personne voit les dates, les trajets et les adresses : hôtels, logements, et votre domicile si vous l'avez écrit comme lieu de départ.</div></div>
    <div class="carte"><h3>Par lien</h3><p class="note">Le programme, sans les images des billets. Toute personne qui a le lien peut le lire.</p><div class="acts"><button class="act fort" data-do="envlien" disabled>${ic('envoi')}Envoyer le lien</button><button class="act" data-do="copielien" disabled>Copier</button></div></div>
    <div class="carte"><h3>Par fichier</h3><p class="note" id="mot"></p><div class="acts"><button class="act fort" data-do="envfichier" disabled>${ic('envoi')}Envoyer le fichier</button></div></div></div>`);
  const prep = async () => {
    const numeros = $('#num', F).checked, jeton = pret = { numeros }; $$('[data-do^=env],[data-do=copielien]', F).forEach((b) => { b.disabled = true; }); $('#mot', F).textContent = numeros ? 'Le voyage complet, avec les billets et les QR codes. À ouvrir ensuite dans l’appli.' : 'Le même programme, sans numéros ni billets. À ouvrir ensuite dans l’appli.';
    const lien = location.origin + location.pathname + '#v=' + await C.versTexte(C.pourEnvoi(v, { numeros })), fichier = await paquet([C.pourEnvoi(v, { numeros, billets: numeros })], 'Voyage ' + v.nom);
    if (pret !== jeton || !F.open) return; Object.assign(jeton, { lien, fichier }); $$('[data-do^=env],[data-do=copielien]', F).forEach((b) => { b.disabled = false; });
    if (lien.length > 8000) bulle('Voyage très long : préférez le fichier, certaines messageries coupent les longs liens.');
  };
  $('#num', F).onchange = () => prep().catch(rate); prep().catch(rate);
}
function feuilleAlertes() {
  const now = Date.now(), L = C.alertes(v, now), tot = L.filter((a) => a.heure < '08:00'); pret = { cal: new File([C.calendrier(L, now)], 'Departs ' + v.nom.replace(/[^\p{L}\p{N} -]/gu, ' ').slice(0, 50) + '.ics', { type: 'text/calendar' }) };
  ouvrir(`<div class="f">${tete('Alertes de départ')}<p>L'appli ne peut pas sonner quand elle est fermée. Le calendrier du téléphone, lui, le peut&nbsp;: la veille à 20:00, puis 30 minutes avant, et à l'heure de partir.</p>
    ${tot.length ? `<div class="info">${ic('cloche')}<div><b>Réglez aussi un vrai réveil</b><br>Une alerte de calendrier sonne une seule fois, et peut rester muette en mode silencieux. Départ tôt : ${tot.map((a) => `${h(jourTxt(a.jour, { day: 'numeric', month: 'long' }))} à ${a.heure}`).join(', ')}.</div></div>` : ''}
    <div class="pile"><button class="act fort plein" data-do="calendrier">${ic('cloche')}Ajouter à mon calendrier</button>${iphone ? `<button class="act plein" data-do="envcal">${ic('envoi')}Rien ne s'ouvre ? Envoyer le fichier</button>` : ''}</div>
    <p class="note">${iphone ? "Le calendrier affiche les départs : touchez « Tout ajouter ». Sinon, envoyez-vous le fichier par Mail ou enregistrez-le dans Fichiers, puis ouvrez-le." : "Ouvrez le fichier reçu avec votre calendrier. Google Agenda ignore souvent les alertes d'un fichier : utilisez plutôt le bouton « Google Agenda » de chaque départ, puis vérifiez la notification avant d'enregistrer."}</p>
    <h2>Vos départs</h2>${L.map((a) => `<div class="carte"><p class="hh">${a.heure} <small>${h(maj1(jourTxt(a.jour)))}, heure locale : ${h(C.nomPays(a.zone))}</small></p><h3>${h(a.titre)}</h3><p class="note">${h(a.texte)}</p>${a.sansRoute ? `<p class="note"><b>Temps de route non indiqué :</b> l'alerte est à l'heure d'être sur place.</p>` : ''}<div class="acts">${a.sansRoute ? `<button class="act" data-etape="${h(a.id)}">${ic('crayon')}Ajouter la route</button>` : ''}${iphone ? '' : `<a class="act" target="_blank" rel="noopener" href="${h(C.lienGoogle(a))}">Google Agenda</a>`}</div></div>`).join('')}
    <div class="info">${ic('info')}<div>Si vous changez un horaire, ajoutez les alertes à nouveau et supprimez les anciennes du calendrier. Les heures sont enregistrées avec le bon fuseau.</div></div></div>`);
}
async function copier(t) { try { await navigator.clipboard.writeText(t); bulle('Copié'); } catch { bulle(t.length < 80 ? t : 'La copie a été refusée.'); } }
function feuilleOutils() {
  pret = {}; const d = +localStorage.getItem('mes-voyages-sauve') || 0;
  ouvrir(`<div class="f">${tete('Sauvegarde et aide')}<div class="carte"><h3>Sauvegarder tous mes voyages</h3><p class="note">Vos voyages sont seulement dans ce téléphone. S'il est perdu, ou si les données du navigateur sont effacées, ils le sont aussi. Gardez une copie, avec les billets, dans Fichiers, Drive ou un message à vous-même.\n${d ? 'Dernière sauvegarde : ' + new Date(d).toLocaleDateString('fr') : 'Aucune sauvegarde pour le moment.'}</p><div class="acts"><button class="act fort" data-do="sauver" disabled>${ic('envoi')}Sauvegarder</button><button class="act" data-do="recevoir">Restaurer</button></div></div>
    <div class="carte"><h3>Faire connaître l'appli</h3><p class="note">Le lien de l'appli vide, sans vos voyages. iPhone et Android.</p><div class="acts"><button class="act" data-do="envappli">${ic('envoi')}Envoyer l'appli</button></div></div>
    <div class="carte"><h3>Bon à savoir</h3><p class="note">L'appli ne sonne pas elle-même : dans Programme, « Alertes de départ » met vos départs dans le calendrier du téléphone. Pour un vol, réglez aussi un vrai réveil.\nElle fonctionne sans réseau, sauf « Y aller », qui ouvre Waze.\nLes heures sont celles du pays choisi dans chaque étape.</p></div></div>`);
  if (V.length + abimes.length) paquet([...V, ...abimes], 'Sauvegarde Mes Voyages ' + new Date().toISOString().slice(0, 10), true).then((f) => { pret.sauve = f; const b = $('[data-do=sauver]', F); if (b) b.disabled = false; }).catch(rate);
}
const feuilleRecevoir = () => ouvrir(`<form class="f" data-form="recevoir">${tete('Ouvrir un voyage reçu')}<label class="ch">Collez le lien reçu<textarea name="lien" placeholder="https://…"></textarea></label><button class="act fort plein">Ouvrir le lien</button><div class="err" hidden></div><h2>Ou un fichier</h2><p class="note">Un voyage envoyé en fichier, ou votre sauvegarde.</p><div class="acts"><label class="act">${ic('recevoir')}Choisir le fichier<input type="file" hidden data-paquet></label></div></form>`);
let recu = null;
function apercu(L, fichiers = [], sauvegarde = false) {
  recu = { L, fichiers, sauvegarde };
  const D = L.map((x) => [V.find((y) => y.id === x.id), x]).filter(([m]) => m), vieux = D.filter(([m, x]) => C.plusAncien(m, x, sauvegarde)), otees = D.flatMap(([m, x]) => C.retirees(m, x, sauvegarde)), le = (t) => new Date(t).toLocaleString('fr', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  ouvrir(`<div class="f">${tete(L.length > 1 ? `${L.length} voyages reçus` : 'Voyage reçu')}${L.map((x) => `<div class="couv t-${x.teinte}">${deco(x)}<h2>${h(x.nom)}</h2><p>${h(plage(x))}, ${x.etapes.length} étape${x.etapes.length > 1 ? 's' : ''}</p></div>`).join('')}
    ${D.length ? `${vieux.length ? `<div class="info">${ic('info')}<div><b>Attention, version plus ancienne que la vôtre</b><br>${vieux.map(([, x]) => `« ${h(x.nom)} » date du ${le(x.maj)}.`).join('<br>')} Si vous remplacez, vous risquez de perdre des changements plus récents.</div></div>` : ''}<div class="info">${ic('info')}<div>Vous avez déjà ce voyage. La mise à jour remplace les étapes en commun, y compris vos changements dessus. Vos étapes ajoutées, vos billets et vos cases cochées restent, et vos numéros aussi quand l'envoi n'en contient pas.${otees.length ? `<br><b>Retiré par l'expéditeur, donc retiré aussi chez vous :</b> ${otees.map((e) => h(C.titre(e))).join(', ')}.` : ''}</div></div><div class="pile">${vieux.length ? `<button class="act fort plein" data-do="accepter2">Garder les deux</button><button class="act plein" data-do="accepter">Remplacer quand même</button>` : `<button class="act fort plein" data-do="accepter">Mettre à jour le mien</button><button class="act plein" data-do="accepter2">Garder les deux</button>`}</div>` : `<div class="pile"><button class="act fort plein" data-do="accepter">Ajouter à mes voyages</button></div>`}
    ${iphone && !installee() ? `<div class="info">${ic('info')}<div>Si l'appli est déjà sur votre écran d'accueil : copiez plutôt le lien, ouvrez l'appli par son icône, puis « Ouvrir un voyage reçu ».</div></div>` : ''}</div>`);
}
async function accepter(deux) {
  for (const x of recu.L) {
    if (abimes.some((y) => y.id === x.id)) x.id = C.nouvelId(); /* ne jamais écraser un voyage abîmé pas encore réparé */
    const map = new Map(); for (const f of recu.fichiers) if (x.etapes.some((e) => e.pj.includes(f.id))) { const id = deux ? C.nouvelId() : f.id; await S.garderFichier({ ...f, id }); map.set(f.id, id); }
    x.etapes.forEach((e) => { e.pj = e.pj.filter((i) => map.has(i)).map((i) => map.get(i)); });
    const m = V.find((y) => y.id === x.id), r = x; if (m && deux) { r.id = C.nouvelId(); r.nom = (r.nom + ' (reçu)').slice(0, 80); } else if (!m && !recu.sauvegarde) C.marquerRecu(r);
    if (m && !deux) await changer(x.id, (y) => Object.assign(C.fusionner(y, x, recu.sauvegarde), { masque: false })); else { r.masque = false; await garder(r); }
  }
  urls.clear(); const seul = recu.L.length === 1; recu = null; bulle(seul ? 'Voyage ajouté' : 'Voyages ajoutés'); fini();
}
function recevoirLien() {
  const t = location.hash; if (!F.open) history.replaceState(history.state, '', location.pathname); else { avaler = true; history.back(); }
  if (!sale) return montrerLien(t); attente = t; bulle("Voyage reçu : il s'ouvrira après votre saisie.");
}
/* La saisie est finie : le lien reçu entre-temps s'ouvre, sauf si une autre feuille est déjà là. */
function reprendre() { if (F.open || !attente) return; const t = attente; attente = null; montrerLien(t); }
async function montrerLien(t) { try { apercu([await C.depuisTexte(t)]); } catch (e) { rate(e); } }
async function recevoirFichier(f) {
  if (f.size > 4e8) throw Error('Fichier trop gros.'); const t = await f.text(); let o; try { o = JSON.parse(t); } catch { if (t.includes('#v=')) return apercu([await C.depuisTexte(t)]); throw Error("Ce fichier ne vient pas de l'appli Mes Voyages."); }
  if (o?.app !== 'mes-voyages' || !Array.isArray(o.voyages) || !o.voyages.length) throw Error("Ce fichier ne vient pas de l'appli Mes Voyages.");
  const fi = (Array.isArray(o.fichiers) ? o.fichiers : []).filter((x) => /^[\w-]{4,40}$/.test(x?.id || '') && ['image/png', 'image/jpeg', 'application/pdf'].includes(x.type) && typeof x.b === 'string').map((x) => ({ id: x.id, nom: String(x.nom || 'Billet').slice(0, 120), type: x.type, buf: Uint8Array.from(atob(x.b), (c) => c.charCodeAt(0)).buffer }));
  const lus = o.voyages.filter((x) => x && typeof x === 'object').map(C.reparer), n = lus.reduce((a, x) => a + x.perdues, 0); if (!lus.length) throw Error("Ce fichier ne contient aucun voyage lisible.");
  apercu(lus.map((x) => x.v), fi, o.sauvegarde === true || o.voyages.length > 1); if (n) bulle(`${n} étape${n > 1 ? 's' : ''} illisible${n > 1 ? 's' : ''} dans ce fichier : non reprise${n > 1 ? 's' : ''}.`);
}

/* ---------- Actions ---------- */
const partager = (d) => navigator.share ? navigator.share(d).catch((e) => { if (e.name !== 'AbortError') copier(d.url); }) : copier(d.url);
const FAIRE = {
  retour: () => history.back(), fermer, nouveau: () => feuilleVoyage(), reglages: () => feuilleVoyage(v), ajouter: choisirType, partage: feuillePartage, outils: feuilleOutils, alertes: feuilleAlertes, calendrier: () => telecharger(pret.cal), envcal: () => envoyerFichier(pret.cal), recevoir: feuilleRecevoir,
  envlien: () => partager({ title: v.nom, text: `Notre voyage : ${v.nom}`, url: pret.lien }), copielien: () => copier(pret.lien), envfichier: () => envoyerFichier(pret.fichier),
  envappli: () => partager({ title: 'Mes Voyages', url: location.origin + location.pathname }), accepter: () => accepter(false), accepter2: () => accepter(true),
  sauver: async () => { if (await envoyerFichier(pret.sauve)) { localStorage.setItem('mes-voyages-sauve', Date.now()); } },
  supvoyage: async () => { if (!confirm(`Supprimer « ${v.nom} » et ses billets de ce téléphone ?`)) return; const x = v; await S.oter(x.id); jeter(x.etapes.flatMap((e) => e.pj)); canal?.postMessage(1); V = V.filter((y) => y !== x); sale = false; addEventListener('popstate', () => setTimeout(() => history.back()), { once: true }); fermer(); bulle('Voyage supprimé', { t: 'Annuler', f: () => garder(x).then(rendre) }); },
  supetape: async () => { const id = v.id, e = v.etapes.find((y) => y.id === E.id); await changer(id, (y) => { y.etapes = y.etapes.filter((z) => z.id !== e.id); }); jeter(e.pj); fini(); bulle('Étape supprimée', { t: 'Annuler', f: () => changer(id, (y) => { y.etapes.push(e); }).then(rendre).catch(rate) }); },
  ligne: () => feuilleLigne(), modif: () => { const y = scrollY; modif = !modif; rendre(); scrollTo(0, y); },
  installer: async () => { const i = invite; if (!i) return; i.prompt(); await i.userChoice; invitation(null); },
  secours: async () => envoyerFichier(await paquet([...V, ...abimes], 'Secours Mes Voyages', true)),
  copieetape: () => { if (sale) { const z = $('.err', F); z.textContent = "Enregistrez d'abord vos changements, puis dupliquez."; z.hidden = false; return; } lire($('form', F)); const e = { ...structuredClone(E), id: C.nouvelId(), pj: [], ref: '', place: '' }; delete e.codes; delete e.neuf; delete e.saisie; feuilleEtape(e, true); sale = true; bulle('Copie : changez la date, puis enregistrez'); },
};
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
  Promise.resolve().then(() => {
    if (prop && !b.closest('#prop')) fermerProp(); if (d.prop) return choisir(+d.prop);
    if (d.abime) { const x = abimes.find((y) => String(y.id) === d.id); return x && ABIME[d.abime](x); }
    if (d.do) return FAIRE[d.do](); if (d.voyage) return entrer(d.voyage);
    if (d.onglet) { onglet = d.onglet; modif = false; rendre(); scrollTo(0, 0); if (onglet === 'prog' && $('.passe', app)) $('.proch', app)?.scrollIntoView({ block: 'center' }); } if (d.ville) { ville = d.ville; rendre(); }
    if (d.type) feuilleEtape(neuve(d.type), true); if (d.etape) feuilleEtape(v.etapes.find((e) => e.id === d.etape));
    if (d.lieu) { const l = LIEUX.find((x) => x.id === d.lieu); feuilleEtape(neuve(l.v === 'miqat' ? 'miqat' : 'visite', { nom: l.nom, gps: l.gps }), true); }
    if (d.billet) { onglet = 'billets'; rendre(); $('#b-' + d.billet)?.scrollIntoView({ block: 'start' }); } if (d.copie) return copier(d.copie); if (d.pj) return voirPj(d.pj); if (d.code) return voirCode(d.code); if (d.son) return ecouter(d.son);
    if (d.otecode) { lire($('form', F)); E.codes.splice(+d.otecode, 1); if (!E.codes.length) delete E.codes; sale = true; $('#pjs', F).innerHTML = pjs(E, 1); vignettes(F); }
    if (d.otepj) { lire($('form', F)); E.pj = E.pj.filter((x) => x !== d.otepj); sale = true; $('#pjs', F).innerHTML = pjs(E, 1); vignettes(F); }
    if (d.ligne) { const x = v.liste.find((y) => y.id === d.ligne); return x && feuilleLigne(x); }
    if (d.oteliste) { const id = v.id, i = v.liste.findIndex((x) => x.id === d.oteliste), x = v.liste[i]; return changer(id, (y) => { y.liste = y.liste.filter((z) => z.id !== x.id); }).then(() => { rendre(); bulle('Supprimé', { t: 'Annuler', f: () => changer(id, (y) => { y.liste.splice(i, 0, x); }).then(rendre).catch(rate) }); }); }
  }).catch(rate);
});
document.addEventListener('change', (ev) => {
  const c = ev.target; if (c.dataset.coche) { const { coche } = c.dataset, fait = c.checked; changer(v.id, (y) => { const x = y.liste.find((z) => z.id === coche); if (x) x.fait = fait; }, false).catch(rate); }
  if ('fichier' in c.dataset) { lire(c.form); ajouter([...c.files]); c.value = ''; } if ('paquet' in c.dataset && c.files[0]) recevoirFichier(c.files[0]).catch(rate);
  if (c.name === 'zd' || c.name === 'zf') E.saisie[c.name] = false; if (['jd', 'hd', 'zd'].includes(c.name)) proposerPays(c.form); if (c.name === 'jf') E.saisie.jf = true;
  /* L'arrivée suit le départ, avec le même écart, tant qu'elle n'a pas été choisie à la main. */
  if (c.name === 'jd' && c.value && c.form?.jf && C.TYPES[E.type].sens) {
    const a = c.form.jf, n = a.value && E.saisie.jd ? Date.parse(c.value) + Date.parse(a.value) - Date.parse(E.saisie.jd) : NaN;
    if (!a.value) a.value = c.value; else if (!E.saisie.jf && !isNaN(n)) a.value = new Date(n).toISOString().slice(0, 10); E.saisie.jd = c.value;
  }
});
document.addEventListener('submit', (ev) => {
  ev.preventDefault(); const f = ev.target, d = new FormData(f), err = (t) => { const z = $('.err', f); z.textContent = t; z.hidden = !t; };
  (async () => {
    if (f.dataset.form === 'ligne') {
      const t = d.get('t').trim(), s = d.get('s'), id = f.dataset.id || C.nouvelId(); if (!t) return err('Écrivez quelque chose.');
      await changer(v.id, (y) => { const x = y.liste.find((z) => z.id === id); if (x) Object.assign(x, { t, s }); else y.liste.push({ id, t, s, fait: false }); });
      /* après la fermeture : le navigateur remet d'abord l'ancienne position */
      addEventListener('popstate', () => setTimeout(() => $(`[data-coche="${CSS.escape(id)}"],[data-ligne="${CSS.escape(id)}"]`, app)?.closest('.coche').scrollIntoView({ block: 'center' }), 60), { once: true });
      const neuf = !f.dataset.id; fini(); bulle(neuf ? 'Ajouté' : 'Corrigé');
    }
    if (f.dataset.form === 'recevoir') { try { apercu([await C.depuisTexte(d.get('lien'))]); } catch (e) { err(e.message); } }
    if (f.dataset.form === 'voyage') {
      const nom = d.get('nom').trim(); if (!nom) return err('Donnez un nom à ce voyage.'); const genre = d.get('genre'), teinte = d.get('teinte');
      if (f.dataset.id) { await changer(v.id, (y) => { Object.assign(y, { nom, genre, teinte }); }); if (genre !== 'omra' && onglet === 'lieux') onglet = 'now'; return fini(); }
      const x = { id: C.nouvelId(), nom, genre, teinte, maj: 0, masque: false, etapes: [], liste: LISTES[genre].map((t) => ({ id: C.nouvelId(), t, s: section({ t }), fait: false })) }; await garder(x); sale = false;
      F.close(); remplir(''); v = x; onglet = 'now'; history.replaceState({ v: x.id }, ''); rendre(); scrollTo(0, 0);
    }
    if (f.dataset.form === 'etape') {
      if (f.dataset.attend) return; f.dataset.attend = 1; const deja = refuses; await ajouts; delete f.dataset.attend; if (!f.isConnected) return;
      if (refuses > deja) return err("Un billet n'a pas pu être ajouté. Réessayez, ou enregistrez sans lui.");
      lire(f); if (C.TYPES[E.type].sens && E.jf && !E.hf && E.jf === E.jd) E.jf = ''; const p = C.verifier(E); if (p) return err(p); if (C.TYPES[E.type].sens && C.jours(E) > 2 && !confirm(`Ce trajet dure ${C.jours(E)} jours. C'est bien ça ?`)) return; const e = structuredClone(E); delete e.neuf; delete e.saisie;
      const avant = v.etapes.find((x) => x.id === e.id)?.pj || []; await changer(v.id, (y) => { const i = y.etapes.findIndex((x) => x.id === e.id); if (i < 0) y.etapes.push(e); else y.etapes[i] = e; }); jeter(avant.filter((x) => !e.pj.includes(x))); fini(); bulle('Enregistré');
    }
  })().catch(rate);
});
setInterval(() => { if (!document.hidden && !F.open && (!v || onglet === 'now')) rafraichir(); }, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) relire().catch(console.error); });

try {
  trier(await S.tous()); effacer().then(() => S.menage()).catch(console.error); history.replaceState({}, '', location.href);
  const en = V.filter((x) => { const s = C.situer(x, Date.now()); return s.M.length && !s.avant && !s.fini; }); if (en.length === 1 && !location.hash) entrer(en[0].id); else rendre();
  if (location.hash.startsWith('#v=')) recevoirLien();
} catch (e) { console.error(e); barre.hidden = true; app.innerHTML = V.length + abimes.length ? `<div class="carte vide">${ic('info')}<h2>Un voyage ne peut pas s'afficher</h2><p>Vos voyages sont toujours dans ce téléphone. Enregistrez-en une copie avant toute autre chose, et n'effacez pas les données du navigateur.</p><p class="note">Détail : ${h(e?.message)}</p><button class="act fort" data-do="secours">${ic('envoi')}Enregistrer une copie</button></div>` : `<div class="carte vide">${ic('info')}<h2>L'appli ne peut pas enregistrer ici</h2><p>Quittez la navigation privée, ou ouvrez ce lien dans Safari ou Chrome.</p><p class="note">Détail : ${h(e?.message)}</p></div>`; }
if ('serviceWorker' in navigator) {
  const avant = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (avant && !F.open) location.reload(); });
}
