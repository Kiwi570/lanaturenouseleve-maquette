/* Accueil de La Nature Nous Élève. Le moment (data-moment) est l'ouverture même : la météo réelle de Metzeral
   tombe sur la vraie photo du temps qu'il fait, et la carte dit ce que feraient les enfants cet après-midi. */
import { html, brut } from '../../outils/gabarit.mjs';
import { icone } from '../gabarits/icones.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'meteo-neige-1280.webp' };

const TEMPS = ['soleil', 'nuages', 'pluie', 'neige', 'gel'];
const RATIOS = ['4 / 5', '1 / 1', '3 / 4', '1 / 1', '3 / 4', '4 / 5', '3 / 4', '4 / 5', '1 / 1'];
const GESTES = [
  ['hauteur', 'geste-hauteur'], ['cabane', 'geste-cabane'], ['bricoler', 'geste-bricoler'],
  ['orienter', 'geste-orienter'], ['marcher', 'geste-marcher'], ['trouver', 'geste-trouver'],
  ['observer', 'geste-observer'], ['jouer', 'geste-jouer'], ['feu', 'geste-feu'],
];

export default (c) => {
  const img = (nom) => c.donnees.images[nom] || {};
  const compte = (g) => Object.values(c.donnees.gestes || {}).filter((x) => x === g).length;
  return html`
<section class="meteo ecran fond-nuit" id="debut" data-moment data-meteo data-temps="soleil" aria-labelledby="meteo-titre">
  <div class="meteo-photos" data-effet="meteo-respire">
    ${TEMPS.map((t) => html`<div class="meteo-photo" data-temps-photo="${t}">${c.media({ nom: `meteo-${t}`, alt: img(`meteo-${t}`).alt, cadrage: img(`meteo-${t}`).cadrage, cadrageMobile: img(`meteo-${t}`).mobile?.cadrage, sizes: '100vw' })}</div>`)}
  </div>
  <canvas class="meteo-toile" data-meteo-toile aria-hidden="true" data-audit-ignorer></canvas>
  <div class="meteo-cadre">
    <div class="meteo-texte">
      <h1 class="meteo-titre" id="meteo-titre" data-iris-centre><span class="meteo-ligne">${c.t('meteo.titre1')}</span> <span class="meteo-ligne">${c.t('meteo.titre2')}</span></h1>
      <p class="meteo-intro masque-ecran-bas">${c.t('meteo.texte')}</p>
      <p class="meteo-actions">
        ${c.lien('inscription', { params: 'formule=apres-midi', classe: 'bouton', texte: c.t('meteo.action'), attrs: 'data-action-principale' })}
        <span class="meteo-info" data-info-cle>${c.t('meteo.info')}</span>
      </p>
    </div>
    <div class="meteo-carte" role="group" aria-label="${c.s('meteo.region')}" data-effet="meteo-carte">
      <p class="meteo-lieu"><span class="meteo-point" aria-hidden="true"></span><span data-meteo-lieu>${c.t('meteo.carteTitre')}</span></p>
      <p class="meteo-releve"><span class="meteo-ico" aria-hidden="true">${TEMPS.map((t) => html`<span data-ico="${t}">${icone(t)}</span>`)}</span><b data-meteo-temp></b><span data-meteo-ciel>${c.t('meteo.attente')}</span></p>
      <p class="meteo-auj">${c.t('meteo.aujourdhui')}</p>
      <p class="meteo-fait" data-meteo-fait aria-live="polite">${c.t('meteo.faitSoleil')}</p>
      <p class="meteo-regle masque-ecran-tres-bas">${c.t('meteo.regle')}</p>
      <div class="meteo-choix" role="group" aria-label="${c.s('meteo.essayer')}">
        <span class="meteo-essayer">${c.t('meteo.essayer')}</span>
        <span class="meteo-boutons">${TEMPS.map((t) => html`<button type="button" class="meteo-bouton" data-meteo-choix="${t}" aria-pressed="false">${icone(t)}<span>${c.t(`meteo.${t}`)}</span></button>`)}</span>
        <button type="button" class="meteo-bouton meteo-maintenant" data-meteo-maintenant hidden>${c.t('meteo.maintenant')}</button>
      </div>
    </div>
  </div>
  <svg class="meteo-crete" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" data-audit-ignorer><path d="M0 90 L0 52 L110 30 L210 50 L330 18 L460 46 L590 22 L720 52 L860 24 L990 48 L1110 14 L1240 42 L1350 28 L1440 44 L1440 90Z"/></svg>
  <template data-meteo-textes>${brut(JSON.stringify(Object.fromEntries(['faitSoleil', 'faitNuages', 'faitPluie', 'faitNeige', 'faitGel', 'repli', 'carteTitre', 'soleil', 'nuages', 'pluie', 'neige', 'gel'].map((k) => [k, c.s(`meteo.${k}`)]))).replace(/</g, '\\u003c'))}</template>
  <script>${brut(`(function(){var s=document.currentScript.closest('[data-meteo]'),m=new Date().getMonth(),q=(location.search.match(/[?&]meteo=(\\w+)/)||[])[1],t=['soleil','nuages','pluie','neige','gel'].indexOf(q)>-1?q:(m<2||m===11?'neige':m<8?'soleil':'nuages');s.setAttribute('data-temps',t);var i=s.querySelector('[data-temps-photo="'+t+'"] img');if(i){i.loading='eager';i.setAttribute('fetchpriority','high');i.decoding='sync';}try{var T=JSON.parse(s.querySelector('[data-meteo-textes]').innerHTML),F={soleil:T.faitSoleil,nuages:T.faitNuages,pluie:T.faitPluie,neige:T.faitNeige,gel:T.faitGel},a=m<2||m===11?"d\u2019hiver":m<5?"de printemps":m<8?"d\u2019\u00e9t\u00e9":"d\u2019automne";s.querySelector('[data-meteo-fait]').textContent=F[t];s.querySelector('[data-meteo-ciel]').textContent=q?T.repli:T.repli+' '+a;[].forEach.call(s.querySelectorAll('[data-meteo-choix]'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-meteo-choix')===t));});}catch(e){}})();`)}</script>
</section>

<section class="gestes conteneur" id="gestes">
  <div class="gestes-tete">
    <h2 data-anime="lignes">${c.t('gestes.titre')}</h2>
    <svg class="gestes-trait" viewBox="0 0 420 40" aria-hidden="true" data-fx="trace" data-effet="trait-crayon"><path d="M4 26 C 70 8, 140 34, 210 20 S 340 6, 414 24" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>
    <p data-anime="mots">${c.t('gestes.texte')}</p>
  </div>
  <ul class="gestes-grille" data-anime="cascade" data-galerie tabindex="0" aria-label="${c.s('gestes.titre')}">
    ${GESTES.map(([g, nom], i) => html`<li class="geste">
      <a href="${c.url('photos', '', `geste=${g}`)}" data-libelle="${c.libelle('photos')}" class="geste-lien">
        ${c.media({ nom, alt: img(nom).alt, cadrage: img(nom).cadrage, sizes: '(max-width: 760px) 50vw, 30vw', ratio: RATIOS[i], classe: 'geste-media' })}
        <span class="geste-pied"><span class="geste-nom">${c.t(`gestes.${g}`)}</span><span class="geste-n">${compte(g)} ${c.t('gestes.photos')}</span></span>
      </a>
    </li>`)}
  </ul>
</section>

<section class="formules" id="formules">
  <div class="conteneur formules-grille">
    <div class="formules-tete">
      <h2 data-anime="lignes">${c.t('formules.titre')}</h2>
      <p data-anime="mots">${c.t('formules.texte')}</p>
      <div class="comprend" data-effet="coches">
        <h3>${c.t('formules.comprendTitre')}</h3>
        <p>${c.t('formules.comprend')}</p>
        <p class="comprend-reduc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13 L10 19 L20 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>${c.t('formules.reduction')}</p>
      </div>
    </div>
    <ul class="formules-liste" data-anime="cascade">
      <li class="formule formule--forte">
        <h3>${c.t('formules.apresMidi')}</h3><p class="formule-duree">${c.t('formules.apresMidiDuree')}</p>
        <p class="formule-prix" data-prix><span data-compteur="25">25</span>&nbsp;€</p>
        <p>${c.t('formules.apresMidiTexte')}</p>
        ${c.lien('inscription', { params: 'formule=apres-midi', classe: 'bouton', texte: c.t('formules.choisir') })}
      </li>
      <li class="formule">
        <h3>${c.t('formules.journee')}</h3><p class="formule-duree">${c.t('formules.journeeDuree')}</p>
        <p class="formule-prix" data-prix><span data-compteur="50">50</span>&nbsp;€</p>
        <p>${c.t('formules.journeeTexte')}</p>
        ${c.lien('inscription', { params: 'formule=journee', classe: 'bouton bouton--contour', texte: c.t('formules.choisir') })}
      </li>
      <li class="formule">
        <h3>${c.t('formules.rencontre')}</h3><p class="formule-duree">${c.t('formules.rencontreDuree')}</p>
        <p class="formule-prix formule-prix--mot" data-prix>${c.t('formules.gratuit')}</p>
        <p>${c.t('formules.rencontreTexte')}</p>
        ${c.lien('inscription', { params: 'formule=rencontre', classe: 'bouton bouton--contour', texte: c.t('formules.choisir') })}
      </li>
      <li class="formule">
        <h3>${c.t('formules.apresEcole')}</h3><p class="formule-duree">${c.t('formules.apresEcoleDuree')}</p>
        <p class="formule-prix formule-prix--mot" data-prix>${c.t('formules.surDemande')}</p>
        ${c.lien('inscription', { params: 'formule=apres-ecole', classe: 'bouton bouton--contour', texte: c.t('formules.choisir') })}
      </li>
    </ul>
  </div>
</section>

<section class="elise" id="elise">
  <div class="conteneur elise-grille">
    <div class="elise-photo">
      ${c.media({ nom: 'elise-portrait', alt: c.s('elise.alt'), cadrage: img('elise-portrait').cadrage, sizes: '(max-width: 760px) 90vw, 40vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
      <p class="elise-signature" aria-hidden="true"><span data-effet="signature">Élise</span></p>
    </div>
    <div class="elise-texte">
      <p class="surtitre">${c.t('elise.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('elise.titre')}</h2>
      <p data-anime="mots">${c.t('elise.texte')}</p>
      <ol class="elise-formations" data-anime="cascade">
        ${[1, 2, 3, 4].map((i) => html`<li><span class="elise-annee">${c.t(`elise.f${i}a`)}</span><span>${c.t(`elise.f${i}`)}</span></li>`)}
      </ol>
      <p>${c.lien('qui-suis-je', { classe: 'lien-fleche', texte: c.t('elise.lien') })}</p>
    </div>
  </div>
</section>

<section class="paroles" id="paroles">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('paroles.titre')}</h2>
    <p data-anime="mots">${c.t('paroles.texte')}</p>
  </div>
  ${[[1, 2, 3], [4, 5, 6]].map((rang, r) => html`<div class="paroles-fil">
    <svg class="paroles-corde" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" data-fx="trace" data-effet="corde"><path d="M0 14 Q 600 ${r ? 58 : 70} 1200 14" fill="none" stroke="currentColor" stroke-width="3"/></svg>
    <ul class="paroles-liste" data-galerie data-effet="notes-pincees" tabindex="0" aria-label="${c.s('paroles.titre')} ${r + 1}">
      ${rang.map((i) => html`<li class="parole parole--${i % 3}" style="--i:${i}"><span class="pince" aria-hidden="true"></span><blockquote><p>${c.t(`paroles.p${i}`)}</p></blockquote><p class="parole-signe">${c.t(i === 6 ? 'paroles.signeEnfant' : 'paroles.signe')}</p></li>`)}
    </ul>
  </div>`)}
</section>

<section class="ecoles" id="ecoles">
  <div class="conteneur ecoles-grille">
    <div>
      <h2 data-anime="lignes">${c.t('ecoles.titre')}</h2>
      <p data-anime="mots">${c.t('ecoles.texte')}</p>
      ${c.media({ nom: 'ecole-dehors', alt: img('ecole-dehors').alt, cadrage: img('ecole-dehors').cadrage, sizes: '(max-width: 760px) 90vw, 30vw', ratio: '4 / 5', classe: 'ecoles-media', attrs: 'data-fx="parallaxe"' })}
    </div>
    <ul class="ecoles-liste" data-anime="cascade">
      <li><h3>${c.t('ecoles.dehors')}</h3><p class="ecoles-duree">${c.t('ecoles.dehorsDuree')}</p><p class="ecoles-prix" data-prix>150&nbsp;€</p><p>${c.t('ecoles.dehorsTexte')}</p>${c.lien('inscription', { params: 'formule=ecole-dehors', classe: 'lien-fleche', texte: c.t('ecoles.demander') })}</li>
      <li><h3>${c.t('ecoles.foret')}</h3><p class="ecoles-duree">${c.t('ecoles.foretDuree')}</p><p class="ecoles-prix" data-prix>290&nbsp;€</p><p>${c.t('ecoles.foretTexte')}</p>${c.lien('inscription', { params: 'formule=classe-foret', classe: 'lien-fleche', texte: c.t('ecoles.demander') })}</li>
      <li><h3>${c.t('ecoles.cours')}</h3><p class="ecoles-duree">${c.t('ecoles.coursDuree')}</p><p class="ecoles-prix" data-prix><small>${c.t('ecoles.aPartir')}</small> 25&nbsp;€</p><p>${c.t('ecoles.coursTexte')}</p>${c.lien('inscription', { params: 'formule=cours', classe: 'lien-fleche', texte: c.t('ecoles.demander') })}</li>
    </ul>
  </div>
</section>

<section class="cadeau" id="cadeau">
  <div class="conteneur cadeau-grille">
    <div class="cadeau-scene">
      <div class="enveloppe-dos" aria-hidden="true"></div>
      <div class="cadeau-carte" data-effet="enveloppe">${c.media({ nom: 'carte-cadeau', alt: c.s('cadeau.alt'), sizes: '(max-width: 760px) 80vw, 36vw', classe: 'cadeau-media' })}</div>
      <div class="enveloppe-devant" aria-hidden="true"></div>
    </div>
    <div class="cadeau-texte">
      <h2 data-anime="lignes">${c.t('cadeau.titre')}</h2>
      <p data-anime="mots">${c.t('cadeau.texte')}</p>
      <p>${c.lien('inscription', { params: 'formule=carte-cadeau', classe: 'bouton', texte: c.t('cadeau.action') })}</p>
    </div>
  </div>
</section>

<section class="pratique conteneur" id="pratique">
  <div class="pratique-texte">
    <h2 data-anime="lignes">${c.t('pratique.titre')}</h2>
    <dl class="pratique-liste" data-anime="cascade">
      ${['lieu', 'groupe', 'arrivee', 'paiement'].map((k) => html`<div><dt>${c.t(`pratique.${k}`)}</dt><dd>${c.t(`pratique.${k}Texte`)}</dd></div>`)}
    </dl>
  </div>
  <figure class="vallee" data-visuel>
    <svg viewBox="0 0 600 420" role="img" aria-label="${c.s('pratique.carteAlt')}">
      <path class="vallee-fond" d="M0 420 V250 L70 170 L130 210 L200 120 L270 180 L340 90 L420 160 L490 110 L600 190 V420Z"/>
      <path class="vallee-milieu" d="M0 420 V300 L90 240 L170 280 L250 220 L330 270 L410 230 L500 270 L600 240 V420Z"/>
      <path class="vallee-riviere" d="M40 400 C 140 360, 200 380, 280 340 S 420 300, 560 290" fill="none"/>
      <g class="vallee-sapins">${[[60, 330], [110, 350], [470, 320], [520, 340], [560, 316], [150, 312]].map(([x, y]) => html`<path d="M${x} ${y} l12 -30 l12 30z"/>`)}</g>
      <g class="vallee-ondes" transform="translate(250 335)"><circle class="onde onde-1" r="14" data-effet="onde-carte"/><circle class="onde onde-2" r="14"/><circle class="vallee-point" r="8"/></g>
      <g transform="translate(250 335)"><text class="vallee-nom" x="16" y="-14">Metzeral</text></g>
      <g transform="translate(520 300)"><circle class="vallee-ville" r="5"/><text class="vallee-nom vallee-nom--petit" x="-12" y="-12" text-anchor="end">Munster</text></g>
    </svg>
  </figure>
</section>

<section class="fin fond-nuit" id="fin">
  <div class="conteneur fin-grille">
    <div class="fin-photo">
      ${c.media({ nom: 'groupe-chiens', alt: c.s('fin.alt'), cadrage: img('groupe-chiens').cadrage, sizes: '(max-width: 760px) 100vw, 55vw', ratio: '4 / 3', classe: 'fin-media', attrs: 'data-fx="parallaxe"' })}
      <span class="macaron" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="macaron-cercle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs><g class="macaron-texte" data-effet="macaron"><text><textPath href="#macaron-cercle">${c.t('fin.macaron')}</textPath></text></g></svg><b>${c.t('fin.macaronCentre')}</b></span>
    </div>
    <div class="fin-texte">
      <h2 data-anime="lignes">${c.t('fin.titre')}</h2>
      <p data-anime="mots">${c.t('fin.texte')}</p>
      <p class="fin-actions">${c.lien('inscription', { params: 'formule=rencontre', classe: 'bouton', texte: c.t('fin.action') })}<a class="bouton bouton--contour" href="mailto:${c.site.contact.email}">${c.t('fin.action2')}</a></p>
    </div>
  </div>
</section>
`;
};
