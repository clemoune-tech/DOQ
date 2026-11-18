// =============================================================
//  CATALOGUE DES PRODUITS
//  Pour ajouter un produit : copiez un bloc { ... } et changez
//  les valeurs. L'id doit être unique.
//  Catégories utilisées : "vetements", "maison", "high-tech"
// =============================================================

const PRODUITS = [
  {
    id: 1,
    nom: "T-shirt Basique",
    categorie: "vetements",
    prix: 19.9,
    description: "Coton bio, coupe droite, disponible en plusieurs tailles.",
    emoji: "👕",
    couleur: "#dbeafe",
  },
  {
    id: 2,
    nom: "Sweat à capuche",
    categorie: "vetements",
    prix: 44.0,
    description: "Molleton doux et chaud, poche kangourou.",
    emoji: "🧥",
    couleur: "#e0e7ff",
  },
  {
    id: 3,
    nom: "Casquette",
    categorie: "vetements",
    prix: 15.5,
    description: "Réglable, visière courbée, brodée DOQ.",
    emoji: "🧢",
    couleur: "#fce7f3",
  },
  {
    id: 4,
    nom: "Baskets Urbaines",
    categorie: "vetements",
    prix: 79.0,
    description: "Légères et confortables pour tous les jours.",
    emoji: "👟",
    couleur: "#fef3c7",
  },
  {
    id: 5,
    nom: "Mug Céramique",
    categorie: "maison",
    prix: 9.9,
    description: "350 ml, passe au lave-vaisselle.",
    emoji: "☕",
    couleur: "#ffedd5",
  },
  {
    id: 6,
    nom: "Plante d'intérieur",
    categorie: "maison",
    prix: 24.0,
    description: "Facile d'entretien, livrée avec son pot.",
    emoji: "🪴",
    couleur: "#dcfce7",
  },
  {
    id: 7,
    nom: "Bougie parfumée",
    categorie: "maison",
    prix: 14.5,
    description: "Cire végétale, 40 heures de combustion.",
    emoji: "🕯️",
    couleur: "#fef9c3",
  },
  {
    id: 8,
    nom: "Casque Audio",
    categorie: "high-tech",
    prix: 89.0,
    description: "Sans fil, réduction de bruit, 30 h d'autonomie.",
    emoji: "🎧",
    couleur: "#ede9fe",
  },
  {
    id: 9,
    nom: "Clavier Mécanique",
    categorie: "high-tech",
    prix: 64.9,
    description: "Rétroéclairé, switches silencieux.",
    emoji: "⌨️",
    couleur: "#e0f2fe",
  },
  {
    id: 10,
    nom: "Souris sans fil",
    categorie: "high-tech",
    prix: 29.0,
    description: "Ergonomique, rechargeable en USB-C.",
    emoji: "🖱️",
    couleur: "#f1f5f9",
  },
];

// Noms affichés pour chaque catégorie
const CATEGORIES = {
  tous: "Tout",
  vetements: "Vêtements",
  maison: "Maison",
  "high-tech": "High-tech",
};
