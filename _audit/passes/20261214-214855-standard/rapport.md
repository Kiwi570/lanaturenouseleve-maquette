# Rapport d’audit

Projet : `lanaturenouseleve-maquette` · 14/12/2026 22:05:32 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261214-214855-standard` · version ?v=1
- Échecs : **1**
- À regarder : **15**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (9), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-212945-standard | standard | toutes | toutes | 16 | 20 | 1 | échecs |
| **20261214-214855-standard** (celle-ci) | standard | toutes | toutes | 1 | 15 | 1 | échecs |

## Échecs

### accessibilité (axe) : listitem (1)

- **accessibilité (axe) : listitem** — `/` — .geste--0.geste:nth-child(1) ; .geste--1.geste:nth-child(2) ; .geste--2.geste:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(390×844 normal, 1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `inscription.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/` — section#formules « Un après-midi ou une journée Pour les enfants de 6 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ateliers` — section#formules « Les formules Pour les enfants de 6 à 11 ans, par g » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ateliers` — section#fin « Une question avant d'inscrire votre enfant ? Renco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/inscription` — section#demande « Votre demande En quatre étapes : la formule, les e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/photos` — section#fin « Envie d'y être ? Les après-midi ont lieu de 14 h à » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/qui-suis-je` — section#parcours « Un sentier jusqu'à la forêt Enfance Née à Lille, e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/qui-suis-je` — section#fin « Une question pour Élise ? Elle répond par e-mail,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/qui-suis-je` — section#citations « Ce qui la guide Si nous voulons la paix, il faudra » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 320×568 sansJs)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/ateliers` — à 89 ms (différence 39 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.4 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/ateliers` — écran différent à la même position après rechargement (22.4 %), voir comparaisons/rechargement-ateliers-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 5 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/inscription` — span — progres-etapes : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/photos` — span — compte-photos : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Ouverture / (1366×768) : 2786 ms depuis le premier octet
- Ouverture /ateliers (1366×768) : 2821 ms depuis le premier octet
- Ouverture /inscription (1366×768) : 2754 ms depuis le premier octet
- Ouverture /photos (1366×768) : 2896 ms depuis le premier octet
- film de l'ouverture /photos 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /qui-suis-je (1366×768) : 2764 ms depuis le premier octet
- Ouverture / (390×844) : 2742 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /ateliers (390×844) : 2779 ms depuis le premier octet
- Ouverture /inscription (390×844) : 2779 ms depuis le premier octet
- Ouverture /photos (390×844) : 2774 ms depuis le premier octet
- Ouverture /qui-suis-je (390×844) : 2771 ms depuis le premier octet
- bords de l’écran /photos 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 363 images d’intro, 7 de voile et 133 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /ateliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /inscription : aucune section épinglée ou plein écran.
- Tient dans l'écran /photos : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-suis-je : aucune section épinglée ou plein écran.
- Fluidité /ateliers 1366×768 (molette) : 0 % d'images lentes sur 285, tâche la plus longue 0 ms
- Fluidité /inscription 1366×768 (molette) : 0 % d'images lentes sur 120, tâche la plus longue 0 ms
- Fluidité /photos 1366×768 (molette) : 0 % d'images lentes sur 277, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 1366×768 (molette) : 0 % d'images lentes sur 242, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1413, tâche la plus longue 0 ms
- Fluidité /ateliers 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /inscription 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /photos 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /ateliers 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /inscription 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /photos 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /qui-suis-je 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /ateliers 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /inscription 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /photos 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /qui-suis-je 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.66 s de calcul au chargement (téléphone ralenti).
- Vitesse /ateliers : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /inscription : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /photos : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-suis-je : 0.38 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```
