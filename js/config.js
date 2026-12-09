/* =====================================================================
   DoQ — Configuration du site
   C'est le SEUL fichier à modifier pour changer l'e-mail ou les réseaux.
   - actif: true  → le lien s'affiche partout (pied de page, bloc « Suis-nous »)
   - actif: false → le lien est masqué (compte pas encore créé)
   ===================================================================== */

window.DOQ_CONFIG = {
  nom: "DoQ",
  email: "doqsocialmedia@gmail.com",
  compte: "doq.officiel",
  signature: "Les métiers qu'on ne voit pas, en gros plan.",

  reseaux: [
    {
      id: "instagram",
      nom: "Instagram",
      url: "https://www.instagram.com/doq.officiel",
      actif: true // compte vérifié le 9 décembre 2026
    },
    {
      id: "tiktok",
      nom: "TikTok",
      url: "https://www.tiktok.com/@doq.officiel",
      actif: false // « Ce compte est introuvable » le 9 décembre 2026
    },
    {
      id: "youtube",
      nom: "YouTube",
      url: "https://www.youtube.com/@doq.officiel",
      actif: false // page 404 le 9 décembre 2026
    },
    {
      id: "x",
      nom: "X",
      // Attention : X n'accepte pas les points dans les noms de compte,
      // le compte sera sans doute « doq_officiel » ou « doqofficiel ».
      url: "https://x.com/doq.officiel",
      actif: false // page 404 le 9 décembre 2026
    }
  ]
};
