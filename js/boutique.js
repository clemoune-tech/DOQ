// =============================================================
//  PAGE BOUTIQUE (index.html)
//  Affiche les produits, gère les filtres, la recherche et le tri.
// =============================================================

let categorieActive = "tous";

// Crée les boutons de catégories à partir de CATEGORIES
function afficherCategories() {
  const zone = document.getElementById("categories");
  zone.innerHTML = "";
  for (const [cle, libelle] of Object.entries(CATEGORIES)) {
    const bouton = document.createElement("button");
    bouton.textContent = libelle;
    bouton.className = "puce" + (cle === categorieActive ? " active" : "");
    bouton.addEventListener("click", () => {
      categorieActive = cle;
      afficherCategories();
      afficherProduits();
    });
    zone.appendChild(bouton);
  }
}

// Renvoie la liste des produits après filtre + recherche + tri
function produitsFiltres() {
  const texte = document.getElementById("recherche").value.trim().toLowerCase();
  const tri = document.getElementById("tri").value;

  let liste = PRODUITS.filter((p) => {
    const bonneCategorie = categorieActive === "tous" || p.categorie === categorieActive;
    const correspond =
      p.nom.toLowerCase().includes(texte) || p.description.toLowerCase().includes(texte);
    return bonneCategorie && correspond;
  });

  if (tri === "prix-asc") liste.sort((a, b) => a.prix - b.prix);
  if (tri === "prix-desc") liste.sort((a, b) => b.prix - a.prix);
  if (tri === "nom") liste.sort((a, b) => a.nom.localeCompare(b.nom, "fr"));

  return liste;
}

// Construit une carte produit (HTML)
function carteProduit(p) {
  return `
    <article class="carte">
      <div class="visuel" style="background:${p.couleur}">${p.emoji}</div>
      <div class="infos">
        <span class="etiquette">${CATEGORIES[p.categorie]}</span>
        <h3>${p.nom}</h3>
        <p>${p.description}</p>
        <div class="bas-carte">
          <strong class="prix">${formatPrix(p.prix)}</strong>
          <button class="bouton bouton-plein" data-id="${p.id}">Ajouter</button>
        </div>
      </div>
    </article>`;
}

function afficherProduits() {
  const liste = produitsFiltres();
  const grille = document.getElementById("grille");
  grille.innerHTML = liste.map(carteProduit).join("");
  document.getElementById("aucun-resultat").hidden = liste.length > 0;
}

// Un seul écouteur pour tous les boutons "Ajouter" de la grille
document.getElementById("grille").addEventListener("click", (e) => {
  const bouton = e.target.closest("button[data-id]");
  if (!bouton) return;
  const produit = trouverProduit(Number(bouton.dataset.id));
  ajouterAuPanier(produit.id);
  afficherMessage(`${produit.emoji} ${produit.nom} ajouté au panier`);
});

document.getElementById("recherche").addEventListener("input", afficherProduits);
document.getElementById("tri").addEventListener("change", afficherProduits);

afficherCategories();
afficherProduits();
