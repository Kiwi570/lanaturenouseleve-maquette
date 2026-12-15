/* Photos : ouverture plein cadre avec panneau en bas, filtres par geste (gardés dans l'adresse), mur de photos,
   visionneuse au clavier et au doigt. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'photos', fichier: 'photos', imagePartage: 'photos-ouverture-1280.webp' };

const GESTES = ['hauteur', 'cabane', 'bricoler', 'orienter', 'marcher', 'trouver', 'observer', 'jouer', 'feu'];

export default (c) => {
  const imgs = c.donnees.images;
  const plan = Object.values(imgs).filter((x) => /^galerie-\d+$/.test(x.nom));
  const gestes = c.donnees.gestes || {};
  const n = plan.length;
  return html`
<section class="ph-tete fond-nuit" id="debut" data-page-ouverture>
  ${c.media({ nom: 'photos-ouverture', alt: c.s('photos.alt'), cadrage: imgs['photos-ouverture'].cadrage, cadrageMobile: imgs['photos-ouverture'].mobile?.cadrage, priorite: true, sizes: '100vw', classe: 'ph-media', attrs: 'data-fx="parallaxe"' })}
  <div class="ph-panneau" data-iris-centre>
    <h1 class="ph-titre"><span class="mot-ouverture ph-mot">${c.t('photos.titre1')}</span> <span class="mot-ouverture ph-mot">${c.t('photos.titre2')}</span></h1>
    <p class="masque-ecran-bas">${c.t('photos.texte')}</p>
    <p class="ph-actions"><a class="bouton" href="#galerie" data-action-principale>${c.t('photos.action')}</a><span class="ph-info" data-info-cle>${c.t('photos.info', { n })}</span></p>
  </div>
</section>

<section class="ph-galerie" id="galerie">
  <div class="conteneur">
    <div class="ph-filtres" role="group" aria-label="${c.s('photos.filtres')}">
      <button type="button" class="ph-filtre" data-filtre="tout" aria-pressed="true">${c.t('photos.tout')}<span class="ph-n">${n}</span></button>
      ${GESTES.map((g) => html`<button type="button" class="ph-filtre" data-filtre="${g}" aria-pressed="false">${c.t(`gestes.${g}`)}<span class="ph-n">${plan.filter((x) => gestes[x.nom] === g).length}</span></button>`)}
    </div>
    <p class="ph-compte" aria-live="polite"><span data-effet="compte-photos" data-compte>${n}</span> ${c.t('photos.compte')}</p>
    <ul class="ph-mur" data-anime="cascade">
      ${plan.map((x, i) => html`<li class="ph-item" data-geste="${gestes[x.nom] || ''}" id="photo-${i + 1}">
        <button type="button" class="ph-ouvrir" data-visionneuse="${i}" aria-label="${c.s('photos.agrandir')} : ${x.alt}">
          ${c.media({ nom: x.nom, alt: x.alt, sizes: '(max-width: 560px) 50vw, (max-width: 1000px) 33vw, 25vw' })}
        </button>
      </li>`)}
    </ul>
  </div>
</section>

<div class="visionneuse" data-visionneuse-fenetre data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('photos.visionneuse')}" hidden>
  <figure class="vis-cadre"><figcaption><span class="vis-compte"><b data-vis-n>1</b> / ${plan.length}<span data-vis-geste></span></span><span data-vis-legende></span></figcaption></figure>
  <button type="button" class="vis-bouton vis-prec" data-vis-prec aria-label="${c.s('photos.precedente')}">←</button>
  <button type="button" class="vis-bouton vis-suiv" data-vis-suiv aria-label="${c.s('photos.suivante')}">→</button>
  <button type="button" class="vis-bouton vis-fermer" data-vis-fermer>${c.t('photos.fermer')}</button>
</div>
<template data-galerie-sources>${brut(JSON.stringify(plan.map((x) => ({ src: `/assets/images/${x.nom}-${Math.max(...x.largeurs)}.webp`, alt: x.alt, g: gestes[x.nom] ? c.s(`gestes.${gestes[x.nom]}`) : '' }))).replace(/</g, '\\u003c'))}</template>

<section class="ph-fin" id="fin">
  <div class="conteneur ph-fin-carte">
    <svg class="ph-fin-feuille" viewBox="0 0 80 80" aria-hidden="true" data-effet="feuille-tombe"><path d="M40 6 C 64 18, 70 46, 40 74 C 10 46, 16 18, 40 6 Z" fill="#E07A3F"/><path d="M40 12 V 70" stroke="#9C4A22" stroke-width="3"/></svg>
    <h2 data-anime="lignes">${c.t('photos.finTitre')}</h2>
    <p class="ph-fin-prix"><span>${c.t('photos.finHoraire')}</span><b data-prix>25&nbsp;€</b></p>
    <p>${c.t('photos.finTexte')}</p>
    <p>${c.lien('inscription', { params: 'formule=apres-midi', classe: 'bouton', texte: c.t('photos.finAction') })}</p>
  </div>
</section>
`;
};
