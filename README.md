# OrderPilot — site vitrine

Site statique (HTML / CSS / JS), sans installation ni compilation.

## Structure

```
index.html              Accueil
fonctionnalites.html    Page Fonctionnalités
a-propos.html           Page À propos
demonstration.html      Formulaire « Demander une démonstration »
contact.html            Formulaire de contact
css/style.css           Tout le style (sommaire en haut du fichier)
js/script.js            Menu mobile + formulaires
images/favicon.png      Icône de l'onglet
```

## Ouvrir dans VS Code

Installer l'extension **Live Server**, puis clic droit sur `index.html` > *Open with Live Server*.

## Publier sur GitHub Pages

1. Mettre le contenu de ce dossier à la racine d'un dépôt GitHub.
2. Dépôt > *Settings* > *Pages* > *Deploy from a branch* > branche `main`, dossier `/ (root)`.
3. Le site est en ligne à l'adresse `https://<pseudo>.github.io/<nom-du-depot>/`.

## À savoir

- L'en-tête et le pied de page sont répétés dans chaque page HTML : une modification de menu se fait dans les 5 fichiers.
- Les pages contiennent `<meta name="robots" content="noindex, nofollow">` (repris du projet d'origine) : à retirer le jour où le site doit apparaître sur Google.

## Photos à ajouter (dossier `images/`)

Les emplacements existent déjà. Tant que le fichier est absent, le fond texturé s'affiche à la place.

| Fichier | Où | Contenu conseillé |
| --- | --- | --- |
| `cuisine-hero.jpg` (1200×900) | Accueil, bloc principal | Cuisine contemporaine aménagée |
| `showroom.jpg` (900×860) | Accueil, section « À propos » | Concepteur-vendeur avec un dossier de commande, en showroom |

Utiliser des photos dont tu détiens les droits ou issues de banques libres de droits (Unsplash, Pexels), les compresser (moins de 200 Ko) et ajuster le texte `alt` dans `index.html` si besoin.
