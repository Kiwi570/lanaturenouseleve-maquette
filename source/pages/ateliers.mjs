/* Les ateliers : ouverture scindée (texte et photo, boussole qui tourne au défilement), formules en lignes,
   ce que comprend le prix, derniers ateliers (tampon « Terminé »), écoles, après l'école et cours, FAQ. */
import { html, brut } from '../../outils/gabarit.mjs';
import { iconeFormule } from '../gabarits/icones.mjs';

export const page = { cle: 'ateliers', fichier: 'ateliers', imagePartage: 'ateliers-ouverture-1280.webp' };

const FORMULES = [
  { cle: 'apres-midi', t: 'formules.apresMidi', d: 'formules.apresMidiDuree', x: 'formules.apresMidiTexte', prix: '25' },
  { cle: 'journee', t: 'formules.journee', d: 'formules.journeeDuree', x: 'formules.journeeTexte', prix: '50' },
  { cle: 'rencontre', t: 'formules.rencontre', d: 'formules.rencontreDuree', x: 'formules.rencontreTexte', mot: 'formules.gratuit' },
  { cle: 'apres-ecole', t: 'formules.apresEcole', d: 'formules.apresEcoleDuree', mot: 'formules.surDemande' },
];
const TIC = brut('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13 L10 19 L20 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>');

export default (c) => {
  const img = (nom) => c.donnees.images[nom] || {};
  return html`
<section class="at-tete" id="debut" data-page-ouverture>
  <div class="at-tete-texte">
    <h1 class="at-titre"><span class="mot-ouverture at-mot">${c.t('ateliers.titre1')}</span> <span class="mot-ouverture at-mot at-titre-2">${c.t('ateliers.titre2')}</span></h1>
    <p class="at-intro masque-ecran-bas">${c.t('ateliers.texte')}</p>
    <p class="at-actions">${c.lien('inscription', { params: 'formule=apres-midi', classe: 'bouton', texte: c.t('ateliers.action'), attrs: 'data-action-principale' })}<span class="at-info" data-info-cle>${c.t('ateliers.info')}</span></p>
  </div>
  <div class="at-tete-photo">
    ${c.media({ nom: 'ateliers-ouverture', alt: c.s('ateliers.alt'), cadrage: img('ateliers-ouverture').cadrage, cadrageMobile: img('ateliers-ouverture').mobile?.cadrage, priorite: true, sizes: '(max-width: 760px) 100vw, 55vw', classe: 'at-media', attrs: 'data-iris-centre' })}
    <svg class="boussole" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#FBFBF8" stroke="#1E3A2F" stroke-width="4"/><g stroke="#1E3A2F" stroke-width="3" stroke-linecap="round"><line x1="60" y1="10" x2="60" y2="20"/><line x1="60" y1="100" x2="60" y2="110"/><line x1="10" y1="60" x2="20" y2="60"/><line x1="100" y1="60" x2="110" y2="60"/></g><g><g class="boussole-aiguille" data-effet="boussole"><path d="M60 22 L70 60 L60 66 L50 60 Z" fill="#B5431A"/><path d="M60 98 L70 60 L60 54 L50 60 Z" fill="#1E3A2F"/></g></g><circle cx="60" cy="60" r="5" fill="#FBFBF8" stroke="#1E3A2F" stroke-width="2"/></svg>
  </div>
</section>

<section class="at-formules" id="formules">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('ateliers.formulesTitre')}</h2>
    <p class="at-chapo" data-anime="mots">${c.t('formules.texte')}</p>
    <ul class="at-lignes" data-anime="cascade">
      ${FORMULES.map((f) => html`<li class="at-ligne">
        <div class="at-ligne-nom"><span class="at-ico" data-effet="ico-formule">${iconeFormule(f.cle)}</span><div><h3>${c.t(f.t)}</h3><p class="at-duree">${c.t(f.d)}</p></div></div>
        <p class="at-texte">${f.x ? c.t(f.x) : c.t('ateliers.apresEcoleTexte')}</p>
        <p class="at-prix${f.prix ? '' : ' at-prix--mot'}" data-prix>${f.prix ? brut(`${f.prix}&nbsp;€`) : c.t(f.mot)}</p>
        ${c.lien('inscription', { params: `formule=${f.cle}`, classe: 'bouton bouton--contour', texte: c.t('formules.choisir') })}
      </li>`)}
    </ul>
    <p class="at-reduc">${c.t('formules.reduction')}</p>
  </div>
</section>

<section class="at-comprend fond-sapin" id="prix">
  <div class="conteneur at-comprend-grille">
    ${c.media({ nom: 'grok/outils-explorateur', alt: c.s('ateliers.comprendAlt'), sizes: '(max-width: 760px) 100vw, 50vw', ratio: '3 / 2', classe: 'at-comprend-media', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${c.t('formules.comprendTitre')}</h2>
      <ul class="at-coches" data-effet="coches-liste">
        ${[1, 2, 3, 4, 5, 6].map((i) => html`<li style="--i:${i}">${TIC}<span>${c.t(`formules.c${i}`)}</span></li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="at-derniers conteneur" id="programme">
  <div class="at-derniers-tete">
    <h2 data-anime="lignes">${c.t('ateliers.derniersTitre')}</h2>
    <p data-anime="mots">${c.t('ateliers.derniersTexte')}</p>
    <details class="at-affiche">
      <summary class="bouton bouton--contour">${c.t('ateliers.afficheVoir')}</summary>
      ${c.media({ nom: 'programme-toussaint', alt: img('programme-toussaint').alt, sizes: '(max-width: 760px) 90vw, 30vw', classe: 'at-affiche-media' })}
    </details>
  </div>
  <ol class="at-tickets" data-anime="cascade">
    ${[1, 2, 3, 4].map((i) => html`<li class="ticket">
      <p class="ticket-date">${c.t(`ateliers.d${i}`)}<span>${c.t(`ateliers.d${i}h`)}</span></p>
      <h3>${c.t(`ateliers.d${i}t`)}</h3>
      <p>${c.t(`ateliers.d${i}x`)}</p>
      <span class="tampon" data-effet="tampon">${c.t('ateliers.termine')}</span>
    </li>`)}
  </ol>
</section>

<section class="at-ecoles" id="ecoles">
  <div class="conteneur at-ecoles-grille">
    <div class="at-ecoles-texte">
      <h2 data-anime="lignes">${c.t('ateliers.ecolesTitre')}</h2>
      <p data-anime="mots">${c.t('ateliers.ecolesTexte')}</p>
      <dl class="at-ecoles-offres" data-anime="cascade">
        <div><dt>${c.t('ecoles.dehors')} <span>${c.t('ecoles.dehorsDuree')}</span></dt><dd data-prix>150&nbsp;€</dd></div>
        <div><dt>${c.t('ecoles.foret')} <span>${c.t('ecoles.foretDuree')}</span></dt><dd data-prix>290&nbsp;€</dd></div>
      </dl>
      <p>${c.lien('inscription', { params: 'formule=ecole-dehors', classe: 'bouton', texte: c.t('ecoles.demander') })}</p>
    </div>
    ${c.media({ nom: 'ecole-dehors', alt: img('ecole-dehors').alt, cadrage: img('ecole-dehors').cadrage, sizes: '(max-width: 760px) 100vw, 40vw', ratio: '4 / 5', classe: 'at-ecoles-media', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="at-maison conteneur" id="maison">
  <h2 data-anime="lignes">${c.t('ateliers.apresEcoleTitre')}</h2>
  <div class="at-maison-grille" data-anime="cascade">
    <article class="at-carte">
      ${c.media({ nom: 'apres-ecole', alt: c.s('ateliers.apresEcoleAlt'), cadrage: img('apres-ecole').cadrage, sizes: '(max-width: 760px) 100vw, 45vw', ratio: '3 / 2' })}
      <h3>${c.t('formules.apresEcole')}</h3>
      <p>${c.t('ateliers.apresEcoleTexte')}</p>
      ${c.lien('inscription', { params: 'formule=apres-ecole', classe: 'lien-fleche', texte: c.t('ecoles.demander') })}
    </article>
    <article class="at-carte">
      ${c.media({ nom: 'cours-particuliers', alt: c.s('ateliers.coursAlt'), cadrage: img('cours-particuliers').cadrage, sizes: '(max-width: 760px) 100vw, 45vw', ratio: '3 / 2' })}
      <h3>${c.t('ecoles.cours')}</h3>
      <p>${c.t('ateliers.coursTexte')}</p>
      ${c.lien('inscription', { params: 'formule=cours', classe: 'lien-fleche', texte: c.t('ecoles.demander') })}
    </article>
  </div>
  <p class="at-coop">${c.t('ateliers.coop')}</p>
</section>

<section class="at-questions" id="questions">
  <div class="conteneur at-questions-grille">
    <div>
      <h2 data-anime="lignes">${c.t('ateliers.faqTitre')}</h2>
      ${[1, 2, 3, 4, 5, 6].map((i) => html`<details class="faq-item"${i === 1 ? brut(' open') : ''}><summary>${c.t(`ateliers.q${i}`)}</summary><p>${c.t(`ateliers.r${i}`)}</p></details>`)}
    </div>
    <div class="at-gouter">
      ${c.media({ nom: 'grok/gouter', alt: c.s('ateliers.gouterAlt'), sizes: '(max-width: 760px) 100vw, 40vw', ratio: '3 / 2', attrs: 'data-fx="parallaxe"' })}
      <p class="at-gouter-legende">${c.t('formules.comprend')}</p>
    </div>
  </div>
</section>

<section class="bande-fin fond-renard" id="fin">
  <div class="conteneur bande-fin-grille">
    <div><h2 data-anime="lignes">${c.t('ateliers.finTitre')}</h2><p>${c.t('ateliers.finTexte')}</p></div>
    <p>${c.lien('inscription', { params: 'formule=rencontre', classe: 'bouton', texte: c.t('ateliers.finAction') })}</p>
    <svg class="bande-feuille" viewBox="0 0 80 80" aria-hidden="true" data-effet="feuille-tombe"><path d="M40 6 C 64 18, 70 46, 40 74 C 10 46, 16 18, 40 6 Z" fill="#F2A479"/><path d="M40 12 V 70" stroke="#B5431A" stroke-width="3"/></svg>
  </div>
</section>
`;
};
