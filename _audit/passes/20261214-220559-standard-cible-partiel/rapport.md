# Rapport d’audit

Projet : `lanaturenouseleve-maquette` · 14/12/2026 22:07:40 · 2 min · 2 page(s) · audit standard ciblé sur /,/photos (étapes : fichiers, mesures, mouvement)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261214-220559-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (22), balayage (2), mouvement (4), effets du plan (9), souris immobile (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-212945-standard | standard | toutes | toutes | 16 | 20 | 1 | échecs |
| 20261214-214855-standard | standard | toutes | toutes | 1 | 15 | 1 | échecs |
| **20261214-220559-standard-cible-partiel** (celle-ci) | standard | /,/photos | fichiers, mesures, mouvement | 0 | 4 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `inscription.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (2)

- **section sans visuel** — `/` — section#formules « Un après-midi ou une journée Pour les enfants de 6 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/photos` — section#fin « Envie d'y être ? Après-midi, 14 h – 18 h 25 € Par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/photos` — span — compte-photos : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 27 min de travail pour 60 min de budget, 20 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /photos.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /photos 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /photos 390×844 : 3 section(s) sur 3 bougent au défilement

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
