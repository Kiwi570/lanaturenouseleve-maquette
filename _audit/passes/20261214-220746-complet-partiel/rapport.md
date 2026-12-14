# Rapport d’audit

Projet : `lanaturenouseleve-maquette` · 14/12/2026 22:13:41 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261214-220746-complet-partiel` · version ?v=1
- Échecs : **4**
- À regarder : **8**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-212945-standard | standard | toutes | toutes | 16 | 20 | 1 | échecs |
| 20261214-214855-standard | standard | toutes | toutes | 1 | 15 | 1 | échecs |
| 20261214-220559-standard-cible-partiel | standard | /,/photos | fichiers, mesures, mouvement | 0 | 4 | 0 | complet |
| **20261214-220746-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 4 | 8 | 0 | échecs |

## Échecs

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/` — h1#meteo-titre « jouer et apprendre, naturellement » — haut 373 px, bas 564 px, zone 66–560 px _(1000×560 normal, 1000×560 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/` — div.meteo-cadre:nth-of-type(2) > div.meteo-texte:nth-of-type(1) > p.meteo-actions:nth-of-type(2) > a.bouton « Inscrire mon enfant » _(1000×560 normal, 1000×560 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — div.meteo-cadre:nth-of-type(2) > div.meteo-texte:nth-of-type(1) > p.meteo-actions:nth-of-type(2) > span.meteo-info « Après-midi 14 h – 18 h · 25 € » _(1000×560 normal, 1000×560 sansWebgl)_

### texte coupé (1)

- **texte coupé** — `/qui-suis-je` — section#debut > div.conteneur.qui-tete-haut > h1.qui-titre > span.mot-ouverture.qui-mot:nth-of-type(1) « Élise » — coupé par section#debut « Élise Leclercq Professeure des écoles, biologiste, » _(1440×900 sansJs, 1728×1000 sansJs, 1920×1080 sansJs)_

## À regarder

### section sans visuel (8)

- **section sans visuel** — `/` — section#formules « Un après-midi ou une journée Pour les enfants de 6 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/ateliers` — section#formules « Les formules Pour les enfants de 6 à 11 ans, par g » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/ateliers` — section#fin « Une question avant d'inscrire votre enfant ? Renco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 844×390 sansJs, 768×1024 sansJs, 1024×768 sansJs, +7)_
- **section sans visuel** — `/inscription` — section#demande « Votre demande En quatre étapes : la formule, les e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/photos` — section#fin « Envie d'y être ? Après-midi, 14 h – 18 h 25 € Par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 844×390 sansJs, 768×1024 sansJs, 1024×768 sansJs, +7)_
- **section sans visuel** — `/qui-suis-je` — section#parcours « Un sentier jusqu'à la forêt Enfance Née à Lille, e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/qui-suis-je` — section#citations « Ce qui la guide Si nous voulons la paix, il faudra » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_
- **section sans visuel** — `/qui-suis-je` — section#fin « Une question pour Élise ? Elle répond par e-mail,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /ateliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /inscription : aucune section épinglée ou plein écran.
- Tient dans l'écran /photos : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-suis-je : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/qui-suis-je --seulement=fichiers,mesures
```
