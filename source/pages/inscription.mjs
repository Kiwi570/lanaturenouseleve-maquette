/* Inscription : ouverture scindée inversée, demande en quatre étapes avec récapitulatif chiffré à côté,
   puis contact direct et croquis de la vallée. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'inscription', fichier: 'inscription', imagePartage: 'inscription-ouverture-1280.webp' };

const FORMULES = [
  ['apres-midi', 25, 'enfant'], ['journee', 50, 'enfant'], ['rencontre', 0, 'gratuit'], ['apres-ecole', null, 'demande'],
  ['carte-cadeau', 25, 'carte'], ['ecole-dehors', 150, 'classe'], ['classe-foret', 290, 'classe'], ['cours', null, 'demande'],
];

export default (c) => {
  const img = (nom) => c.donnees.images[nom] || {};
  return html`
<section class="ins-tete" id="debut" data-page-ouverture>
  ${c.media({ nom: 'inscription-ouverture', alt: c.s('inscription.alt'), cadrage: img('inscription-ouverture').cadrage, cadrageMobile: img('inscription-ouverture').mobile?.cadrage, priorite: true, sizes: '(max-width: 760px) 100vw, 45vw', classe: 'ins-media', attrs: 'data-iris-centre data-fx="parallaxe"' })}
  <div class="ins-tete-texte">
    <h1 class="ins-titre"><span class="mot-ouverture ins-mot">${c.t('inscription.titre1')}</span> <span class="mot-ouverture ins-mot">${c.t('inscription.titre2')}</span></h1>
    <p class="masque-ecran-bas">${c.t('inscription.texte')}</p>
    <p class="ins-actions"><a class="bouton" href="#demande" data-action-principale>${c.t('inscription.action')}</a></p>
    <p class="ins-info" data-info-cle>${c.t('inscription.info')}</p>
  </div>
</section>

<section class="ins-demande" id="demande">
  <div class="conteneur ins-grille">
    <div class="ins-form-zone">
      <h2 data-anime="lignes">${c.t('inscription.formTitre')}</h2>
      <p>${c.t('inscription.etapes')}</p>
      <div class="ins-progres-zone" aria-hidden="true"><div class="ins-progres"><span data-effet="progres-etapes"></span></div><svg class="envol" viewBox="0 0 80 80" aria-hidden="true" data-effet="envol-feuille"><path d="M40 6 C 64 18, 70 46, 40 74 C 10 46, 16 18, 40 6 Z" fill="#E07A3F"/><path d="M40 12 V 70" stroke="#9C4A22" stroke-width="3"/></svg></div>
      <p class="ins-etape-lue" data-etape-lue aria-live="polite"></p>
      <form class="ins-form" data-formulaire data-etapes novalidate>
        <fieldset class="ins-etape" data-etape="1">
          <legend>${c.t('inscription.e1')}</legend>
          <div class="ins-choix">
            ${FORMULES.map(([k, prix, type], i) => html`<label class="ins-option"><input type="radio" name="formule" value="${k}" data-prix="${prix ?? ''}" data-type="${type}" required${brut(i === 0 ? ' checked' : '')}><span>${c.t(`inscription.f-${k}`)}</span></label>`)}
          </div>
        </fieldset>
        <fieldset class="ins-etape" data-etape="2">
          <legend>${c.t('inscription.e2')}</legend>
          <div class="champ"><label for="nombre">${c.t('inscription.nombre')}</label><input id="nombre" name="nombre" type="number" min="1" max="10" value="1" inputmode="numeric" required></div>
          <div class="champ"><label for="ages">${c.t('inscription.ages')}</label><input id="ages" name="ages" type="text" placeholder="${c.s('inscription.agesAide')}"></div>
        </fieldset>
        <fieldset class="ins-etape" data-etape="3">
          <legend>${c.t('inscription.e3')}</legend>
          <div class="champ"><label for="date">${c.t('inscription.date')}</label><input id="date" name="date" type="date"><p class="champ-aide">${c.t('inscription.dateAide')}</p></div>
          <div class="champ"><label for="message">${c.t('inscription.message')}</label><textarea id="message" name="message" rows="3"></textarea></div>
        </fieldset>
        <fieldset class="ins-etape" data-etape="4">
          <legend>${c.t('inscription.e4')}</legend>
          <div class="champs-2">
            <div class="champ"><label for="prenom">${c.t('inscription.prenom')}</label><input id="prenom" name="prenom" autocomplete="given-name" required></div>
            <div class="champ"><label for="nomfamille">${c.t('inscription.nom')}</label><input id="nomfamille" name="nomfamille" autocomplete="family-name" required></div>
          </div>
          <div class="champ"><label for="email">${c.t('inscription.email')}</label><input id="email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="telephone">${c.t('inscription.telephone')}</label><input id="telephone" name="telephone" type="tel" autocomplete="tel"></div>
          <p class="ins-rgpd">${c.t('inscription.rgpd')}</p>
        </fieldset>
        <div class="ins-nav">
          <button type="button" class="bouton bouton--contour" data-etape-prec hidden>${c.t('inscription.precedent')}</button>
          <button type="button" class="bouton" data-etape-suiv hidden>${c.t('inscription.suivant')}</button>
          <button type="submit" class="bouton" data-etape-envoi>${c.t('inscription.envoyer')}</button>
        </div>
        <p class="ins-message" data-message-envoi data-texte="${c.s('inscription.simule')}" aria-live="polite"></p>
      </form>
      <div class="ins-merci" data-merci hidden tabindex="-1">
        <svg class="merci-soleil" viewBox="0 0 64 64" aria-hidden="true" data-effet="merci-soleil"><g class="merci-rayons" stroke="#E07A3F" stroke-width="4" stroke-linecap="round"><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6"/></g><circle cx="32" cy="32" r="11" fill="#E07A3F"/></svg>
        <h3>${c.t('inscription.ok')}</h3>
        <p class="ins-merci-resume" data-merci-resume></p>
        <p>${c.t('inscription.merciTexte')}</p>
        <button type="button" class="bouton bouton--contour" data-recommencer>${c.t('inscription.recommencer')}</button>
      </div>
    </div>
    <aside class="ins-recap" aria-label="${c.s('inscription.recap')}">
      <h3>${c.t('inscription.recap')}</h3>
      <p class="ins-recap-formule" data-recap-formule>${c.t('inscription.f-apres-midi')}</p>
      <p class="ins-recap-detail" data-recap-detail>1 × 25 €</p>
      <p class="ins-recap-reduc" data-recap-reduc hidden>${c.t('inscription.reduction')} : −10 %</p>
      <p class="ins-total"><span>${c.t('inscription.total')}</span><b data-recap-total data-prix>25 €</b></p>
      <p class="ins-simule">${c.t('inscription.simule')}</p>
      <template data-recap-textes>${brut(JSON.stringify({ gratuit: c.s('inscription.gratuit'), demande: c.s('inscription.surDemande'), reduction: c.s('inscription.reduction'), dateConvenir: c.s('inscription.dateConvenir'), enfant: c.s('inscription.enfant'), enfants: c.s('inscription.enfants') }))}</template>
    </aside>
  </div>
</section>

<section class="ins-contact" id="contact">
  <div class="conteneur ins-contact-grille">
    <div>
      <h2 data-anime="lignes">${c.t('inscription.contactTitre')}</h2>
      <p>${c.t('inscription.contactTexte')}</p>
      <p class="ins-mail"><a href="mailto:${c.site.contact.email}">contact@<wbr>lanaturenouseleve.fr</a></p>
      <h3>${c.t('inscription.lieuTitre')}</h3>
      <p>${c.t('inscription.lieuTexte')}</p>
      <p class="ins-reseaux"><span>${c.t('inscription.reseaux')}</span><a href="${c.site.contact.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${c.site.contact.linkedin}" target="_blank" rel="noopener">LinkedIn</a></p>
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
  </div>
</section>
`;
};
