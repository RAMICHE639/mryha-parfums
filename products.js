/* =========================================================
   M.RYHA PARFUMS — CONFIGURATION
   👉 C'est le SEUL fichier à modifier pour changer
      ton numéro WhatsApp et tes produits.
   ========================================================= */

const CONFIG = {
  // Ton numéro WhatsApp au format international, SANS "+" ni espaces
  // Exemple : +212 6 12 34 56 78  →  "212612345678"
  whatsapp: "212682232466",   // 06 82 23 24 66

  devise: "DH",
  livraison: "Livraison partout au Maroc",
  instagram: "https://www.instagram.com/maison_ryha_/",
};

/*  Pour chaque produit :
    - id        : identifiant unique (sans espaces)
    - categorie : "homme" ou "femme"
    - nom, inspiration (parfum d'origine), description, notes
    - prix      : prix actuel (nombre)
    - ancienPrix: prix barré (mettre null si pas de promo)
    - volume    : ex. "3 × 50 ml"
    - images    : liste de photos (la 1re = photo principale)
                  laisser [] → un flacon élégant est dessiné automatiquement
    - couleur   : couleur du flacon dessiné (si pas de photo)
    - badge     : petit label, ex. "Best-seller", "Nouveau" (ou "")
*/
const photos = (nom, n) =>
  Array.from({ length: n }, (_, i) => `assets/produits/${nom}-${String(i + 1).padStart(2, "0")}.jpg`);

// Prix des extraits de parfum 50 ml
const PRIX_PARFUM = 80, PRIX_AVANT = 100;
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const femmes = (liste) => liste.map(([marque, parfum, nouveau], i) => ({
  id: "f-" + slug(marque + "-" + parfum), categorie: "femme",
  nom: "Inspiré de " + parfum, marque,
  volume: "Extrait de parfum · 50 ml",
  description: `Extrait de parfum Maison RYHA 50 ml, inspiré de ${parfum} de ${marque}.`,
  notes: "",
  prix: PRIX_PARFUM, ancienPrix: PRIX_AVANT,
  images: [`assets/produits/femme-${(i % 4) + 1}.jpg`],
  badge: nouveau ? "Nouveau" : "",
}));

const PRODUITS = [
  // ---------- HOMME ----------  (prix : 100 DH → promo 80 DH)
  {
    id: "dior-homme-intense", categorie: "homme",
    nom: "Dior Homme Intense", inspiration: "Dior",
    volume: "Extrait de parfum · 50 ml",
    description: "Extrait de parfum Maison RYHA inspiré de Dior Homme Intense.",
    notes: "",
    prix: 80, ancienPrix: 100,
    images: photos("dior-homme-intense", 1),
    couleur: "#8a5a1c", badge: "-20%",
  },
  {
    id: "born-in-roma", categorie: "homme",
    nom: "Born in Roma", inspiration: "Valentino",
    volume: "Extrait de parfum · 50 ml",
    description: "Extrait de parfum Maison RYHA inspiré de Born in Roma.",
    notes: "",
    prix: 80, ancienPrix: 100,
    images: photos("born-in-roma", 1),
    couleur: "#1d2440", badge: "-20%",
  },
  {
    id: "stronger-with-you-intensely", categorie: "homme",
    nom: "Stronger With You Intensely", inspiration: "Armani",
    volume: "Extrait de parfum · 50 ml",
    description: "Extrait de parfum Maison RYHA inspiré de Stronger With You Intensely.",
    notes: "",
    prix: 80, ancienPrix: 100,
    images: photos("stronger-with-you-intensely", 1),
    couleur: "#8b1a1a", badge: "-20%",
  },
  {
    id: "bleu-de-chanel", categorie: "homme",
    nom: "Bleu de Chanel", inspiration: "Chanel",
    volume: "Extrait de parfum · 50 ml",
    description: "Extrait de parfum Maison RYHA inspiré de Bleu de Chanel.",
    notes: "",
    prix: 80, ancienPrix: 100,
    images: photos("bleu-de-chanel", 1),
    couleur: "#1b2638", badge: "-20%",
  },

  // ---------- FEMME ----------  (prix : 100 DH → promo 80 DH)
  {
    id: "good-girl-supreme", categorie: "femme",
    nom: "Good Girl Supreme", inspiration: "Carolina Herrera",
    volume: "Extrait de parfum · 50 ml",
    description: "Extrait de parfum Maison RYHA inspiré de Good Girl Supreme.",
    notes: "",
    prix: 80, ancienPrix: 100,
    images: photos("good-girl-supreme", 2),
    couleur: "#1d2440", badge: "-20%",
  },
  {
    id: "power-of-you", categorie: "femme",
    nom: "Power of You", inspiration: "Armani",
    volume: "Extrait de parfum · 50 ml",
    description: "Extrait de parfum Maison RYHA inspiré de Power of You.",
    notes: "",
    prix: 80, ancienPrix: 100,
    images: photos("power-of-you", 2),
    couleur: "#a8326a", badge: "Nouveau",
  },
  {
    id: "libre", categorie: "femme",
    nom: "Libre", inspiration: "Yves Saint Laurent",
    volume: "Extrait de parfum · 50 ml",
    description: "Extrait de parfum Maison RYHA inspiré de Libre.",
    notes: "",
    prix: 80, ancienPrix: 100,
    images: photos("libre", 2),
    couleur: "#c9a24a", badge: "-20%",
  },
  {
    id: "paradoxe", categorie: "femme",
    nom: "Paradoxe", inspiration: "Prada",
    volume: "Extrait de parfum · 50 ml",
    description: "Extrait de parfum Maison RYHA inspiré de Paradoxe.",
    notes: "",
    prix: 80, ancienPrix: 100,
    images: photos("paradoxe", 2),
    couleur: "#e8a3a8", badge: "-20%",
  },

  /* Pour ajouter un autre parfum, copie un bloc { ... }, change l'id,
     et mets ses photos dans assets/produits/ */
];
