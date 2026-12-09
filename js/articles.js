/* =====================================================================
   DoQ — Contenus (données : data/articles.json)
   Une seule feuille de script pour trois pages, repérées par
   l'attribut data-page du <body> :
   - "accueil"  : derniers contenus + catégories
   - "contenus" : liste filtrable (catégorie + recherche)
   - "article"  : un contenu (article.html?slug=...) avec partage
   ===================================================================== */

(function () {
  "use strict";

  var SOURCE = "data/articles.json";
  var TAILLES_IMAGE = [400, 800, 1200]; // largeurs des fichiers -400.webp, -800.webp, -1200.webp
  var page = document.body.getAttribute("data-page");

  /* ---------- Outils ---------- */

  // « Métiers de l'extrême » → « metiers-de-l-extreme »
  function enSlug(texte) {
    return String(texte)
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  // Comparaison sans accents ni majuscules pour la recherche
  function normaliser(texte) {
    return String(texte || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  var formatDate = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  function dateLisible(iso) {
    var d = new Date(iso + "T12:00:00");
    return isNaN(d) ? iso : formatDate.format(d);
  }

  function creer(balise, attributs, texte) {
    var el = document.createElement(balise);
    Object.keys(attributs || {}).forEach(function (cle) {
      if (attributs[cle] !== undefined && attributs[cle] !== null) el.setAttribute(cle, attributs[cle]);
    });
    if (texte !== undefined && texte !== null) el.textContent = texte;
    return el;
  }

  /*
   * Image responsive.
   * - "image": "assets/img/contenus/cordiste"  → on attend cordiste-400.webp, -800.webp, -1200.webp
   * - "image": "assets/img/contenus/photo.jpg" → fichier unique, utilisé tel quel
   */
  function creerImage(article, classe, tailles, prioritaire) {
    var base = article.image || "assets/img/contenus/attente-1";
    var attributs = {
      class: classe,
      alt: article.imageAlt || "",
      width: "1200",
      height: "800",
      decoding: "async"
    };
    if (/\.(webp|jpe?g|png|avif|svg)$/i.test(base)) {
      attributs.src = base;
    } else {
      attributs.src = base + "-800.webp";
      attributs.srcset = TAILLES_IMAGE.map(function (l) { return base + "-" + l + ".webp " + l + "w"; }).join(", ");
      attributs.sizes = tailles;
    }
    if (prioritaire) attributs.fetchpriority = "high";
    else attributs.loading = "lazy";
    return creer("img", attributs);
  }

  function lienArticle(article) {
    return "article.html?slug=" + encodeURIComponent(article.slug);
  }

  function lienCategorie(categorie) {
    return "articles.html?categorie=" + encodeURIComponent(enSlug(categorie));
  }

  /* ---------- Chargement des données ---------- */
  function chargerArticles() {
    return fetch(SOURCE, { headers: { Accept: "application/json" } })
      .then(function (reponse) {
        if (!reponse.ok) throw new Error("Impossible de charger " + SOURCE + " (" + reponse.status + ")");
        return reponse.json();
      })
      .then(function (donnees) {
        var articles = Array.isArray(donnees) ? donnees : donnees.articles || [];
        // Du plus récent au plus ancien
        return articles.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
      });
  }

  function categoriesDe(articles) {
    var vues = {};
    var liste = [];
    articles.forEach(function (a) {
      if (a.categorie && !vues[a.categorie]) {
        vues[a.categorie] = true;
        liste.push(a.categorie);
      }
    });
    return liste.sort(function (a, b) { return a.localeCompare(b, "fr"); });
  }

  /* ---------- Carte d'un contenu ---------- */
  var TAILLES_CARTE = "(min-width: 1200px) 380px, (min-width: 768px) 45vw, 100vw";

  function creerCarte(article, niveauTitre) {
    var li = creer("li");
    var carte = creer("article", { class: "carte" });

    carte.appendChild(creerImage(article, "carte__image", TAILLES_CARTE, false));

    var corps = creer("div", { class: "carte__corps" });
    var haut = creer("div", { class: "carte__haut" });
    haut.appendChild(creer("span", { class: "carte__categorie" }, article.categorie));
    if (article.exemple) haut.appendChild(creer("span", { class: "badge-exemple" }, "Exemple"));
    corps.appendChild(haut);

    var titre = creer(niveauTitre || "h3", { class: "carte__titre" });
    titre.appendChild(creer("a", { class: "carte__lien", href: lienArticle(article) }, article.titre));
    corps.appendChild(titre);

    corps.appendChild(creer("p", { class: "carte__resume" }, article.resume));
    corps.appendChild(creer("p", { class: "carte__meta" }, dateLisible(article.date)));

    carte.appendChild(corps);
    li.appendChild(carte);
    return li;
  }

  function afficherErreur(conteneur, message) {
    conteneur.textContent = "";
    var bloc = creer("div", { class: "vide", role: "alert" });
    bloc.appendChild(creer("p", { class: "vide__titre" }, "Oups, les contenus n'ont pas pu être chargés."));
    bloc.appendChild(creer("p", {}, message));
    conteneur.appendChild(bloc);
  }

  /* ---------- Page d'accueil ---------- */
  function pageAccueil() {
    var grille = document.getElementById("derniers-contenus");
    var listeCategories = document.getElementById("liste-categories");

    chargerArticles().then(function (articles) {
      if (grille) {
        grille.textContent = "";
        articles.slice(0, 3).forEach(function (a) { grille.appendChild(creerCarte(a)); });
      }
      if (listeCategories) {
        listeCategories.textContent = "";
        categoriesDe(articles).forEach(function (cat) {
          var li = creer("li");
          li.appendChild(creer("a", { class: "pastille", href: lienCategorie(cat) }, cat));
          listeCategories.appendChild(li);
        });
      }
    }).catch(function (err) {
      console.warn(err);
      if (grille) afficherErreur(grille.parentNode, "Lance le site avec un serveur local (voir README).");
    });
  }

  /* ---------- Page « Contenus » ---------- */
  function pageContenus() {
    var grille = document.getElementById("grille-contenus");
    var zoneCategories = document.getElementById("filtres-categories");
    var champ = document.getElementById("recherche");
    var resultat = document.getElementById("resultat");
    var vide = document.getElementById("aucun-resultat");
    var boutonReinitialiser = document.getElementById("reinitialiser");

    var params = new URLSearchParams(window.location.search);
    var etat = { categorie: params.get("categorie") || "", recherche: params.get("q") || "" };
    champ.value = etat.recherche;

    var articles = [];

    function majUrl() {
      var p = new URLSearchParams();
      if (etat.categorie) p.set("categorie", etat.categorie);
      if (etat.recherche) p.set("q", etat.recherche);
      var requete = p.toString();
      history.replaceState(null, "", window.location.pathname + (requete ? "?" + requete : ""));
    }

    function afficher() {
      var termes = normaliser(etat.recherche).split(/\s+/).filter(Boolean);
      var filtres = articles.filter(function (a) {
        if (etat.categorie && enSlug(a.categorie) !== etat.categorie) return false;
        if (!termes.length) return true;
        var texte = normaliser([a.titre, a.resume, a.categorie, (a.contenu || []).join(" ")].join(" "));
        return termes.every(function (t) { return texte.indexOf(t) !== -1; });
      });

      grille.textContent = "";
      filtres.forEach(function (a) { grille.appendChild(creerCarte(a, "h2")); });

      var n = filtres.length;
      resultat.textContent = n === 0 ? "Aucun contenu" : n + (n > 1 ? " contenus" : " contenu");
      vide.hidden = n !== 0;

      zoneCategories.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-categorie") === etat.categorie));
      });
    }

    function construireFiltres() {
      zoneCategories.textContent = "";
      var toutes = [{ slug: "", nom: "Tout" }].concat(categoriesDe(articles).map(function (c) {
        return { slug: enSlug(c), nom: c };
      }));
      toutes.forEach(function (cat) {
        var li = creer("li");
        var bouton = creer("button", { type: "button", class: "pastille", "data-categorie": cat.slug, "aria-pressed": "false" }, cat.nom);
        bouton.addEventListener("click", function () {
          etat.categorie = cat.slug;
          majUrl();
          afficher();
        });
        li.appendChild(bouton);
        zoneCategories.appendChild(li);
      });
    }

    var minuteur;
    champ.addEventListener("input", function () {
      clearTimeout(minuteur);
      minuteur = setTimeout(function () {
        etat.recherche = champ.value.trim();
        majUrl();
        afficher();
      }, 200);
    });
    // La touche Entrée ne recharge pas la page
    champ.form.addEventListener("submit", function (e) { e.preventDefault(); });

    boutonReinitialiser.addEventListener("click", function () {
      etat = { categorie: "", recherche: "" };
      champ.value = "";
      majUrl();
      afficher();
      champ.focus();
    });

    chargerArticles().then(function (donnees) {
      articles = donnees;
      construireFiltres();
      afficher();
    }).catch(function (err) {
      console.warn(err);
      afficherErreur(grille.parentNode, "Lance le site avec un serveur local (voir README).");
    });
  }

  /* ---------- Page d'un contenu ---------- */
  function definirMeta(selecteur, attribut, valeur) {
    var meta = document.querySelector(selecteur);
    if (meta) meta.setAttribute(attribut, valeur);
  }

  function rendreContenu(conteneur, blocs) {
    (blocs || []).forEach(function (bloc) {
      if (typeof bloc !== "string") return;
      if (bloc.indexOf("## ") === 0) {
        conteneur.appendChild(creer("h2", {}, bloc.slice(3)));
      } else if (bloc.indexOf("? ") === 0) {
        // Une question posée par DoQ (le « ? » jaune est ajouté par le CSS)
        conteneur.appendChild(creer("p", { class: "article__question" }, bloc.slice(2).replace(/\s*\?\s*$/, "")));
      } else {
        conteneur.appendChild(creer("p", {}, bloc));
      }
    });
  }

  function partager(article, statut) {
    var url = window.location.href;
    var donnees = { title: article.titre + " · DoQ", text: article.resume, url: url };

    if (navigator.share) {
      navigator.share(donnees).catch(function () { /* partage annulé : rien à faire */ });
      return;
    }
    function confirmer() { statut.textContent = "Lien copié !"; }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(confirmer, function () { copieDeSecours(url, statut); });
    } else {
      copieDeSecours(url, statut);
    }
  }

  // Pour les navigateurs sans API Presse-papiers (ou en http hors localhost)
  function copieDeSecours(url, statut) {
    var zone = creer("textarea", { readonly: "", "aria-hidden": "true", style: "position:fixed;opacity:0;top:0;left:0" });
    zone.value = url;
    document.body.appendChild(zone);
    zone.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(zone);
    statut.textContent = ok ? "Lien copié !" : "Copie impossible : sélectionne l'adresse dans la barre du navigateur.";
  }

  function pageArticle() {
    var zone = document.getElementById("article");
    var slug = new URLSearchParams(window.location.search).get("slug");

    chargerArticles().then(function (articles) {
      var article = articles.filter(function (a) { return a.slug === slug; })[0];
      zone.textContent = "";

      if (!article) {
        document.title = "Contenu introuvable · DoQ";
        definirMeta('meta[name="robots"]', "content", "noindex");
        var bloc = creer("div", { class: "vide" });
        bloc.appendChild(creer("h1", { class: "vide__titre" }, "Ce contenu est introuvable."));
        bloc.appendChild(creer("p", {}, "Il a peut-être changé d'adresse. Tous nos contenus sont dans la liste."));
        var p = creer("p", { style: "margin-top:1.5rem" });
        p.appendChild(creer("a", { class: "bouton", href: "articles.html" }, "Voir tous les contenus"));
        bloc.appendChild(p);
        zone.appendChild(bloc);
        document.getElementById("fil-actuel").textContent = "Introuvable";
        return;
      }

      // Titre, description et Open Graph de la page
      document.title = article.titre + " · DoQ";
      definirMeta('meta[name="description"]', "content", article.resume);
      definirMeta('meta[property="og:title"]', "content", article.titre + " · DoQ");
      definirMeta('meta[property="og:description"]', "content", article.resume);
      definirMeta('meta[name="twitter:title"]', "content", article.titre + " · DoQ");
      definirMeta('meta[name="twitter:description"]', "content", article.resume);
      document.getElementById("fil-actuel").textContent = article.titre;

      var corps = creer("article", { class: "article" });

      var entete = creer("header", { class: "article__entete" });
      var haut = creer("div", { class: "article__haut" });
      haut.appendChild(creer("a", { class: "carte__categorie", href: lienCategorie(article.categorie) }, article.categorie));
      if (article.exemple) haut.appendChild(creer("span", { class: "badge-exemple" }, "Contenu d'exemple"));
      entete.appendChild(haut);
      entete.appendChild(creer("h1", { class: "article__titre" }, article.titre));
      entete.appendChild(creer("p", { class: "article__resume" }, article.resume));
      var meta = creer("p", { class: "article__meta" });
      meta.appendChild(creer("time", { datetime: article.date }, dateLisible(article.date)));
      entete.appendChild(meta);
      corps.appendChild(entete);

      var figure = creer("figure", { class: "article__figure" });
      figure.appendChild(creerImage(article, "article__image", "(min-width: 1264px) 1200px, (min-width: 768px) calc(100vw - 4rem), calc(100vw - 2.5rem)", true));
      // Crédit de la photo (champ facultatif "credit" dans articles.json)
      if (article.credit && article.credit.auteur) {
        var credit = creer("figcaption", { class: "article__credit" }, "Photo : ");
        if (article.credit.source) {
          credit.appendChild(creer("a", { href: article.credit.source, target: "_blank", rel: "noopener" }, article.credit.auteur));
        } else {
          credit.appendChild(document.createTextNode(article.credit.auteur));
        }
        if (article.credit.licence) credit.appendChild(document.createTextNode(", " + article.credit.licence));
        figure.appendChild(credit);
      }
      corps.appendChild(figure);

      var contenu = creer("div", { class: "article__contenu" });
      rendreContenu(contenu, article.contenu);
      corps.appendChild(contenu);

      // Actions : voir la vidéo sur le réseau + partager
      var actions = creer("div", { class: "article__actions" });
      if (article.lienSocial) {
        var reseau = /tiktok\.com/.test(article.lienSocial) ? "TikTok" : /youtu/.test(article.lienSocial) ? "YouTube" : "Instagram";
        var lienVideo = creer("a", { class: "bouton", href: article.lienSocial, target: "_blank", rel: "noopener" });
        lienVideo.appendChild(document.createTextNode("Voir la vidéo sur " + reseau));
        lienVideo.appendChild(creer("span", { class: "visuellement-cache" }, " (nouvel onglet)"));
        actions.appendChild(lienVideo);
      }
      var boutonPartage = creer("button", { type: "button", class: "bouton bouton--secondaire" });
      boutonPartage.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
      boutonPartage.appendChild(document.createTextNode(navigator.share ? "Partager" : "Copier le lien"));
      var statut = creer("p", { class: "partage__statut", role: "status", "aria-live": "polite" });
      boutonPartage.addEventListener("click", function () { partager(article, statut); });
      actions.appendChild(boutonPartage);
      actions.appendChild(statut);
      corps.appendChild(actions);

      zone.appendChild(corps);

      // « À voir aussi » : d'abord la même catégorie, puis les plus récents
      var autres = articles.filter(function (a) { return a.slug !== article.slug; });
      autres.sort(function (a, b) {
        return (b.categorie === article.categorie) - (a.categorie === article.categorie);
      });
      var grille = document.getElementById("a-voir-aussi");
      if (grille) {
        autres.slice(0, 3).forEach(function (a) { grille.appendChild(creerCarte(a)); });
        grille.closest("section").hidden = autres.length === 0;
      }
    }).catch(function (err) {
      console.warn(err);
      afficherErreur(zone, "Lance le site avec un serveur local (voir README).");
    });
  }

  if (page === "accueil") pageAccueil();
  else if (page === "contenus") pageContenus();
  else if (page === "article") pageArticle();
})();
