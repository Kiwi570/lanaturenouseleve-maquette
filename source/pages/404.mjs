/* Page 404 : on s'est perdu en forêt, la carte à la main. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="page-tete conteneur introuvable" id="debut">
  <div>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime data-info-cle>${c.t('introuvable.texte')}</p>
    <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
  ${c.media({ nom: 'perdu-carte', alt: c.s('introuvable.alt'), cadrage: (c.donnees.images['perdu-carte'] || {}).cadrage, priorite: true, classe: 'page-tete-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-iris-centre data-fx="vitesse"' })}
</section>
`;
