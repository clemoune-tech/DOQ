/* =====================================================================
   DoQ — Script commun à toutes les pages
   - menu burger accessible (mobile)
   - liens vers les réseaux et l'e-mail (depuis js/config.js)
   - année dynamique du pied de page
   - formulaire de contact (ouvre le client mail, pas de serveur)
   ===================================================================== */

(function () {
  "use strict";

  var config = window.DOQ_CONFIG || { reseaux: [] };

  /* ---------- Icônes des réseaux (SVG inline, une couleur) ---------- */
  var ICONES = {
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 2c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2 .4-.5.2-.9.4-1.2.8-.4.4-.6.7-.8 1.2-.1.4-.3 1-.4 2-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.4 2 .2.5.4.9.8 1.2.4.4.7.6 1.2.8.4.1 1 .3 2 .4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2-.4.5-.2.9-.4 1.2-.8.4-.4.6-.7.8-1.2.1-.4.3-1 .4-2 .1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2-.2-.5-.4-.9-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.1-1-.3-2-.4-1.2-.1-1.6-.1-4.7-.1Zm0 3.1a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4Zm0 7.7a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0Z"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.3 6.3 0 1 0 5.3 6.2V8.6a8 8 0 0 0 4.7 1.5V6.8a4.7 4.7 0 0 1-4.7-4.8Z"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.8 2.5h3.3l-7.2 8.2 8.5 11.3h-6.6l-5.2-6.8-6 6.8H1.3l7.7-8.8L.9 2.5h6.8l4.7 6.2 5.4-6.2Zm-1.2 17.5h1.8L6.6 4.4H4.6l12 15.6Z"/></svg>'
  };

  /* Petite aide pour créer un élément avec des attributs */
  function creer(balise, attributs, contenu) {
    var el = document.createElement(balise);
    Object.keys(attributs || {}).forEach(function (cle) {
      el.setAttribute(cle, attributs[cle]);
    });
    if (contenu) el.textContent = contenu;
    return el;
  }

  /* ---------- Menu burger ---------- */
  function initialiserMenu() {
    var bouton = document.querySelector(".bouton-menu");
    var nav = document.getElementById("navigation");
    if (!bouton || !nav) return;

    function ouvrir() {
      bouton.setAttribute("aria-expanded", "true");
      bouton.querySelector(".bouton-menu__texte").textContent = "Fermer";
      nav.classList.add("nav--ouverte");
    }
    function fermer(rendreFocus) {
      bouton.setAttribute("aria-expanded", "false");
      bouton.querySelector(".bouton-menu__texte").textContent = "Menu";
      nav.classList.remove("nav--ouverte");
      if (rendreFocus) bouton.focus();
    }

    bouton.addEventListener("click", function () {
      if (bouton.getAttribute("aria-expanded") === "true") fermer(false);
      else ouvrir();
    });

    // Échap ferme le menu et rend le focus au bouton
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") fermer(true);
    });

    // Un clic sur un lien ferme le menu
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) fermer(false);
    });

    // Un clic en dehors ferme le menu
    document.addEventListener("click", function (e) {
      if (bouton.getAttribute("aria-expanded") === "true" && !nav.contains(e.target) && !bouton.contains(e.target)) {
        fermer(false);
      }
    });

    // En passant en affichage ordinateur, on remet le menu à zéro
    var media = window.matchMedia("(min-width: 768px)");
    var surChangement = function () { if (media.matches) fermer(false); };
    if (media.addEventListener) media.addEventListener("change", surChangement);
  }

  /* ---------- Réseaux sociaux ---------- */
  function afficherReseaux() {
    var actifs = (config.reseaux || []).filter(function (r) { return r.actif; });

    document.querySelectorAll("[data-reseaux]").forEach(function (liste) {
      var compact = liste.getAttribute("data-reseaux") === "compact";
      liste.textContent = "";

      actifs.forEach(function (reseau) {
        var li = creer("li");
        var lien = creer("a", {
          class: "reseaux__lien",
          href: reseau.url,
          target: "_blank",
          rel: "noopener",
          "aria-label": "DoQ sur " + reseau.nom + " (nouvel onglet)"
        });
        lien.innerHTML = ICONES[reseau.id] || "";
        if (!compact) lien.appendChild(creer("span", { "aria-hidden": "true" }, reseau.nom));
        li.appendChild(lien);
        liste.appendChild(li);
      });

      // S'il n'y a aucun réseau actif, on masque la liste
      liste.hidden = actifs.length === 0;
    });
  }

  /* ---------- E-mail ---------- */
  function afficherEmail() {
    if (!config.email) return;
    document.querySelectorAll("[data-email]").forEach(function (lien) {
      lien.href = "mailto:" + config.email;
      if (lien.hasAttribute("data-email-texte")) lien.textContent = config.email;
    });
  }

  /* ---------- Année du pied de page ---------- */
  function afficherAnnee() {
    var annee = String(new Date().getFullYear());
    document.querySelectorAll("[data-annee]").forEach(function (el) { el.textContent = annee; });
  }

  /* ---------- Formulaire de contact ---------- */
  function initialiserFormulaire() {
    var form = document.getElementById("formulaire-contact");
    if (!form) return;

    function marquerErreur(champ, message) {
      var erreur = document.getElementById(champ.id + "-erreur");
      champ.setAttribute("aria-invalid", message ? "true" : "false");
      if (erreur) {
        erreur.textContent = message || "";
        erreur.hidden = !message;
      }
    }

    function verifier(champ) {
      var valeur = champ.value.trim();
      if (champ.required && !valeur) {
        marquerErreur(champ, "Ce champ est obligatoire.");
        return false;
      }
      if (champ.type === "email" && valeur && !champ.checkValidity()) {
        marquerErreur(champ, "Cette adresse e-mail ne semble pas valide.");
        return false;
      }
      marquerErreur(champ, "");
      return true;
    }

    form.querySelectorAll(".champ__saisie").forEach(function (champ) {
      champ.addEventListener("blur", function () { if (champ.value) verifier(champ); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var champs = Array.prototype.slice.call(form.querySelectorAll(".champ__saisie"));
      var premierEnErreur = null;
      champs.forEach(function (champ) {
        if (!verifier(champ) && !premierEnErreur) premierEnErreur = champ;
      });
      if (premierEnErreur) {
        premierEnErreur.focus();
        return;
      }

      var nom = form.nom.value.trim();
      var email = form.email.value.trim();
      var sujet = form.sujet.value;
      var message = form.message.value.trim();

      var objet = "[DoQ] " + sujet + " — " + nom;
      var corps = message + "\n\n— " + nom + (email ? " (" + email + ")" : "");
      var adresse = "mailto:" + config.email +
        "?subject=" + encodeURIComponent(objet) +
        "&body=" + encodeURIComponent(corps);

      var statut = document.getElementById("formulaire-statut");
      if (statut) {
        statut.textContent = "Ton application de messagerie va s'ouvrir avec le message pré-rempli. " +
          "Si rien ne se passe, écris-nous directement à " + config.email + ".";
      }
      window.location.href = adresse;
    });
  }

  /* ---------- Le jaune de la question se trace une fois, à l'arrivée à l'écran ---------- */
  function initialiserQuestions() {
    var marques = document.querySelectorAll(".question-anim");
    if (!marques.length || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-anim");
    var observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (!entree.isIntersecting) return;
        entree.target.classList.add("est-visible");
        observateur.unobserve(entree.target);
      });
    }, { threshold: 1 });
    Array.prototype.forEach.call(marques, function (marque, i) {
      marque.style.transitionDelay = (i * 150) + "ms";
      observateur.observe(marque);
    });
  }

  /* ---------- Lancement ---------- */
  document.documentElement.classList.remove("sans-js");
  initialiserMenu();
  afficherReseaux();
  afficherEmail();
  afficherAnnee();
  initialiserFormulaire();
  initialiserQuestions();
})();
