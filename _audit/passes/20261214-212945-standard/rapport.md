# Rapport d’audit

Projet : `lanaturenouseleve-maquette` · 14/12/2026 21:46:14 · 16 min · 6 page(s) · audit standard

## Résumé

- Statut : **16 échec(s)**
- Passe : `20261214-212945-standard` · version ?v=1
- Échecs : **16**
- À regarder : **20**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (9), souris immobile (1), vitesse (5), captures (1)

## Échecs

### texte coupé (2)

- **texte coupé** — `/` — div.conteneur.formules-grille > div.formules-tete > div.comprend > h3 « Le prix comprend » — coupé par section#formules « Un après-midi ou une journée Pour les enfants de 6 » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **texte coupé** — `/` — div.conteneur.formules-grille > div.formules-tete > div.comprend > p:nth-of-type(1) « La préparation pédagogique, le matériel, l'assuran » — coupé par section#formules « Un après-midi ou une journée Pour les enfants de 6 » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_

### contraste sur image (1)

- **contraste sur image** — `/` — section#debut > div.meteo-cadre:nth-of-type(2) > div.meteo-texte:nth-of-type(1) > p.meteo-intro.masque-ecran-bas:nth-of-type(1) « Des ateliers en forêt pour les enfants de 6 à 11 a » — 4.24:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### accessibilité (axe) : scrollable-region-focusable (1)

- **accessibilité (axe) : scrollable-region-focusable** — `/` — .paroles-liste — Scrollable region must have keyboard access _(390×844 normal)_

### textes qui se chevauchent (5)

- **textes qui se chevauchent** — `/` — h1#meteo-titre > span.meteo-ligne:nth-of-type(2) « naturellement » — avec section#debut > div.meteo-cadre:nth-of-type(2) > div.meteo-carte:nth-of-type(2) > p.meteo-auj:nth-of-type(3) « Cet après-midi, on ferait : » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/` — h1#meteo-titre > span.meteo-ligne:nth-of-type(2) « naturellement » — avec section#debut > div.meteo-cadre:nth-of-type(2) > div.meteo-carte:nth-of-type(2) > p.meteo-fait:nth-of-type(4) « Sortie dans la neige bien couverts, abri à constru » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/` — h1#meteo-titre > span.meteo-ligne:nth-of-type(2) « naturellement » — avec section#debut > div.meteo-cadre:nth-of-type(2) > div.meteo-carte:nth-of-type(2) > p.meteo-regle.masque-ecran-tres-bas:nth-of-type(5) « Aucun atelier annulé pour la météo : le programme  » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/ateliers` — section#programme > ol.at-tickets.fx-fini > li.ticket:nth-of-type(2) > p:nth-of-type(2) « Land art et bricolage d'automne. » — avec section#programme > ol.at-tickets.fx-fini > li.ticket:nth-of-type(2) > span.tampon « Terminé » _(320×568 normal)_
- **textes qui se chevauchent** — `/ateliers` — section#programme > ol.at-tickets > li.ticket:nth-of-type(2) > p:nth-of-type(2) « Land art et bricolage d'automne. » — avec section#programme > ol.at-tickets > li.ticket:nth-of-type(2) > span.tampon « Terminé » _(320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div > p:nth-of-type(2) > a.bouton « Retour à l'accueil » _(844×390 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div > p:nth-of-type(1) « Cette page n'existe pas ou plus. Le sentier princi » _(844×390 normal)_

### élément recouvert (1)

- **élément recouvert** — `/inscription` — section#demande > div.conteneur.ins-grille > div.ins-form-zone > h2 « Votre demande » — par section#demande > div.conteneur.ins-grille > div.ins-form-zone > svg.envol _(390×844 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/inscription` — b — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_

### image non chargée (1)

- **image non chargée** — `/photos` — main#contenu > div.visionneuse > figure.vis-cadre > img _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### section sans effet au défilement (2)

- **section sans effet au défilement** — `/inscription` — section#debut.ins-tete.ouverte — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_
- **section sans effet au défilement** — `/photos` — section#debut.ph-tete.fond-nuit — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `inscription.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/` — section#formules « Un après-midi ou une journée Pour les enfants de 6 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ateliers` — section#formules « Les formules Pour les enfants de 6 à 11 ans, par g » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/ateliers` — section#fin « Une question avant d'inscrire votre enfant ? Renco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/inscription` — section#demande « Votre demande En quatre étapes : la formule, les e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/photos` — section#fin « Envie d'y être ? Les après-midi ont lieu de 14 h à » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/qui-suis-je` — section#parcours « Un sentier jusqu'à la forêt Enfance Née à Lille, e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/qui-suis-je` — section#fin « Une question pour Élise ? Elle répond par e-mail,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/qui-suis-je` — section#citations « Ce qui la guide Si nous voulons la paix, il faudra » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 320×568 sansJs)_

### contraste sur image (1)

- **contraste sur image** — `/` — h1#meteo-titre > span.meteo-ligne:nth-of-type(1) « jouer et apprendre, » — 2.59:1 sur les 10 % de la photo les moins favorables (minimum 3:1), ombre portée à vérifier _(390×844 normal)_

### photo moyenne affichée en très grand (2)

- **photo moyenne affichée en très grand** — `/404` — section#debut > figure.media.page-tete-media > picture > img « Une carte de randonnée tenue à la main » — perdu-carte (3/5, 41 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/ateliers` — div.conteneur.at-ecoles-grille > figure.media.at-ecoles-media > picture > img « Des enfants jouent dans un pré sous de grands arbr » — ecole-dehors (3/5, 63 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_

### texte de contenu sous 13 px (ordinateur) (3)

- **texte de contenu sous 13 px (ordinateur)** — `/ateliers` — section#prix > div.conteneur.at-comprend-grille > figure.media.at-comprend-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/ateliers` — div.conteneur.at-questions-grille > div.at-gouter:nth-of-type(2) > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/qui-suis-je` — section#valeurs > div.conteneur.qui-valeurs-grille > figure.media.qui-carnet > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.4 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/ateliers` — écran différent à la même position après rechargement (26.8 %), voir comparaisons/rechargement-ateliers-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (3)

- **effet qui ne bouge pas au défilement** — `/inscription` — span — progres-etapes : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/photos` — span — compte-photos : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/qui-suis-je` — svg — sentier : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 27 min de travail pour 60 min de budget, 20 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /ateliers, /inscription, /photos, /qui-suis-je.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2766 ms depuis le premier octet
- Ouverture /ateliers (1366×768) : 2792 ms depuis le premier octet
- Ouverture /inscription (1366×768) : 2738 ms depuis le premier octet
- Ouverture /photos (1366×768) : 2857 ms depuis le premier octet
- Ouverture /qui-suis-je (1366×768) : 2771 ms depuis le premier octet
- Ouverture / (390×844) : 2699 ms depuis le premier octet
- Ouverture /ateliers (390×844) : 2720 ms depuis le premier octet
- Ouverture /inscription (390×844) : 2774 ms depuis le premier octet
- Ouverture /photos (390×844) : 2786 ms depuis le premier octet
- Ouverture /qui-suis-je (390×844) : 2743 ms depuis le premier octet
- Bords de l’écran : 382 images d’intro, 6 de voile et 131 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /ateliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /inscription : aucune section épinglée ou plein écran.
- Tient dans l'écran /photos : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-suis-je : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 413, tâche la plus longue 59 ms
- Fluidité /ateliers 1366×768 (molette) : 0 % d'images lentes sur 296, tâche la plus longue 0 ms
- Fluidité /inscription 1366×768 (molette) : 0 % d'images lentes sur 134, tâche la plus longue 0 ms
- Fluidité /photos 1366×768 (molette) : 0 % d'images lentes sur 281, tâche la plus longue 50 ms
- Fluidité /qui-suis-je 1366×768 (molette) : 0 % d'images lentes sur 230, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1397, tâche la plus longue 0 ms
- Fluidité /ateliers 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /inscription 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /photos 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /ateliers 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /inscription 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement /photos 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement /qui-suis-je 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /ateliers 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /inscription 390×844 : 2 section(s) sur 3 bougent au défilement
- mouvement /photos 390×844 : 2 section(s) sur 3 bougent au défilement
- mouvement /qui-suis-je 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.63 s de calcul au chargement (téléphone ralenti).
- Vitesse /ateliers : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /inscription : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /photos : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-suis-je : 0.26 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/ateliers,/inscription,/photos --seulement=fichiers,mesures,mouvement
```
