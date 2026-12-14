# La Nature Nous Élève · maquette v2

Maquette du site des ateliers nature d'Élise Leclercq (Metzeral, vallée de Munster), faite à partir de www.lanaturenouseleve.fr.
Adresse prévue : https://lanaturenouseleve-maquette.vercel.app (non indexée par Google).

## Ce que contient la maquette

- **Accueil** : l'ouverture montre le temps qu'il fait en ce moment à Metzeral (météo réelle, service Open-Meteo) sur la vraie photo qui correspond (soleil, nuages, pluie, neige, grand froid devant la grange) et dit ce que les enfants feraient cet après-midi. Sans réseau, et pendant les tests automatiques, elle joue la saison. `?meteo=pluie` (ou soleil, nuages, neige, gel) dans l'adresse force un temps pour une démonstration. Puis : neuf gestes en photos, formules et prix, Élise, paroles de parents, écoles et cours, carte cadeau, bon à savoir, rendez-vous.
- **Les ateliers** : formules, ce que comprend le prix, derniers ateliers (Toussaint 2026, marqués terminés), écoles, après l'école et cours à domicile, questions des parents.
- **Qui suis-je ?** : parcours, valeurs, citations, ce qui arrive bientôt.
- **Photos** : 38 photos rangées par geste, filtres gardés dans l'adresse (`/photos?geste=cabane`), visionneuse.
- **Inscription** : demande en quatre étapes avec total estimé (10 % de moins dès 3 enfants), simulée : rien n'est envoyé.
- **404** aux couleurs du site.

## Ce que la cliente doit fournir (à compléter)

- Mentions légales : éditeur (nom, statut, coopérative ANTIGONE et COOPENATES), SIRET ou numéro de la coopérative, directrice de publication.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (à vérifier au moment de la mise en ligne).
- Politique de confidentialité (formulaire d'inscription, e-mails).
- Assurance responsabilité civile (nom de l'assureur) si elle souhaite l'afficher.
- **Droit à l'image** : confirmer l'accord écrit des parents pour chaque photo d'enfant publiée.
- Le prochain programme d'ateliers (dates, thèmes, places restantes) : la maquette montre le programme de la Toussaint 2026, marqué « Terminé ».
- Le tarif de l'atelier après l'école et des cours au-delà de « à partir de 25 € ».
- Le montant de la carte cadeau (la carte actuelle dit « un atelier nature de 4 h », la maquette l'estime à 25 €).
- Le règlement des ateliers (le PDF n'a pas pu être récupéré : la FAQ dit qu'il est transmis à l'inscription).
- Un téléphone, si elle veut en afficher un (le site actuel dit « par mail ou téléphone » sans numéro).
- Le lieu exact des ateliers (la maquette dit « Metzeral, lieu donné à l'inscription »).
- Les deux citations de la page « Qui suis-je » du site actuel (Anatole France, Platon), à recopier mot pour mot si elle veut les garder.

## Incohérences relevées sur le site actuel

- Le nom varie : « La Nature Nous » dans les titres de pages, « La Nature Nous Élève » ailleurs.
- Le pied de page renvoie à info@monsite.fr (adresse d'exemple de Wix).
- L'affiche d'octobre dit « 6 à 12 ans, 8 enfants maximum » ; le site dit « 6 à 11 ans, 2 à 10 enfants ». La maquette suit le site.

## Crédits

- Photos : La Nature Nous Élève.
- Trois illustrations générées (outils d'explorateur, carnet d'herbier, boîte à goûter) portent la mention « Illustration générée » : la garder sur le site final.
- Polices : Young Serif, Figtree et Caveat (licence SIL Open Font License).
- Météo : Open-Meteo (open-meteo.com), données gratuites, attribution à ajouter dans les mentions légales.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (le brancher sur un vrai envoi), les mentions « à compléter » du pied de page.
- Garder : la mention « Illustration générée ».

## Modifier la maquette

Les textes sont dans `donnees/textes/fr.json`, les pages dans `source/pages/`, puis `node outils/generer.mjs` régénère les pages HTML. Ne jamais modifier les `.html` à la main.
