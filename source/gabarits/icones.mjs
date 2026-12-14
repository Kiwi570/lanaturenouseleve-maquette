/* Pictogrammes du temps qu'il fait, dessinés en SVG (24 × 24), décoratifs. */
import { brut } from '../../outils/gabarit.mjs';

const s = (corps) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${corps}</svg>`;
export const ICONES = {
  soleil: s('<g class="ico-rayons" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></g><circle cx="12" cy="12" r="4.4" fill="currentColor"/>'),
  nuages: s('<path class="ico-nuage" d="M7.5 18.5h9.6a4 4 0 0 0 .4-8 5.6 5.6 0 0 0-10.8 1.6A3.3 3.3 0 0 0 7.5 18.5z" fill="currentColor"/>'),
  pluie: s('<path d="M7.5 14h9.6a3.6 3.6 0 0 0 .4-7.2 5.2 5.2 0 0 0-10 1.5A2.9 2.9 0 0 0 7.5 14z" fill="currentColor"/><g class="ico-gouttes" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8.5 17l-1 3M12.5 17l-1 3M16.5 17l-1 3"/></g>'),
  neige: s('<path d="M7.5 14h9.6a3.6 3.6 0 0 0 .4-7.2 5.2 5.2 0 0 0-10 1.5A2.9 2.9 0 0 0 7.5 14z" fill="currentColor"/><g class="ico-flocons" fill="currentColor"><circle cx="8.5" cy="18.5" r="1.3"/><circle cx="12.5" cy="20.5" r="1.3"/><circle cx="16" cy="18" r="1.3"/></g>'),
  gel: s('<path class="ico-flamme" d="M12 2.8c.6 3-2.6 4.6-2.6 8a2.6 2.6 0 0 0 5.2.4c1.5 1.6 2.4 3.4 2.4 5.2A5 5 0 0 1 12 21.4a5 5 0 0 1-5-5c0-5.2 4.9-7.6 5-13.6z" fill="currentColor"/>'),
};
export const icone = (t) => brut(ICONES[t] || '');

/* Pictogrammes des formules (40 × 40). */
const f = (corps) => `<svg class="ico-formule" viewBox="0 0 40 40" aria-hidden="true" focusable="false">${corps}</svg>`;
export const FORMULES = {
  'apres-midi': f('<path d="M6 28h28" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M11 28a9 9 0 0 1 18 0" fill="#E07A3F"/><g stroke="#E07A3F" stroke-width="2.6" stroke-linecap="round"><path d="M20 10v4M9 16l2.8 2.8M31 16l-2.8 2.8"/></g>'),
  journee: f('<circle cx="20" cy="20" r="7.5" fill="#E07A3F"/><g stroke="#E07A3F" stroke-width="2.6" stroke-linecap="round"><path d="M20 4v5M20 31v5M4 20h5M31 20h5M8.7 8.7l3.5 3.5M27.8 27.8l3.5 3.5M8.7 31.3l3.5-3.5M27.8 12.2l3.5-3.5"/></g>'),
  rencontre: f('<path d="M5 9h20a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H13l-6 5v-5H5a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z" fill="currentColor"/><path d="M31 15h3a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-1v4l-5-4h-8a3 3 0 0 1-3-3" fill="none" stroke="#E07A3F" stroke-width="2.6" stroke-linejoin="round"/>'),
  'apres-ecole': f('<rect x="9" y="11" width="22" height="25" rx="6" fill="currentColor"/><path d="M15 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="13" y="22" width="14" height="8" rx="2" fill="#E07A3F"/>'),
};
export const iconeFormule = (k) => brut(FORMULES[k] || '');
