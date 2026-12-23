# Maison RYHA — site vitrine

Site statique (HTML/CSS/JS, sans framework) : produits Homme / Femme, panier, commande envoyée sur WhatsApp.

## Modifier le site
Tout se règle dans **`products.js`** :
- `whatsapp` : ton numéro au format `2126XXXXXXXX` (sans + ni espaces)
- `PRODUITS` : ajoute / supprime / modifie les parfums (nom, prix, catégorie `homme` ou `femme`, photo…)

Photos : mets-les dans `assets/produits/` puis écris le chemin dans `image`, ex. `"assets/produits/oud-noir.jpg"`.
Format conseillé : JPG ou WebP, 800×1000 px, moins de 200 Ko (pour garder le site rapide).

## Mettre en ligne avec GitHub Pages
1. Crée un dépôt sur GitHub (ex. `maison-ryha`), public.
2. *Add file → Upload files* : glisse **tout le contenu** du dossier (index.html, style.css, app.js, products.js, dossier assets).
3. *Commit changes*.
4. *Settings → Pages* → Source : **Deploy from a branch**, Branch : **main** / **(root)** → Save.
5. Après 1–2 minutes, le site est en ligne sur `https://TON-PSEUDO.github.io/maison-ryha/`.
