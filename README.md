# Opsas - Diaporama accessible en une page défilable, en anglais <i lang="en">One Page Scrollable Accessible Slideshow</i>

Cet outil de diaporama simpliste a été conçu dans le but :

1. d’être accessible aux personnes handicapées facilement ;
2. d’être correctement consultable sur un mobile ;
3. et de ne pas avoir à faire une version alternative accessible d’un diaporama.

Créé humainement par Julie Moynat, [Copsaé](https://www.copsae.fr/).

**Démonstration disponible sur [opsas.copsae.fr](https://opsas.copsae.fr)**

## Explication du fonctionnement

Le fonctionnement est le suivant :

- Il s’agit d’**une page web qu’on fait défiler comme une page web normale : du haut vers le bas.** Il n’y a pas de navigation horizontale avec les flèches gauche/droite du clavier ;
- Le **bouton « Mode présentation » permet simplement d’afficher les sections (diapositives) au minimum à 100% de la hauteur de l’écran** (idéalement à mettre en plein écran). Ce mode est désactivé par défaut afin de permettre une lecture plus aisée en dehors d’une présentation ;
- Par conséquent, lorsqu’on crée un diaporama, on peut mettre plus de contenu que la hauteur de l’écran : **c’est à vous de vérifier, selon la taille de votre écran, que ça rentre comme il faut à l’écran**. Et si ça ne rentre pas dans l’écran que vous devez utiliser, rien n’est perdu : il suffit de faire défiler la page ;
- Le **changement de diapositive se fait donc en faisant défiler la page**. Afin de **bien caler la diapositive à l’écran, un lien vers l’ancre de la diapositive est présent dans l’en-tête de chaque diapositive**. Le titre est rendu cliquable à la souris pour agrandir la zone de clic ;
- On peut donc **faire facilement un lien vers une diapositive** pour l’envoyer à qui on veut quand le diaporama est mis en ligne ;
- Ce diaporama s’adapte très facilement à la taille de l’écran puisqu’il fonctionne comme une page web. Il est donc **conçu pour être <i lang="en">responsive</i>**.

### Note importante

Il faut maîtriser le code HTML pour pouvoir faire des diaporamas avec.

## Fonctionnalités

### Fonctionnalités automatiques construites en JS

Ce diaporama utilise un peu de JavaScript (JS) pour les quelques fonctionnalités disponibles.

- **Le bouton poussoir « Mode présentation »** est ajouté dynamiquement et son état (pressé ou non) est géré automatiquement ;
- Chaque diapositive est une **`section` HTML. Un nom accessible** (`aria-labelledby`) leur est automatiquement attribué. Il ne faut donc pas leur en donner un manuellement ;
- **Chaque diapositive a un identifiant unique attribué automatiquement** afin de pouvoir ajouter, **automatiquement, le lien vers cette ancre dans chaque en-tête de diapositive**, juste après le titre ;
- Chaque diapositive dispose d’un **numéro rapporté au nombre total de diapositives**. Il est ajouté automatiquement dans un pied de section ;
- **Internationalisation (i18n)/gestion multilingue :** le JS embarque des chaînes de caractères pour construire les différents éléments (bouton, lien, numéros de page).
    - Les **chaînes de caractères ont été externalisées dans des fichiers JSON** (répertoire `assets/languages/`) : un par langue, sur deux caractères ;
    - Le bon **fichier de langue est chargé automatiquement en fonction de la langue du document HTML** : si on a `<html lang="en">` ou `<html lang="en-GB">` alors le fichier des chaînes en anglais (`en.json`) est chargé ;
    - Vous pouvez **ajouter d’autres langues** en vous basant sur les autres fichiers JSON existants ;
    - Si le **diaporama est affiché en local, sans serveur, cela ne fonctionne pas** ([contrainte technique](https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/CORS/Errors/CORSRequestNotHttp)) : les chaînes en français sont alors affichées par défaut. Il est possible d’**utiliser [le « Mode local » de Firefox](https://source.firefox.dev/docs/devtools-user/local_mode/index.html) pour simuler un serveur temporaire**.

### Retardement du chargement des images (<i lang="en">Lazy loading</i>)

Un diaporama peut charger beaucoup d’images. Il vaut donc mieux charger les images au fur et à mesure du déroulement de la page. Pour ce faire, utilisez simplement l’attribut HTML natif [`loading="lazy"`](https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/img#loading).

Spécifiez une largeur et une hauteur à vos images (attributs `width` et `height`) afin d’éviter les sauts de contenu lors du chargement des images.

### Bouton dépliant

Dans un diaporama, le couple d’éléments HTML natifs [`details`/`summary`](https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/details) devrait suffire (pour ajouter une description d’image détaillée, par exemple).

Exemple de code :

```html
<details class="slide-details text-small">
    <summary class="slide-details-summary btn-secondary">Description détaillée de l’image Figure 1</summary>

    <div class="slide-details-content">
        <p>Description</p>
    </div><!-- .slide-details-content -->
</details>
```

### Sous-diapositives

Il est possible de faire des sections avec des sous-diapositives. Il suffit d’imbriquer les balises `section` et de gérer correctement les niveaux de titres (section principale avec un `h2` et sous-sections/sous-diapositives avec un `h3`).

Visuellement, cela ne produit pas forcément quelque chose de spécial sauf si vous avez fait un style particulier en CSS mais cela permet surtout d’avoir une hiérarchie de titres pertinente.

(cf. les exemples de code de base de diapositives ci-après)

### Écrire des extraits de code

Pour écrire des extraits de code et faire en sorte qu’ils soient colorés, vous pouvez ajouter dans un dossier `vendors` à la racine :

- Le script d’[Highlight.js](https://highlightjs.org/) en choisissant les langages dont vous avez besoin ;
- Avec la [feuille de style accessible réalisée par Eric Bailey](https://github.com/ericwbailey/a11y-syntax-highlighting/tree/main/dist/highlight).

Puis, appelez ces fichiers dans votre document HTML. Exemple :

```html
<!-- Highlight.js -->
<link rel="stylesheet" href="vendors/highlight-js/css/a11y-light.min.css">
<script src="vendors/highlight-js/js/highlight.min.js"></script>
<script>hljs.initHighlightingOnLoad();</script>
```

## Thème

Un thème par défaut existe (`assets/css/opsas.css`) et un thème enfant d’exemple est proposé (`assets/themes/autumn/`). Vous pouvez en créer un autre qui vous convient à partir de cette base dans le répertoire `assets/themes/` :

- Ajoutez-y un répertoire au nom de votre thème, puis des sous-répertoires `css`, `fonts`, `images`, selon vos besoins ;
- Appelez votre fichier CSS dans l’en-tête de votre document HTML, **en plus des fichiers CSS initialement fournis**. Exemple :

    ```html
    <link rel="stylesheet" href="assets/css/normalize.css">
    <link rel="stylesheet" href="assets/css/opsas.css">
    <link rel="stylesheet" href="assets/themes/autumn/css/autumn.css">
    ```

Des **variables CSS** sont utilisées notamment pour les couleurs, les polices d’écriture, les icônes afin de faciliter la construction d’autres thèmes. Ainsi, un thème peut être réalisé en ne changeant que les valeurs des variables, par exemple.

Mais vous pouvez bien sûr totalement changer les styles.

## Classes CSS génériques

- `.text-center` : pour centrer le texte dans les diapositives ;
- `.text-small` : pour que le texte soit plus petit (par défaut, 80% de sa taille initiale) ;
- `.visually-hidden` : pour masquer du texte de façon accessible aux lecteurs d’écran (à utiliser que si on maîtrise le sujet) ;
- `.btn-default` : pour un style de bouton de type « appel à action » (CTA) ;
- `.btn-secondary` : pour un style de bouton CTA secondaire.

## Code de base pour les diapositives

### Diapositive seule, une colonne

```html
<section class="slide">
    <div class="slide-content">
        <header class="slide-header">
            <h2 class="slide-heading">Titre</h2>
        </header>

        <p>Contenu</p>
    </div><!-- .slide-content -->
</section>
```

### Diapositive seule, deux colonnes 50-50

On ajoute une structure pour le contenu : une `div.slide-cols` qui englobe deux `div.slide-col`.

```html
<section class="slide">
    <div class="slide-content">
        <header class="slide-header">
            <h2 class="slide-heading">Titre</h2>
        </header>

        <div class="slide-cols">
            <div class="slide-col">
                <p>Contenu</p>
            </div><!-- .slide-col -->

            <div class="slide-col">
                <p>Contenu</p>
            </div><!-- .slide-col -->
        </div><!-- .slide-cols -->
    </div><!-- .slide-content -->
</section>
```

### Diapositive seule, deux colonnes 30-70

On ajoute la classe `slide-cols--left-small` à la `div` parente des colonnes.

```html
<section class="slide">
    <div class="slide-content">
        <header class="slide-header">
            <h2 class="slide-heading">Titre</h2>
        </header>

        <div class="slide-cols slide-cols--left-small">
            <div class="slide-col">
                <p>Contenu</p>
            </div><!-- .slide-col -->

            <div class="slide-col">
                <p>Contenu</p>
            </div><!-- .slide-col -->
        </div><!-- .slide-cols -->
    </div><!-- .slide-content -->
</section>
```

### Diapositive seule, deux colonnes 70-30

On ajoute la classe `slide-cols--right-small` à la `div` parente des colonnes.

```html
<section class="slide">
    <div class="slide-content">
        <header class="slide-header">
            <h2 class="slide-heading">Titre</h2>
        </header>

        <div class="slide-cols slide-cols--right-small">
            <div class="slide-col">
                <p>Contenu</p>
            </div><!-- .slide-col -->

            <div class="slide-col">
                <p>Contenu</p>
            </div><!-- .slide-col -->
        </div><!-- .slide-cols -->
    </div><!-- .slide-content -->
</section>
```

### Diapositive parente avec une sous-diapositive, une colonne

**Important :** On imbrique deux éléments `section` : le premier a donc un titre `h2` et la sous-section a un titre `h3`.

La classe `slide-content--title` permet seulement d’avoir un style de diapositive différent mais est facultative.

```html
<section class="slide">
    <div class="slide-content slide-content--title">
        <header class="slide-header">
            <h2 class="slide-heading">Titre de section parente</h2>
        </header>
        <p>Contenu</p>
    </div><!-- .slide-content -->

    <section class="slide">
        <div class="slide-content">
            <header class="slide-header">
                <h3 class="slide-heading">Titre de sous-diapositive</h3>
            </header>

            <p>Contenu</p>
        </div><!-- .slide-content -->
    </section>
</section>
```

### Première et dernière diapositives

Les première et dernière diapositive ont souvent une présentation particulière. On utilisera alors respectivement les classes `.slide-content--first` et `.slide-content--last`.

#### Première diapositive

Pour la première diapositive, on utilise un titre de niveau 1 (`h1`).

```html
<section class="slide">
    <div class="slide-content slide-content--first">
        <header class="slide-header">
            <h1 class="slide-heading">Titre du diaporama</h1>
        </header>

        <p>Contenu</p>
    </div><!-- .slide-content -->
</section>
```

#### Dernière diapositive

```html
<section class="slide">
    <div class="slide-content slide-content--last">
        <header class="slide-header">
            <h2 class="slide-heading">Merci pour votre attention</h2>
        </header>

        <p>Contenu</p>
    </div><!-- .slide-content -->
</section>
```

## Contribution humaine exigée, IA génératives non autorisées

La contribution est ouverte aux êtres humains produisant des tickets, de la documentation ou du code avec leur propre cerveau.

Toute contribution par IA (« Intelligence Artificielle ») générative sera refusée.
