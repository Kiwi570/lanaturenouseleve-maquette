/* Qui suis-je : grand titre puis bandeau photo, sentier du parcours qui se trace avec des empreintes, valeurs et carnet,
   citations, ce qui arrive bientôt. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'qui-suis-je', fichier: 'qui-suis-je', imagePartage: 'qui-portrait-784.webp' };

export default (c) => {
  const img = (nom) => c.donnees.images[nom] || {};
  return html`
<section class="qui-tete" id="debut" data-page-ouverture>
  <div class="conteneur qui-tete-grille">
    <div class="qui-tete-texte">
      <h1 class="qui-titre"><span class="mot-ouverture qui-mot">${c.t('qui.titre1')}</span> <span class="mot-ouverture qui-mot">${c.t('qui.titre2')}</span></h1>
      <p class="qui-intro masque-ecran-bas">${c.t('qui.texte')}</p>
      <p class="qui-actions"><a class="bouton" href="mailto:${c.site.contact.email}" data-action-principale>${c.t('qui.action')}</a><span class="qui-info" data-info-cle>${c.t('qui.info')}</span></p>
    </div>
    <div class="qui-portrait">
      ${c.media({ nom: 'qui-portrait', alt: c.s('qui.alt'), cadrage: img('qui-portrait').cadrage, priorite: true, sizes: '(max-width: 760px) 80vw, 36vw', ratio: '4 / 5', classe: 'qui-portrait-media', attrs: 'data-iris-centre data-fx="parallaxe"' })}
      <p class="qui-tampon" aria-hidden="true"><span data-effet="tampon-2024">${c.t('qui.tampon')}</span></p>
    </div>
  </div>
</section>

<section class="qui-parcours conteneur" id="parcours">
  <h2 data-anime="lignes">${c.t('qui.parcoursTitre')}</h2>
  <div class="sentier">
    <svg class="sentier-trace" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true" data-fx="trace" data-effet="sentier"><path d="M20 0 C 36 120, 4 220, 20 340 S 36 560, 20 680 S 4 880, 20 1000" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
    <ol class="sentier-etapes">
      ${[1, 2, 3, 4, 5, 6].map((i) => html`<li class="etape" data-anime>
        <span class="empreinte" aria-hidden="true"></span>
        <p class="etape-quand">${c.t(`qui.e${i}a`)}</p>
        <p class="etape-quoi">${c.t(`qui.e${i}`)}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="qui-valeurs" id="valeurs">
  <div class="conteneur qui-valeurs-grille">
    <div>
      <h2 data-anime="lignes">${c.t('qui.valeursTitre')}</h2>
      <p data-anime="mots">${c.t('qui.valeursTexte')}</p>
      <ul class="valeurs" data-anime="cascade">
        ${[1, 2, 3].map((i) => html`<li><h3>${c.t(`qui.v${i}`)}</h3><p>${c.t(`qui.v${i}t`)}</p></li>`)}
      </ul>
    </div>
    ${c.media({ nom: 'grok/carnet-herbier', alt: c.s('qui.carnetAlt'), sizes: '(max-width: 760px) 90vw, 36vw', ratio: '4 / 5', classe: 'qui-carnet', attrs: 'data-fx="vitesse"' })}
  </div>
</section>

<section class="qui-citations fond-sapin" id="citations">
  <div class="conteneur">
    <h2 class="surtitre-clair" data-anime="lignes">${c.t('qui.citationsTitre')}</h2>
    <div class="citations">
      ${[1, 2].map((i) => html`<figure class="citation"><blockquote><p data-anime="mots">${c.t(`qui.c${i}`)}</p></blockquote><figcaption>${c.t(`qui.c${i}a`)}</figcaption></figure>`)}
    </div>
    <svg class="citations-feuilles" viewBox="0 0 600 120" aria-hidden="true" data-effet="feuilles-vent"><g class="fv fv-1"><path d="M60 60 C 80 30, 120 30, 130 60 C 110 84, 80 86, 60 60Z" fill="#E07A3F"/></g><g class="fv fv-2"><path d="M300 50 C 318 24, 352 26, 360 52 C 342 74, 316 74, 300 50Z" fill="#D9B24C"/></g><g class="fv fv-3"><path d="M500 70 C 520 40, 560 42, 568 70 C 548 94, 520 94, 500 70Z" fill="#9C4A22"/></g></svg>
  </div>
</section>

<section class="qui-bientot conteneur" id="bientot">
  <div class="bientot-grille">
    <div>
      <h2 data-anime="lignes">${c.t('qui.bientotTitre')}</h2>
      <p>${c.t('qui.bientotTexte')}</p>
      <ul class="bientot-liste" data-anime="cascade">${[1, 2, 3].map((i) => html`<li>${c.t(`qui.b${i}`)}</li>`)}</ul>
      <p class="bientot-chiens">${c.t('qui.chiensTexte')}</p>
      <figure class="citation citation--petite"><blockquote><p>${c.t('qui.c3')}</p></blockquote><figcaption>${c.t('qui.c3a')}</figcaption></figure>
    </div>
    <div class="bientot-photo">
      ${c.media({ nom: 'chien-sentier', alt: c.s('qui.chienAlt'), cadrage: img('chien-sentier').cadrage, sizes: '(max-width: 760px) 90vw, 36vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
      <span class="pattes" aria-hidden="true" data-effet="pattes"><i></i><i></i><i></i><i></i></span>
    </div>
  </div>
</section>

<section class="qui-fin conteneur" id="fin">
  <div class="carte-fin">
    <h2 data-anime="lignes">${c.t('qui.finTitre')}</h2>
    <p>${c.t('qui.finTexte')}</p>
    <p class="fin-actions">${c.lien('inscription', { params: 'formule=rencontre', classe: 'bouton', texte: c.t('qui.finAction') })}<a class="bouton bouton--contour" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
  </div>
</section>
`;
};
