/* Pages intérieures : ouvertures, petites animations propres à chaque page, filtres et visionneuse des photos,
   demande d'inscription en étapes avec récapitulatif chiffré. Chaque effet propre porte data-effet="nom-du-plan". */
import { boucle, suivre, lacher } from './socle/index.js?v=3';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];

/* Ouverture des pages intérieures : les deux mots du titre montent l'un après l'autre. */
function ouverture(tl, debut) {
  const sec = $('[data-page-ouverture]');
  if (!sec || !gsap) return;
  const mots = $$('.mot-ouverture', sec);
  tl.fromTo(mots, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.14, ease: 'power3.out' }, debut)
    .call(() => { sec.classList.add('ouverte'); gsap.set(mots, { clearProps: 'transform,opacity' }); }, null, debut + 1.1);
}
document.addEventListener('projet:intro', (e) => ouverture(e.detail.tl, e.detail.debut));
document.addEventListener('projet:arrivee', (e) => ouverture(e.detail.tl, e.detail.debut));

/* Une fois, à l'entrée d'une section (garde son ScrollTrigger, drapeau dans onEnter). */
function uneFois(section, fn, start = 'top 70%') {
  let fait = false;
  const st = ST().create({ trigger: section, start, onEnter: () => { if (!fait) { fait = true; fn(false); } } });
  /* Déjà passé (rechargement au milieu de la page, lien profond) : état final tout de suite. */
  if (st.start <= window.scrollY) { fait = true; fn(true); }
}

function onde() {
  $$('.vallee .onde-1').forEach((o1) => {
    const o2 = o1.parentNode.querySelector('.onde-2');
    o1.setAttribute('data-effet', 'onde-carte');
    boucle(o1, (dt, t) => {
      [o1, o2].forEach((c, i) => {
        if (!c) return;
        const p = ((t * 0.45) + i * 0.5) % 1;
        c.style.transform = `scale(${1 + p * 3.4})`;
        c.style.opacity = String(0.85 * (1 - p));
      });
    });
  });
}

function feuilleTombe() {
  $$('[data-effet="feuille-tombe"]').forEach((f) => {
    const s = f.closest('section');
    gsap.fromTo(f, { y: -80, rotate: -30, x: -20 }, { y: 30, rotate: 25, x: 20, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ===== Ateliers ===== */
function ateliers() {
  const icos = $$('[data-effet="ico-formule"]');
  if (icos.length) gsap.fromTo(icos, { rotate: -12, scale: 0.8 }, { rotate: 0, scale: 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: '.at-lignes', start: 'top 90%', end: 'top 40%', scrub: true } });
  const aig = $('[data-effet="boussole"]');
  if (aig) gsap.fromTo(aig, { rotate: -40, transformOrigin: '50% 50%' }, { rotate: 320, transformOrigin: '50% 50%', ease: 'none', scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: true } });
  const coches = $('[data-effet="coches-liste"]');
  if (coches) {
    const items = $$('li', coches);
    gsap.set(items, { '--trait': 1 });
    gsap.fromTo(coches, { x: 30 }, { x: 0, ease: 'none', scrollTrigger: { trigger: coches.closest('section'), start: 'top 85%', end: 'top 30%', scrub: true } });
    uneFois(coches.closest('section'), (vite) => (vite ? gsap.set(items, { '--trait': 0 }) : gsap.to(items, { '--trait': 0, duration: 0.5, stagger: 0.18, ease: 'power2.out' })));
  }
  const tampons = $$('[data-effet="tampon"]');
  if (tampons.length) {
    gsap.set(tampons, { scale: 1.8, opacity: 0 });
    uneFois($('.at-derniers'), (vite) => (vite ? gsap.set(tampons, { scale: 1, opacity: 1 }) : gsap.to(tampons, { scale: 1, opacity: 1, duration: 0.45, stagger: 0.22, ease: 'back.out(2.2)', delay: 0.3 })), 'top 60%');
  }
}

/* ===== Qui suis-je ===== */
function qui() {
  const t24 = $('[data-effet="tampon-2024"]');
  if (t24) gsap.fromTo(t24, { rotate: -14, y: 0 }, { rotate: -4, y: 0, ease: 'none', scrollTrigger: { trigger: '.qui-tete', start: 'top top', end: 'bottom 40%', scrub: true } });
  const feuilles = $('[data-effet="feuilles-vent"]');
  if (feuilles) $$('.fv', feuilles).forEach((g, i) => gsap.fromTo(g, { x: -60 - i * 20, rotate: -20, transformOrigin: '50% 50%' }, { x: 60 + i * 30, rotate: 40 + i * 15, transformOrigin: '50% 50%', ease: 'none', scrollTrigger: { trigger: feuilles.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } }));
  const pattes = $('[data-effet="pattes"]');
  if (pattes) {
    gsap.fromTo(pattes, { y: 60 }, { y: -20, ease: 'none', scrollTrigger: { trigger: pattes.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
    const i = $$('i', pattes);
    gsap.set(i, { scale: 0 });
    uneFois(pattes.closest('section'), (vite) => (vite ? gsap.set(i, { scale: 1 }) : gsap.to(i, { scale: 1, duration: 0.3, stagger: 0.25, ease: 'back.out(3)' })));
  }
}

/* ===== Photos : filtres (gardés dans l'adresse), compteur, visionneuse ===== */
function photos() {
  const mur = $('.ph-mur');
  if (!mur) return;
  const items = $$('.ph-item', mur), boutons = $$('button[data-filtre]'), compte = $('[data-compte]');
  let n = items.length;
  const compter = (cible) => {
    const o = { v: n };
    gsap.to(o, { v: cible, duration: 0.6, ease: 'power2.out', onUpdate: () => { compte.textContent = String(Math.round(o.v)); } });
    gsap.fromTo(compte, { scale: 1.35 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
    n = cible;
  };
  const filtrer = (g, maj = true) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === g)));
    const visibles = items.filter((it) => g === 'tout' || it.dataset.geste === g);
    items.forEach((it) => { it.hidden = !visibles.includes(it); });
    gsap.fromTo(visibles, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.03 });
    compter(visibles.length);
    if (maj) { const u = new URL(location.href); if (g === 'tout') u.searchParams.delete('geste'); else u.searchParams.set('geste', g); history.replaceState(history.state, '', u); }
    ST().refresh();
  };
  boutons.forEach((b) => b.addEventListener('click', () => filtrer(b.dataset.filtre)));
  const depart = new URLSearchParams(location.search).get('geste');
  if (depart && boutons.some((b) => b.dataset.filtre === depart)) filtrer(depart, false);

  const fen = $('[data-visionneuse-fenetre]');
  let sources = [];
  try { sources = JSON.parse($('[data-galerie-sources]').innerHTML); } catch { /* rien */ }
  const cadre = $('.vis-cadre', fen), leg = $('[data-vis-legende]', fen), visN = $('[data-vis-n]', fen), visG = $('[data-vis-geste]', fen);
  let im = null;
  let i = 0, retour = null;
  const visibles = () => items.map((it, k) => (it.hidden ? -1 : k)).filter((k) => k >= 0);
  const montrer = (k) => {
    i = k; const s = sources[k]; if (!s) return;
    if (!im) { im = document.createElement('img'); cadre.prepend(im); }
    im.src = s.src; im.alt = s.alt; leg.textContent = s.alt;
    if (visN) visN.textContent = String(k + 1);
    if (visG) visG.textContent = s.g || '';
    gsap.fromTo(im, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.35 });
  };
  const ouvrir = (k, bouton) => {
    retour = bouton; fen.hidden = false; suivre(fen); document.documentElement.style.overflow = 'hidden';
    montrer(k); $('[data-vis-fermer]', fen).focus();
  };
  const fermer = () => { fen.hidden = true; lacher(fen); document.documentElement.style.overflow = ''; retour && retour.focus(); };
  const pas = (d) => { const v = visibles(); const p = v.indexOf(i); montrer(v[(p + d + v.length) % v.length]); };
  $$('[data-visionneuse]').forEach((b) => b.addEventListener('click', () => ouvrir(+b.dataset.visionneuse, b)));
  $('[data-vis-fermer]', fen).addEventListener('click', fermer);
  $('[data-vis-prec]', fen).addEventListener('click', () => pas(-1));
  $('[data-vis-suiv]', fen).addEventListener('click', () => pas(1));
  fen.addEventListener('click', (e) => { if (e.target === fen) fermer(); });
  document.addEventListener('keydown', (e) => {
    if (fen.hidden) return;
    if (e.key === 'Escape') fermer();
    if (e.key === 'ArrowLeft') pas(-1);
    if (e.key === 'ArrowRight') pas(1);
    if (e.key === 'Tab') { const f = $$('button', fen); const a = f.indexOf(document.activeElement); if (e.shiftKey && a <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
  let x0 = null;
  fen.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  fen.addEventListener('touchend', (e) => { if (x0 == null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) pas(d < 0 ? 1 : -1); x0 = null; });
}

/* ===== Inscription : étapes, récapitulatif, feuille qui s'envole ===== */
function inscription() {
  const form = $('[data-etapes]');
  if (!form) return;
  const etapes = $$('.ins-etape', form), prec = $('[data-etape-prec]', form), suiv = $('[data-etape-suiv]', form), envoi = $('[data-etape-envoi]', form);
  const zone = form.closest('.ins-form-zone'), progres = $('[data-effet="progres-etapes"]'), lue = $('[data-etape-lue]');
  const legendes = etapes.map((e) => $('legend', e).textContent.trim());
  let T = {};
  try { T = JSON.parse($('[data-recap-textes]').innerHTML); } catch { /* rien */ }
  let n = 0;
  form.setAttribute('data-etapes-actives', '');
  const aller = (k, focus = true) => {
    n = Math.max(0, Math.min(etapes.length - 1, k));
    etapes.forEach((e, i) => e.classList.toggle('active', i === n));
    prec.hidden = n === 0; suiv.hidden = n === etapes.length - 1; envoi.hidden = n !== etapes.length - 1;
    progres.closest('.ins-progres-zone').style.setProperty('--progres', String((n + 1) / etapes.length));
    lue.textContent = `Étape ${n + 1} sur ${etapes.length} · ${legendes[n]}`;
    if (gsap) gsap.fromTo(etapes[n], { opacity: 0 }, { opacity: 1, duration: 0.35 });
    if (focus) { const c = $('input, textarea', etapes[n]); c && c.focus({ preventScroll: true }); }
    window.ScrollTrigger && window.ScrollTrigger.refresh();
  };
  const valide = () => {
    const champs = $$('input[required], textarea[required]', etapes[n]);
    for (const c of champs) {
      const vide = c.type === 'radio' ? !form.querySelector(`[name="${c.name}"]:checked`) : !c.value.trim();
      if (vide) { c.setAttribute('aria-invalid', 'true'); c.focus(); return false; }
      c.removeAttribute('aria-invalid');
    }
    return true;
  };
  suiv.addEventListener('click', () => { if (valide()) aller(n + 1); });
  prec.addEventListener('click', () => aller(n - 1));
  aller(0, false);

  /* Récapitulatif chiffré : 10 % de réduction à partir de 3 enfants pour les après-midi et les journées. */
  const fFormule = $('[data-recap-formule]'), fDetail = $('[data-recap-detail]'), fReduc = $('[data-recap-reduc]'), fTotal = $('[data-recap-total]');
  const eur = (x) => `${Number.isInteger(x) ? x : x.toFixed(2).replace('.', ',')} €`;
  const calculer = () => {
    const r = form.querySelector('[name="formule"]:checked');
    if (!r) return;
    const nb = Math.max(1, Math.min(10, parseInt(form.nombre.value, 10) || 1));
    const prix = r.dataset.prix === '' ? null : +r.dataset.prix, type = r.dataset.type;
    fFormule.textContent = r.nextElementSibling.textContent.trim();
    fReduc.hidden = true;
    if (prix === null) { fDetail.textContent = T.demande || ''; fTotal.textContent = '—'; return; }
    if (prix === 0) { fDetail.textContent = T.gratuit || ''; fTotal.textContent = eur(0); return; }
    if (type === 'classe') { fDetail.textContent = `1 × ${eur(prix)}`; fTotal.textContent = eur(prix); return; }
    let total = nb * prix;
    fDetail.textContent = `${nb} × ${eur(prix)}`;
    if (type === 'enfant' && nb >= 3) { total *= 0.9; fReduc.hidden = false; }
    fTotal.textContent = eur(total);
    if (gsap && pret) gsap.fromTo(fTotal, { scale: 1.15 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' });
  };
  let pret = false;
  form.addEventListener('input', () => { pret = true; calculer(); });
  form.addEventListener('change', () => { pret = true; calculer(); });
  calculer();

  const feuille = $('[data-effet="envol-feuille"]');
  const merci = $('[data-merci]'), resume = $('[data-merci-resume]');
  const TX = (() => { try { return JSON.parse($('[data-recap-textes]').innerHTML); } catch { return {}; } })();
  form.addEventListener('submit', () => {
    setTimeout(() => {
      const envoi = form.querySelector('[type="submit"]');
      if (!envoi || !envoi.disabled || !merci) return;
      const r = form.querySelector('[name="formule"]:checked');
      const nb = parseInt(form.nombre.value, 10) || 1;
      const quand = form.date.value ? new Date(form.date.value + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) : (TX.dateConvenir || '');
      resume.textContent = [r ? r.nextElementSibling.textContent.trim() : '', `${nb} ${nb > 1 ? TX.enfants : TX.enfant}`, quand, fTotal.textContent].filter(Boolean).join(' · ');
      zone.classList.add('envoye');
      merci.hidden = false;
      merci.focus({ preventScroll: true });
      const rayons = merci.querySelector('.merci-rayons');
      if (gsap && rayons) gsap.fromTo(rayons, { rotate: -90, scale: 0.4, transformOrigin: '50% 50%' }, { rotate: 0, scale: 1, transformOrigin: '50% 50%', duration: 1.2, ease: 'elastic.out(1, 0.5)' });
      window.ScrollTrigger && window.ScrollTrigger.refresh();
    }, 80);
  });
  const recommencer = $('[data-recommencer]');
  if (recommencer) recommencer.addEventListener('click', () => {
    form.reset();
    const envoi = form.querySelector('[type="submit"]');
    if (envoi) { envoi.disabled = false; envoi.removeAttribute('aria-disabled'); }
    const msg = form.querySelector('[data-message-envoi]'); if (msg) msg.textContent = '';
    merci.hidden = true; zone.classList.remove('envoye');
    if (feuille) { delete feuille.dataset.partie; gsap && gsap.set(feuille, { clearProps: 'opacity,transform' }); }
    aller(0); calculer();
  });
  form.addEventListener('submit', () => {
    setTimeout(() => {
      if (!form.querySelector('[aria-invalid="true"]') && feuille && gsap) {
        feuille.dataset.partie = '1';
        gsap.fromTo(feuille, { opacity: 1, x: 0, y: 0, rotate: 0 }, { opacity: 0, x: 160, y: -220, rotate: 160, duration: 1.6, ease: 'power1.in' });
      }
    }, 50);
  });
  if (feuille && gsap) boucle(feuille, (dt, t) => { if (!feuille.dataset.partie) feuille.style.rotate = `${Math.sin(t * 2.2) * 12}deg`; });
}

function perdu() {
  const aig = $('[data-effet="boussole-perdue"]');
  if (!aig) return;
  /* L'aiguille cherche le nord sans le trouver. */
  boucle(aig, (dt, t) => { aig.style.transform = `rotate(${Math.sin(t * 1.3) * 140 + Math.sin(t * 3.7) * 30}deg)`; });
}

export function initPages() {
  if (!gsap || !ST()) return;
  onde();
  feuilleTombe();
  ateliers();
  qui();
  photos();
  inscription();
  perdu();
}
