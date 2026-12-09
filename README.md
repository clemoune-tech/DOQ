# DoQ — site du média

Site vitrine de **DoQ** : des reportages courts en immersion de 24 heures auprès de métiers hors du commun.
« Les métiers qu'on ne voit pas, en gros plan. »

Site **statique** (HTML, CSS, JavaScript sans framework ni étape de build), pensé d'abord pour le téléphone.
La direction artistique vient de la charte Canva, résumée dans [`DESIGN.md`](DESIGN.md).

## Structure

```
index.html          Accueil : bandeau, derniers contenus, catégories, « Suis-nous », contact
articles.html       Tous les contenus, filtrables par catégorie et par recherche
article.html        Un contenu : article.html?slug=...
a-propos.html       Présentation du média
contact.html        E-mail + formulaire qui ouvre le client mail
404.html            Page d'erreur (servie par nginx)

css/variables.css   Tokens de la DA : couleurs, polices, espacements
css/style.css       Styles (mobile d'abord, puis 768 px et 1200 px)
js/config.js        E-mail et réseaux sociaux  ← à modifier ici
js/main.js          Menu, réseaux, année, formulaire
js/articles.js      Affichage des contenus depuis le JSON
data/articles.json  Les contenus                ← à modifier ici

assets/img/          Logos (SVG), image de partage, images des contenus
assets/icons/        Favicon, icônes d'application
assets/maquette/     Planches de la charte Canva (référence DA)
site.webmanifest, robots.txt, sitemap.xml
```

## Voir le site en local

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Il faut passer par un serveur : en ouvrant `index.html` directement
(double-clic), le navigateur bloque la lecture de `data/articles.json` et les contenus ne s'affichent pas.

## Ajouter un contenu

Tout se passe dans `data/articles.json`, sans toucher au code. Ajoute un bloc dans la liste `"articles"` :

```json
{
  "titre": "Elle répare les ponts à 80 mètres du sol",
  "slug": "cordiste-ponts-80-metres",
  "date": "2026-12-05",
  "categorie": "Métiers de l'extrême",
  "image": "assets/img/contenus/cordiste",
  "imageAlt": "Camille, cordiste, suspendue sous un pont",
  "resume": "Deux ou trois phrases qui donnent envie (affichées sur les cartes et pour le partage).",
  "contenu": [
    "Un paragraphe.",
    "## Un intertitre",
    "? Une question posée par DoQ",
    "La réponse, dans un paragraphe."
  ],
  "lienSocial": "https://www.instagram.com/p/XXXXXXXX/"
}
```

| Champ | Obligatoire | Explication |
|---|---|---|
| `titre` | oui | Titre du contenu |
| `slug` | oui | Identifiant unique dans l'adresse, en minuscules, sans accents ni espaces (`mon-contenu`) |
| `date` | oui | Format `AAAA-MM-JJ`. Les contenus sont triés du plus récent au plus ancien |
| `categorie` | oui | Texte libre. Les filtres sont créés automatiquement à partir des catégories utilisées |
| `image` | oui | Voir ci-dessous |
| `imageAlt` | oui | Description de l'image pour les personnes aveugles (laisser `""` si l'image est purement décorative) |
| `resume` | oui | Chapô, affiché sur les cartes et utilisé comme description de la page |
| `contenu` | oui | Liste de paragraphes. `## ` au début = intertitre, `? ` au début = question DoQ (bloc bleu avec le « ? » jaune) |
| `lienSocial` | non | Lien vers le post Instagram, TikTok ou YouTube (bouton « Voir la vidéo sur … »). Mettre `null` sinon |
| `credit` | non | Crédit de la photo, affiché dessous : `{"auteur": "…", "licence": "…", "source": "https://…"}`. Inutile pour vos propres photos |
| `exemple` | non | `true` affiche un badge « Exemple ». À retirer sur les vrais contenus |

**Images.** Pour un affichage rapide sur téléphone, prépare chaque image en **WebP**, format 3:2, en trois largeurs,
et indique dans `"image"` le chemin **sans** la fin `-400.webp` :

```
assets/img/contenus/cordiste-400.webp   (400 × 267)
assets/img/contenus/cordiste-800.webp   (800 × 533)
assets/img/contenus/cordiste-1200.webp  (1200 × 800)
```

Par exemple avec `cwebp` : `cwebp -q 75 -resize 800 0 photo.jpg -o cordiste-800.webp`
(ou en ligne avec https://squoosh.app). Si tu n'as qu'un seul fichier, tu peux aussi mettre son chemin complet
(`"image": "assets/img/contenus/photo.jpg"`) : il sera utilisé tel quel.

Pense aussi à ajouter l'adresse du nouveau contenu dans `sitemap.xml`.

## Modifier l'e-mail et les réseaux

Tout est dans `js/config.js`. Chaque réseau a un interrupteur `actif` :

```js
{ id: "tiktok", nom: "TikTok", url: "https://www.tiktok.com/@doq.officiel", actif: false }
```

Passe `actif` à `true` quand le compte existe : l'icône apparaît dans le pied de page, le bloc « Suis-nous » et la page Contact.
Au 9 décembre 2026, seul **Instagram** (`@doq.officiel`) existe ; TikTok, YouTube et X renvoient « compte introuvable ».
Attention : X n'accepte pas les points dans les noms de compte, ce sera sans doute `doq_officiel`.

Les pages contiennent aussi l'e-mail et le lien Instagram en dur, pour les navigateurs sans JavaScript.
En cas de changement d'adresse, fais une recherche-remplacement de `doqsocialmedia@gmail.com` dans les fichiers `.html`.

## Avant la mise en ligne

- **Nom de domaine** : remplacer `https://doq.example` par le vrai domaine dans les `.html` (balises de partage),
  `robots.txt` et `sitemap.xml` :
  ```bash
  grep -rl "doq.example" --include=*.html --include=*.txt --include=*.xml . | xargs sed -i 's#https://doq.example#https://www.mon-domaine.fr#g'
  ```
- **Textes et images provisoires** : voir la liste plus bas.
- **Logos** : les SVG de `assets/img/` ont été vectorisés automatiquement depuis le Canva. Les remplacer par les
  fichiers vectoriels d'origine dès qu'on les a (puis régénérer le favicon et l'image de partage).

## Déploiement avec nginx (VM Debian)

Le site n'a besoin que de fichiers statiques : on copie le dépôt dans un dossier servi par nginx.

```bash
sudo apt install nginx git
sudo git clone https://github.com/clemoune-tech/DOQ.git /var/www/doq
```

Exemple de bloc `server` (`/etc/nginx/sites-available/doq`, puis lien dans `sites-enabled/`) :

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name mon-domaine.fr www.mon-domaine.fr;

    root /var/www/doq;
    index index.html;
    charset utf-8;

    # Page d'erreur dans la DA
    error_page 404 /404.html;
    location = /404.html { internal; }

    location / {
        try_files $uri $uri/ =404;
    }

    # Ne pas servir les fichiers internes du dépôt
    location ~ /\.(git|github) { deny all; return 404; }
    location ~* \.(md)$ { return 404; }

    # Cache long pour les ressources, court pour le reste
    location ~* \.(css|js|webp|png|jpg|svg|ico|woff2)$ {
        expires 7d;
        add_header Cache-Control "public";
    }
    location = /data/articles.json {
        expires 5m;
    }

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml application/manifest+json;
}
```

Puis `sudo nginx -t && sudo systemctl reload nginx`. Pour le HTTPS : `sudo apt install certbot python3-certbot-nginx`
puis `sudo certbot --nginx -d mon-domaine.fr`. Mise à jour du site : `cd /var/www/doq && sudo git pull`.

`404.html` est servie pour n'importe quelle adresse inconnue : un petit script y fixe la base des liens
(racine du domaine sur nginx, `/DOQ/` sur GitHub Pages). Le reste du site n'utilise que des chemins relatifs,
il fonctionne donc aussi dans un sous-dossier.

## Aperçu avec GitHub Pages

Le site peut être vu gratuitement sur https://clemoune-tech.github.io/DOQ/ :
dans le dépôt GitHub, **Settings → Pages → Build and deployment**, choisir **Deploy from a branch**,
branche **main**, dossier **/ (root)**, puis **Save**. Chaque push sur `main` met le site à jour en une ou deux minutes.

## À remplacer (contenu provisoire)

Tout le texte provisoire est signalé par un commentaire `<!-- À REMPLACER -->` dans le HTML.

- `data/articles.json` : les 6 contenus sont des exemples (textes inventés, badge « Exemple »).
- `assets/img/contenus/*-400/800/1200.webp` : photos libres provisoires (Wikimedia Commons), créditées sous chaque
  contenu et dans la section « Crédits photos » de `a-propos.html`. Quand les vraies photos arrivent, supprime cette
  section et le lien « Crédits photos » du pied de page.
- `assets/img/contenus/une-cordiste-facade-*.webp` : photo provisoire de la loupe du bandeau d'accueil.
- `assets/img/contenus/attente-*.webp` : images d'attente neutres (utilisées si un contenu n'a pas d'image).
- `index.html` : texte de présentation du bandeau.
- `a-propos.html` : présentation du média et section « L'équipe ».
- `https://doq.example` : nom de domaine (voir plus haut).

## Qualité

Vérifié le 9 décembre 2026 à 320, 360, 390, 768 et 1440 px (Playwright et playwright-cli) : aucun défilement horizontal, aucune erreur dans la console,
aucun lien cassé. Lighthouse (mobile) : 94–100 en Performance, 100 en Accessibilité, Bonnes pratiques et SEO
(la page 404 est volontairement en `noindex`).
