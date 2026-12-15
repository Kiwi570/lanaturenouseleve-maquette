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
  <div class="perdu">
  ${c.media({ nom: 'perdu-carte', alt: c.s('introuvable.alt'), cadrage: (c.donnees.images['perdu-carte'] || {}).cadrage, priorite: true, classe: 'page-tete-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-iris-centre data-fx="vitesse"' })}
  <svg class="boussole boussole--perdue" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#FBFBF8" stroke="#1E3A2F" stroke-width="4"/><g stroke="#1E3A2F" stroke-width="3" stroke-linecap="round"><line x1="60" y1="10" x2="60" y2="20"/><line x1="60" y1="100" x2="60" y2="110"/><line x1="10" y1="60" x2="20" y2="60"/><line x1="100" y1="60" x2="110" y2="60"/></g><g><g class="boussole-aiguille" data-effet="boussole-perdue"><path d="M60 22 L70 60 L60 66 L50 60 Z" fill="#B5431A"/><path d="M60 98 L70 60 L60 54 L50 60 Z" fill="#1E3A2F"/></g></g><circle cx="60" cy="60" r="5" fill="#FBFBF8" stroke="#1E3A2F" stroke-width="2"/></svg>
  </div>
</section>
`;
