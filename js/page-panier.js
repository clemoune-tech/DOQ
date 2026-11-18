// =============================================================
//  PAGE PANIER (panier.html)
//  Affiche le contenu du panier, les quantités et le total.
// =============================================================

const FRAIS_LIVRAISON = 4.9;
const LIVRAISON_OFFERTE_DES = 50;

function afficherPanier() {
  const panier = lirePanier();
  const estVide = panier.length === 0;

  document.getElementById("contenu-panier").hidden = estVide;
  document.getElementById("panier-vide").hidden = !estVide;
  if (estVide) return;

  // Lignes d'articles
  let sousTotal = 0;
  const html = panier
    .map((ligne) => {
      const p = trouverProduit(ligne.id);
      if (!p) return ""; // produit supprimé du catalogue
      const totalLigne = p.prix * ligne.quantite;
      sousTotal += totalLigne;
      return `
        <div class="ligne">
          <div class="mini-visuel" style="background:${p.couleur}">${p.emoji}</div>
          <div class="ligne-infos">
            <h3>${p.nom}</h3>
            <span class="prix-unitaire">${formatPrix(p.prix)} / unité</span>
          </div>
          <div class="quantite">
            <button data-action="moins" data-id="${p.id}" aria-label="Retirer un">−</button>
            <span>${ligne.quantite}</span>
            <button data-action="plus" data-id="${p.id}" aria-label="Ajouter un">+</button>
          </div>
          <strong class="total-ligne">${formatPrix(totalLigne)}</strong>
          <button class="supprimer" data-action="supprimer" data-id="${p.id}" aria-label="Supprimer">✕</button>
        </div>`;
    })
    .join("");
  document.getElementById("lignes-panier").innerHTML = html;

  // Récapitulatif
  const livraison = sousTotal >= LIVRAISON_OFFERTE_DES ? 0 : FRAIS_LIVRAISON;
  document.getElementById("sous-total").textContent = formatPrix(sousTotal);
  document.getElementById("livraison").textContent =
    livraison === 0 ? "Offerte" : formatPrix(livraison);
  document.getElementById("total").textContent = formatPrix(sousTotal + livraison);
}

// Boutons +, − et ✕
document.getElementById("lignes-panier").addEventListener("click", (e) => {
  const bouton = e.target.closest("button[data-action]");
  if (!bouton) return;
  const id = Number(bouton.dataset.id);
  const action = bouton.dataset.action;
  if (action === "plus") changerQuantite(id, 1);
  if (action === "moins") changerQuantite(id, -1);
  if (action === "supprimer") retirerDuPanier(id);
  afficherPanier();
});

document.getElementById("vider").addEventListener("click", () => {
  if (confirm("Vider tout le panier ?")) {
    viderPanier();
    afficherPanier();
  }
});

// Commande fictive : on vide le panier et on affiche un message
document.getElementById("commander").addEventListener("click", () => {
  viderPanier();
  document.getElementById("contenu-panier").hidden = true;
  document.getElementById("panier-vide").hidden = true;
  document.getElementById("confirmation").hidden = false;
});

afficherPanier();
