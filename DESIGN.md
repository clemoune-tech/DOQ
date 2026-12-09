# DoQ — Direction artistique du site

Ce document résume la charte graphique de DoQ telle qu'elle apparaît dans la maquette Canva
« CHARTE DOQ » (livre de marque, version 1), exportée dans `assets/maquette/`.
C'est la référence pour tout le site : les tokens correspondants sont dans `css/variables.css`.

| Planche | Fichier | Contenu |
|---|---|---|
| 1 | `planche-01-logos-palette.png` | Logotype, monogramme, 5 couleurs, polices |
| 2–3 | `planche-02-logotype.png`, `planche-03-monogramme.png` | Logos seuls (bleu sur blanc, blanc sur bleu) |
| 4 | `planche-04-plateforme-concept.jpg` | Concept, mission, promesse, ton, 3 règles, signatures |
| 5 | `planche-05-logo.jpg` | Zone de protection, tailles mini, versions autorisées, interdits |
| 6 | `planche-06-couleurs-typographie.jpg` | Palette, dosage, couples texte/fond, typographie |
| 7 | `planche-07-habillage-video.jpg` | Habillage vidéo (question, bandeau nom, sous-titres) |
| 8 | `planche-08-reseaux-sociaux.jpg` | Couvertures 9:16, miniatures YouTube, carrousels |
| 9 | `planche-09-micro-plateau.jpg` | Micro, bonnette, cube |
| 10 | `planche-10-carte-visite.jpg` | Carte de visite, cartes questions |
| 11 | `planche-11-kit-montage.jpg` | Kit de montage |

La 12ᵉ page du Canva (« pestel, tendances marché swot ») est une note de travail, pas de la DA : elle n'a pas été exportée.
Les planches 4 à 11 sont les rendus haute définition servis par Canva (JPEG) ; les planches 1 à 3 sont des captures d'écran
(plus petites). `source-logotype.png` et `source-monogramme-blanc.png` sont les images de logo extraites du Canva.

## Concept

« Le Q de DoQ, c'est une question et une loupe. » Chaque vidéo s'approche d'un métier et le regarde de près.
Toute la DA prolonge ce geste.

- **Mission** : faire découvrir les métiers que personne ne voit, par ceux qui les font, en posant les questions que tout le monde se pose.
- **Ton** : curieux, direct, bienveillant. On **tutoie** le spectateur. Jamais moqueur, jamais institutionnel.
- **Signature principale** : « Les métiers qu'on ne voit pas, en gros plan. »
  Accroches secondaires : « On zoome sur ceux qui font. », « Pose ta question. »

### Les trois règles du système

1. **L'anneau cadre** : le cercle du Q sert de cadre aux visages, aux objets du métier et aux transitions.
   → Sur le site : images des cartes et portraits recadrés dans un cercle, grand anneau décoratif en fond de bandeau.
2. **Le jaune, c'est la question** : `#FFC600` est réservé à la voix de DoQ (questions, points d'interrogation, mot clé surligné).
   → Sur le site : surlignage jaune d'un mot dans les titres, pastille de catégorie « question », jamais en grand aplat.
3. **La diagonale du manche** : l'angle du manche de la loupe (50°) donne la direction des mouvements, découpes et flèches.
   → Sur le site : flèches des liens « Voir », soulignés animés et découpes inclinées à 50°.

## Logo

- **Logotype** : `doQ`, « do » en bas de casse, le Q est une loupe. Fichier : `assets/img/logo-doq.svg`.
- **Monogramme** : le « d » qui contient la loupe (coupe de queue « à plat »). Fichier : `assets/img/monogramme-doq.svg`.
  Usage : favicon, avatar, filigrane.
- Graphie dans le texte courant : **DoQ** (c'est l'écriture utilisée partout dans la charte). Le logo, lui, reste `doQ`.
- Zone de protection : x = hauteur du « o », tout autour.
- Taille minimale : logotype 120 px de large à l'écran, monogramme 32 px.
- Versions autorisées : bleu sur blanc (référence), blanc sur bleu DoQ, blanc sur bleu nuit, bleu sur ciel,
  monogramme en pastille bleue (seul cas sur jaune).
- Interdits : étirer ou écraser, passer le logo en jaune, le pivoter, le poser sur un fond chargé sans aplat.

> Les SVG du dépôt ont été **vectorisés automatiquement** depuis les PNG du Canva. La charte demande d'obtenir les fichiers
> vectoriels d'origine (SVG, PDF ou AI) auprès du créateur du logo : à remplacer dès qu'on les a.

## Palette (relevée sur la planche 6)

| Nom | Hex | RVB | Rôle | Variable CSS |
|---|---|---|---|---|
| Bleu DoQ | `#000080` | 0 0 128 | La marque : logo, fonds pleins, titres | `--couleur-bleu` |
| Bleu nuit | `#071A4C` | 7 26 76 | Fonds sombres, ombres | `--couleur-nuit` |
| Ardoise | `#2B3858` | 43 56 88 | Textes secondaires, légendes, interface | `--couleur-ardoise` |
| Ciel | `#DDEFFE` | 221 239 254 | Fonds clairs, cartouches, respiration | `--couleur-ciel` |
| Jaune question | `#FFC600` | 255 198 0 | Uniquement la question et la voix de DoQ | `--couleur-jaune` |
| Blanc | `#FFFFFF` | | Fond principal | `--couleur-blanc` |

**Dosage** (par écran, comme par épisode) : bleu DoQ ~50 %, blanc et ciel ~22 %, nuit ~15 %, ardoise ~8 %, **jaune ≤ 5 %**.
C'est la rareté du jaune qui le fait lire comme « attention, question ».

### Couples texte / fond et accessibilité (WCAG AA)

Ratios recalculés (AA demande 4,5:1 pour le texte courant, 3:1 pour le gros texte et les éléments d'interface) :

| Couple | Ratio | Usage |
|---|---|---|
| Blanc sur bleu DoQ | 16,0:1 | ✅ tout |
| Jaune sur bleu DoQ | 10,2:1 | ✅ tout |
| Bleu DoQ sur ciel | 13,6:1 | ✅ tout |
| Bleu DoQ sur jaune | 10,2:1 | ✅ tout |
| Ardoise sur blanc | 11,6:1 | ✅ tout |
| Ardoise sur ciel | 9,9:1 | ✅ tout |
| Blanc sur bleu nuit | 16,7:1 | ✅ tout |
| Jaune sur bleu nuit | 10,6:1 | ✅ tout |
| **Jaune sur blanc** | **1,6:1** | ❌ **interdit** (déjà interdit par la charte) |
| Jaune sur ciel | 1,3:1 | ❌ interdit |

Variantes ajoutées pour le web :
- **Focus clavier** : anneau jaune sur fond bleu, anneau bleu DoQ (3 px, décalé de 3 px) sur fond clair, puisque le jaune ne se voit pas sur blanc.
- **Jaune sur fond clair** : le jaune n'est jamais utilisé comme couleur de texte sur blanc ou ciel. Il sert de **fond** (surlignage d'un mot, pastille) avec un texte bleu DoQ dessus.
- **Bordures fines** : `#C9D9EE` (ciel foncé) pour séparer les cartes sur fond blanc, décoratif uniquement.

## Typographie

La charte utilise deux polices sous licence et indique elle-même leurs remplaçants gratuits :

| Rôle | Police de la charte | Équivalent Google Fonts (utilisé sur le site) | Graisses |
|---|---|---|---|
| Titres, questions, noms | TT Firs Neue (TypeType) | **Sora** | 600 (SemiBold), 700 (Bold) |
| Sous-titres, métiers, textes | Codec Pro (Zetafonts) | **Figtree** | 400, 500 (Medium), 700 (Bold) |

Chargées avec `preconnect` et `display=swap`. Si DoQ achète les licences web, il suffira de changer `--police-titre`
et `--police-texte` dans `css/variables.css`.

Hiérarchie (rapports de la planche 6, rendu 1080p : titre 96 / question 64 / nom 44 / sous-titre 54 / métier 30), adaptée au web mobile-first :

| Élément | Police | Mobile (360 px) | Ordinateur (1200 px+) |
|---|---|---|---|
| Titre du bandeau (h1) | Sora 700, interlignage 1,05, approche −0,02 em | 2,25 rem | 4,5 rem |
| Titre de section (h2) | Sora 700 | 1,75 rem | 2,75 rem |
| Titre de carte (h3) | Sora 700 | 1,25 rem | 1,375 rem |
| Chapô / métier | Figtree 500 | 1,125 rem | 1,25 rem |
| Texte courant | Figtree 400, interlignage 1,6 | 1 rem (16 px minimum) | 1,0625 rem |
| Légende, méta | Figtree 500, couleur ardoise | 0,875 rem | 0,875 rem |

Style des titres : gros, gras, serrés, en bleu DoQ sur clair ou en blanc sur bleu, souvent sur deux lignes avec un point final
(« Un bleu qui domine, un jaune qui interroge. »). Un mot clé peut être surligné en jaune (fond jaune, texte bleu, coins arrondis).

## Composants

- **Cartes** : coins très arrondis (rayon ~20 px à l'écran, ~16 px sur mobile), fond ciel ou blanc avec bordure fine ciel foncé,
  ou fond bleu DoQ plein. Pas d'ombre portée marquée : la charte est en aplats. Image en haut, catégorie, titre Sora, résumé Figtree.
- **Boutons / pastilles** : forme pilule (rayon 999 px), hauteur ≥ 44 px.
  - Principal : fond bleu DoQ, texte blanc.
  - Secondaire : contour bleu DoQ 2 px, texte bleu, fond transparent.
  - Sur fond bleu : fond blanc texte bleu, ou contour blanc.
  - Question / mise en avant : fond jaune, texte bleu (rare).
- **Pastilles de catégorie** : petites pilules ciel avec texte bleu ; la catégorie active passe en bleu plein.
- **Icônes** : traits épais et arrondis, une seule couleur (bleu DoQ ou blanc), comme la loupe et la diagonale de la planche 4.
  Icônes des réseaux en SVG inline, monochromes.
- **Anneau** : grand cercle (épaisseur ~12 % du diamètre) en bleu nuit sur bleu DoQ, coupé par le bord de l'écran, en fond des bandeaux.
- **Surlignage question** : `<mark>` fond jaune, texte bleu, petit padding horizontal, coins arrondis 6 px.

## Espacements et grille

- Échelle d'espacement en rem : 0,25 / 0,5 / 0,75 / 1 / 1,5 / 2 / 3 / 4 / 6.
- Marges latérales : 1,25 rem sur mobile, 2 rem en tablette, largeur maxi du contenu 1200 px.
- Grille des cartes : 1 colonne (mobile), 2 colonnes (≥ 768 px), 3 colonnes (≥ 1200 px), gouttière 1,5 rem.
- Les planches respirent beaucoup : grands blancs entre sections (4 à 6 rem sur ordinateur).

## Ambiance

Claire, franche et éditoriale. Le bleu domine et donne l'identité, le blanc et le ciel font respirer, le jaune ne sert
qu'à poser la question. Des formes rondes (anneau, pilules, cartes arrondies) contrebalancées par la diagonale à 50°.
Photos de personnes au travail, en gros plan, souvent cadrées dans un cercle.

## Couleur du navigateur

`<meta name="theme-color" content="#000080">` (bleu DoQ).
