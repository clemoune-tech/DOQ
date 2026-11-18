// =============================================================
//  PANIER
//  Le panier est sauvegardé dans le navigateur (localStorage),
//  il reste donc présent quand on change de page ou recharge.
//  Format : [{ id: 1, quantite: 2 }, ...]
// =============================================================

const CLE_PANIER = "doq-panier";

function lirePanier() {
  try {
    return JSON.parse(localStorage.getItem(CLE_PANIER)) || [];
  } catch (e) {
    return [];
  }
}

function sauverPanier(panier) {
  try {
    localStorage.setItem(CLE_PANIER, JSON.stringify(panier));
  } catch (e) {
    // Stockage indisponible (navigation privée…) : on ignore
  }
  mettreAJourCompteur();
}

function ajouterAuPanier(id) {
  const panier = lirePanier();
  const ligne = panier.find((l) => l.id === id);
  if (ligne) {
    ligne.quantite++;
  } else {
    panier.push({ id: id, quantite: 1 });
  }
  sauverPanier(panier);
}

function changerQuantite(id, delta) {
  let panier = lirePanier();
  const ligne = panier.find((l) => l.id === id);
  if (!ligne) return;
  ligne.quantite += delta;
  if (ligne.quantite <= 0) {
    panier = panier.filter((l) => l.id !== id);
  }
  sauverPanier(panier);
}

function retirerDuPanier(id) {
  sauverPanier(lirePanier().filter((l) => l.id !== id));
}

function viderPanier() {
  sauverPanier([]);
}

function nombreArticles() {
  return lirePanier().reduce((total, l) => total + l.quantite, 0);
}

function trouverProduit(id) {
  return PRODUITS.find((p) => p.id === id);
}

// Formate un nombre en prix : 19.9 -> "19,90 €"
function formatPrix(montant) {
  return montant.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
}

// Met à jour la pastille avec le nombre d'articles dans l'en-tête
function mettreAJourCompteur() {
  const badge = document.getElementById("compteur-panier");
  if (!badge) return;
  const n = nombreArticles();
  badge.textContent = n;
  badge.hidden = n === 0;
}

// Petit message temporaire en bas de l'écran
function afficherMessage(texte) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = texte;
  toast.classList.add("visible");
  clearTimeout(afficherMessage.timer);
  afficherMessage.timer = setTimeout(() => toast.classList.remove("visible"), 2000);
}

// Année dans le pied de page + compteur au chargement de chaque page
document.addEventListener("DOMContentLoaded", () => {
  const annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();
  mettreAJourCompteur();
});
