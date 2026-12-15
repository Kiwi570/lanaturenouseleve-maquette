/* La Nature Nous Élève : effets propres au client. Le socle gère l'ouverture, le voile, l'en-tête, les mesures et la
   bibliothèque d'effets. Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=3';
import { initPages } from './pages.js?v=3';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;

/* ===== Le moment : le temps qu'il fait à Metzeral ===== */
const LAT = 48.0108, LON = 7.0711;
const LIBELLES = { 0: 'ciel dégagé', 1: 'plutôt dégagé', 2: 'quelques nuages', 3: 'ciel couvert', 45: 'brouillard', 48: 'brouillard givrant',
  51: 'bruine', 53: 'bruine', 55: 'bruine', 56: 'bruine verglaçante', 57: 'bruine verglaçante', 61: 'pluie faible', 63: 'pluie', 65: 'forte pluie',
  66: 'pluie verglaçante', 67: 'pluie verglaçante', 71: 'neige faible', 73: 'neige', 75: 'forte neige', 77: 'grains de neige', 80: 'averses',
  81: 'averses', 82: 'fortes averses', 85: 'averses de neige', 86: 'averses de neige', 95: 'orage', 96: 'orage', 99: 'orage' };
function tempsDepuis(code, temp) {
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'neige';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return 'pluie';
  if (temp <= -3) return 'gel';
  if (code <= 1) return 'soleil';
  return 'nuages';
}
const saison = (m) => (m < 2 || m === 11 ? 'd’hiver' : m < 5 ? 'de printemps' : m < 8 ? 'd’été' : 'd’automne');

async function meteoReelle() {
  /* En test automatisé (audit, films), pas d'appel extérieur : la page joue la saison. */
  if (navigator.webdriver) throw new Error('test');
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 4000);
  try {
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m&timezone=Europe%2FParis`;
    const r = await fetch(u, { signal: ctl.signal });
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    const c = j.current;
    return { temp: Math.round(c.temperature_2m), code: c.weather_code, vent: c.wind_speed_10m || 0, dir: c.wind_direction_10m || 270 };
  } finally { clearTimeout(t); }
}

function initMeteo() {
  const s = document.querySelector('[data-meteo]');
  if (!s) return;
  let T = {};
  try { T = JSON.parse(s.querySelector('[data-meteo-textes]').innerHTML); } catch { /* textes du HTML gardés */ }
  const el = (q) => s.querySelector(q);
  const fait = el('[data-meteo-fait]'), ciel = el('[data-meteo-ciel]'), temp = el('[data-meteo-temp]'), lieu = el('[data-meteo-lieu]');
  const boutons = [...s.querySelectorAll('[data-meteo-choix]')], maintenant = el('[data-meteo-maintenant]');
  const FAIT = { soleil: T.faitSoleil, nuages: T.faitNuages, pluie: T.faitPluie, neige: T.faitNeige, gel: T.faitGel };
  const force = (location.search.match(/[?&]meteo=(\w+)/) || [])[1];
  let reel = null;
  let vent = { x: 0.6, force: 0.35 };
  let courant = s.getAttribute('data-temps') || 'soleil';

  const ecrire = (t, { anime = false, libelle, degres } = {}) => {
    const maj = () => {
      fait.textContent = FAIT[t] || '';
      ciel.textContent = libelle || T[t] || '';
      temp.textContent = degres == null ? '' : `${degres} °C`;
    };
    if (anime && gsap) gsap.fromTo(fait, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power2.out', onStart: maj });
    else maj();
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.meteoChoix === t)));
  };

  const changer = async (t, opts = {}) => {
    if (!FAIT[t]) return;
    const avant = courant;
    courant = t;
    particules.regler(t);
    if (t !== avant) {
      const cible = s.querySelector(`[data-temps-photo="${t}"]`);
      const img = cible && cible.querySelector('img');
      if (cible && gsap) {
        cible.classList.add('entre');
        gsap.set(cible, { opacity: 0 });
        if (img) { img.loading = 'eager'; try { await img.decode(); } catch { /* image déjà là ou absente */ } }
        if (courant !== t) { cible.classList.remove('entre'); return; }
        await new Promise((r) => gsap.to(cible, { opacity: 1, duration: 0.7, ease: 'power1.out', onComplete: r }));
        s.setAttribute('data-temps', t);
        cible.classList.remove('entre');
        gsap.set(cible, { clearProps: 'opacity' });
      } else s.setAttribute('data-temps', t);
    }
    ecrire(t, { anime: true, ...opts });
  };

  /* Départ : la saison (posée par le script de la section), puis la météo réelle si elle répond. */
  lieu.textContent = T.carteTitre || lieu.textContent;
  ecrire(courant, { libelle: force ? `${T.repli || ''}` : (T.repli ? `${T.repli} ${saison(new Date().getMonth())}` : '') });
  particules.init(s, el('[data-meteo-toile]'), () => vent);
  particules.regler(courant);
  if (!force) {
    meteoReelle().then((m) => {
      reel = m;
      const rad = (m.dir * Math.PI) / 180;
      vent = { x: -Math.sin(rad) * Math.min(1.4, 0.3 + m.vent / 25), force: Math.min(1, 0.25 + m.vent / 40) };
      changer(tempsDepuis(m.code, m.temp), { libelle: LIBELLES[m.code] || '', degres: m.temp });
    }).catch(() => { /* hors ligne ou en test : la saison reste */ });
  }

  boutons.forEach((b) => b.addEventListener('click', () => {
    changer(b.dataset.meteoChoix, { libelle: T[b.dataset.meteoChoix] });
    if (reel && maintenant) maintenant.hidden = false;
  }));
  if (maintenant) maintenant.addEventListener('click', () => {
    if (!reel) return;
    maintenant.hidden = true;
    changer(tempsDepuis(reel.code, reel.temp), { libelle: LIBELLES[reel.code] || '', degres: reel.temp });
  });

  /* La photo respire lentement, la carte remonte un peu quand on quitte l'ouverture. */
  const photos = el('.meteo-photos');
  if (photos) boucle(photos, (dt, t) => { photos.style.transform = `scale(${1.07 + Math.sin(t * 0.55) * 0.05}) translateX(${Math.sin(t * 0.3) * 1.2}%)`; });
  if (gsap && ST()) {
    gsap.fromTo('.meteo-carte', { y: 0 }, { y: -60, ease: 'none', scrollTrigger: { trigger: s, start: 'top top', end: 'bottom top', scrub: true } });
  }
}

/* Particules du temps qu'il fait : pluie, neige, feuilles, braises. Canvas 2D, vitesse selon le temps écoulé. */
const particules = (() => {
  let ctx, cv, ventDe, type = 'soleil', liste = [], w = 0, h = 0, dpr = 1, alpha = 1;
  const COUL_FEUILLES = ['#C8642B', '#E0973F', '#9C4A22', '#D9B24C', '#7E8F3A'];
  const nombre = () => {
    const petit = w < 760;
    return { pluie: petit ? 90 : 200, neige: petit ? 80 : 220, soleil: petit ? 12 : 26, nuages: petit ? 14 : 30, gel: petit ? 30 : 60 }[type];
  };
  const nouveau = (debut) => {
    const p = { x: Math.random() * w, y: debut ? Math.random() * h : -20, s: Math.random() };
    if (type === 'pluie') { p.v = 900 + p.s * 600; p.l = 18 + p.s * 22; }
    if (type === 'neige') { p.v = 40 + p.s * 70; p.r = (w < 760 ? 1.2 : 1.6) + p.s * (w < 760 ? 2.8 : 3.6); p.ph = Math.random() * 6; }
    if (type === 'soleil' || type === 'nuages') { p.v = 40 + p.s * 50; p.r = 7 + p.s * 8; p.rot = Math.random() * 6; p.vr = (Math.random() - 0.5) * 2; p.c = COUL_FEUILLES[(Math.random() * COUL_FEUILLES.length) | 0]; p.ph = Math.random() * 6; }
    if (type === 'gel') { p.y = debut ? h * (0.5 + Math.random() * 0.5) : h + 10; p.v = 40 + p.s * 80; p.r = 1 + p.s * 2.2; p.vie = 0; p.ph = Math.random() * 6; }
    return p;
  };
  const taille = () => {
    if (!cv) return;
    const r = cv.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, w < 760 ? 1 : 1.5);
    w = r.width; h = r.height;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const regler = (t) => {
    if (!ctx) { type = t; return; }
    if (t === type && liste.length) return;
    type = t; alpha = 0;
    liste = Array.from({ length: nombre() }, () => nouveau(true));
  };
  const dessiner = (dt, t) => {
    if (!ctx) return;
    alpha = Math.min(1, alpha + dt * 1.5);
    const vent = ventDe();
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = alpha;
    if (type === 'soleil') {
      /* Rayons qui tournent lentement depuis le haut à droite. */
      const cx = w * 0.82, cy = -h * 0.08, R = Math.hypot(w, h);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.05);
      for (let k = 0; k < 9; k++) {
        ctx.rotate(Math.PI / 9 * 2 / 2);
        const g = ctx.createLinearGradient(0, 0, 0, R);
        g.addColorStop(0, 'rgba(255,236,190,0.22)'); g.addColorStop(1, 'rgba(255,236,190,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-R * 0.06, R); ctx.lineTo(R * 0.06, R); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    } else if (type === 'pluie') {
      ctx.fillStyle = 'rgba(40,60,78,0.22)'; ctx.fillRect(0, 0, w, h);
    } else if (type === 'nuages') {
      /* Bancs de brume qui glissent lentement. */
      for (let k = 0; k < 3; k++) {
        const x = ((t * (14 + k * 6) + k * w * 0.4) % (w * 1.6)) - w * 0.3, y = h * (0.25 + k * 0.22);
        const g = ctx.createRadialGradient(x, y, 0, x, y, w * 0.35);
        g.addColorStop(0, 'rgba(235,240,242,0.20)'); g.addColorStop(1, 'rgba(235,240,242,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }
    } else if (type === 'gel') {
      /* Lueur chaude du feu qui vacille en bas de l'écran. */
      const f = 0.55 + 0.25 * Math.sin(t * 7) + 0.12 * Math.sin(t * 13.3);
      const g = ctx.createRadialGradient(w * 0.6, h * 1.05, 0, w * 0.6, h * 1.05, h * 0.9);
      g.addColorStop(0, `rgba(255,140,50,${0.34 * f})`); g.addColorStop(1, 'rgba(255,140,50,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    for (let i = 0; i < liste.length; i++) {
      const p = liste[i];
      if (type === 'pluie') {
        const vx = vent.x * 260;
        p.x += vx * dt; p.y += p.v * dt;
        ctx.strokeStyle = `rgba(225,236,244,${0.4 + p.s * 0.4})`; ctx.lineWidth = 1.2 + p.s * 1.2;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - vx * p.l / p.v, p.y - p.l); ctx.stroke();
      } else if (type === 'neige') {
        p.x += (vent.x * 50 + Math.sin(t * 1.2 + p.ph) * 18) * dt; p.y += p.v * dt;
        ctx.fillStyle = `rgba(255,255,255,${0.55 + p.s * 0.4})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      } else if (type === 'gel') {
        p.vie += dt; p.y -= p.v * dt; p.x += (Math.sin(t * 2 + p.ph) * 14 + vent.x * 12) * dt;
        const a = Math.max(0, 1 - p.vie / 4) * (0.6 + 0.4 * Math.sin(t * 9 + p.ph));
        ctx.fillStyle = `rgba(255,${150 + p.s * 80 | 0},60,${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        if (p.vie > 4 || p.y < h * 0.15) liste[i] = nouveau(false);
        continue;
      } else {
        p.x += (vent.x * 70 + Math.sin(t * 0.9 + p.ph) * 40) * dt; p.y += p.v * dt; p.rot += p.vr * dt;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.abs(Math.cos(t * 1.4 + p.ph)) * 0.8 + 0.2);
        ctx.fillStyle = p.c; ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.45, 0, 0, 6.283); ctx.fill(); ctx.restore();
      }
      if (p.y > h + 30 || p.x < -60 || p.x > w + 60) liste[i] = nouveau(false);
    }
  };
  return {
    init(section, canvas, vent) {
      if (!canvas || !canvas.getContext) return;
      cv = canvas; ctx = canvas.getContext('2d'); ventDe = vent;
      taille();
      new ResizeObserver(() => taille()).observe(section);
      boucle(canvas, dessiner);
    },
    regler,
  };
})();

/* ===== Petites animations de l'accueil ===== */
function initAccueil() {
  if (!gsap || !ST()) return;
  const comprend = document.querySelector('[data-effet="coches"]');
  if (comprend) gsap.fromTo(comprend, { y: 40 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '.formules', start: 'top 85%', end: 'top 25%', scrub: true } });

  document.querySelectorAll('[data-effet="notes-pincees"]').forEach((notes) => {
    const fil = notes.closest('.paroles-fil');
    gsap.fromTo(notes, { y: -36 }, { y: 0, ease: 'none', scrollTrigger: { trigger: fil, start: 'top 95%', end: 'top 35%', scrub: true } });
    let fait = false;
    const st = ST().create({ trigger: fil, start: 'top 75%', onEnter: () => {
      if (fait) return; fait = true;
      gsap.fromTo(notes.querySelectorAll('.parole'), { rotate: 2 }, { rotate: 0, duration: 1.6, ease: 'elastic.out(1.2, 0.35)', stagger: 0.08 });
    } });
    if (st.start <= window.scrollY) fait = true;
  });

  const signature = document.querySelector('[data-effet="signature"]');
  if (signature) {
    /* La signature s'écrit une fois, quand le portrait arrive ; déjà passée (rechargement, lien), elle est là tout de suite. */
    gsap.set(signature, { '--ecrit': 1 });
    let ecrite = false;
    const st = ST().create({ trigger: '.elise', start: 'top 55%', onEnter: () => { if (ecrite) return; ecrite = true; gsap.to(signature, { '--ecrit': 0, duration: 1.4, ease: 'power1.inOut' }); } });
    if (st.start <= window.scrollY) { ecrite = true; gsap.set(signature, { '--ecrit': 0 }); }
  }

  const macaron = document.querySelector('[data-effet="macaron"]');
  if (macaron) boucle(macaron, (dt, t) => { macaron.style.transform = `rotate(${t * 14}deg)`; });

  const carte = document.querySelector('[data-effet="enveloppe"]');
  if (carte) gsap.fromTo(carte, { yPercent: 38 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.cadeau', start: 'top 85%', end: 'center 50%', scrub: true } });

}

/* ===== Intro et arrivées ===== */
function jouerOuverture(tl, debut) {
  const s = document.querySelector('.meteo');
  if (!s) return;
  tl.fromTo('.meteo-ligne', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, debut)
    .fromTo('.meteo-intro, .meteo-actions', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, debut + 0.15)
    .fromTo('.meteo-carte', { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, debut + 0.25)
    .call(() => { s.classList.add('meteo-joue'); gsap.set('.meteo-ligne, .meteo-intro, .meteo-actions', { clearProps: 'transform,opacity' }); }, null, debut + 1.0);
}

demarrer({
  preparer() {
    initMeteo();
    initAccueil();
    initPages();
  },
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const panneau = document.querySelector('[data-ouverture]');
    if (panneau) {
      /* Les deux sapins du logo poussent, le soleil se lève, le nom monte. */
      tl.fromTo(panneau, { '--pousse': 0 }, { '--pousse': 1, duration: 0.5, ease: 'back.out(1.8)' }, 0.05)
        .fromTo(panneau, { '--pousse2': 0 }, { '--pousse2': 1, duration: 0.45, ease: 'back.out(1.8)' }, 0.2)
        .fromTo(panneau, { '--leve': 0 }, { '--leve': 1, duration: 0.5, ease: 'power2.out' }, 0.3)
        .fromTo(panneau, { '--nom': 0 }, { '--nom': 1, duration: 0.5, ease: 'power3.out' }, 0.15);
    }
    tl.fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.35)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.8);
    versObjet(tl, { a: 1.0 });
    jouerOuverture(tl, 1.5);
    document.dispatchEvent(new CustomEvent('projet:intro', { detail: { tl, debut: 1.5 } }));
    return tl;
  },
  etatFinal() {
    document.querySelector('.meteo')?.classList.add('meteo-joue');
    document.querySelectorAll('[data-page-ouverture]').forEach((e) => e.classList.add('ouverte'));
    if (gsap) gsap.set('.meteo-ligne, .meteo-intro, .meteo-actions, .meteo-carte', { clearProps: 'transform,opacity' });
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    jouerOuverture(tl, 0.1);
    document.dispatchEvent(new CustomEvent('projet:arrivee', { detail: { tl, debut: 0.1 } }));
  },
});

quand('pret', () => {});
