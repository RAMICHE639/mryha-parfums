/* ===== M.RYHA PARFUMS — logique du site (panier + WhatsApp) ===== */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const fmt = (n) => n.toLocaleString("fr-MA") + " " + CONFIG.devise;
  const byId = Object.fromEntries(PRODUITS.map((p) => [p.id, p]));

  /* ---------- INTRO LOGO ---------- */
  const intro = $("#intro");
  document.body.classList.add("locked");
  const seen = (() => { try { return sessionStorage.getItem("mryha_intro"); } catch (e) { return null; } })();
  const hideIntro = () => {
    intro.classList.add("hide");
    document.body.classList.remove("locked");
    try { sessionStorage.setItem("mryha_intro", "1"); } catch (e) {}
  };
  // Intro complète la 1re visite, très courte ensuite
  setTimeout(hideIntro, seen ? 350 : 1700);
  intro.addEventListener("click", hideIntro);

  /* ---------- TEXTES CONFIG ---------- */
  $("#topbar-livraison").textContent = CONFIG.livraison;
  $("#cart-note").textContent = CONFIG.livraison + ".";
  $("#year").textContent = new Date().getFullYear();
  $("#wa-float").href = "https://wa.me/" + CONFIG.whatsapp;
  $("#f-wa").href = "https://wa.me/" + CONFIG.whatsapp;
  $("#f-ig").href = CONFIG.instagram;

  /* ---------- FLACON DESSINÉ (si pas de photo) ---------- */
  function bottleSVG(p) {
    const c = p.couleur || "#4A0420";
    const name = p.nom.toUpperCase();
    return `
<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.nom}">
  <defs>
    <linearGradient id="g-${p.id}" x1="0" x2="1">
      <stop offset="0" stop-color="${c}" stop-opacity=".95"/>
      <stop offset=".45" stop-color="${c}" stop-opacity=".7"/>
      <stop offset="1" stop-color="${c}"/>
    </linearGradient>
    <radialGradient id="s-${p.id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4A0420" stop-opacity=".18"/><stop offset="1" stop-color="#4A0420" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="200" cy="445" rx="120" ry="16" fill="url(#s-${p.id})"/>
  <rect x="172" y="70" width="56" height="62" rx="4" fill="#1d0a10"/>
  <rect x="180" y="130" width="40" height="22" fill="#c8a978"/>
  <rect x="110" y="150" width="180" height="290" rx="18" fill="url(#g-${p.id})"/>
  <rect x="124" y="164" width="18" height="262" rx="9" fill="#fff" opacity=".18"/>
  <rect x="142" y="240" width="116" height="120" fill="#F7F1EF" opacity=".95"/>
  <rect x="148" y="246" width="104" height="108" fill="none" stroke="#4A0420" stroke-width=".8"/>
  <text x="200" y="278" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="15" fill="#4A0420" letter-spacing="2">M.RYHA</text>
  <line x1="180" y1="288" x2="220" y2="288" stroke="#4A0420" stroke-width=".6"/>
  <text x="200" y="314" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="${name.length > 11 ? 13 : 16}" fill="#4A0420">${name}</text>
  <text x="200" y="338" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="8" fill="#4A0420" letter-spacing="1.5">${(p.volume || "").toUpperCase()}</text>
</svg>`;
  }

  /* ---------- AFFICHAGE PRODUITS ---------- */
  function mediaHTML(p) {
    const imgs = p.images && p.images.length ? p.images : (p.image ? [p.image] : []);
    if (!imgs.length) return bottleSVG(p);
    if (imgs.length === 1) return `<img src="${imgs[0]}" alt="${p.nom}" loading="lazy" decoding="async" />`;
    return `
<div class="gallery" data-n="${imgs.length}">
  <div class="g-track">
    ${imgs.map((src, i) => `<img src="${src}" alt="${p.nom} — photo ${i + 1}" loading="lazy" decoding="async" />`).join("")}
  </div>
  <button class="g-arrow g-prev" aria-label="Photo précédente">&#8592;</button>
  <button class="g-arrow g-next" aria-label="Photo suivante">&#8594;</button>
  <span class="g-count">1 / ${imgs.length}</span>
</div>`;
  }

  function cardHTML(p, featured) {
    const old = p.ancienPrix ? `<span class="old">${fmt(p.ancienPrix)}</span><span class="save">${fmt(p.ancienPrix - p.prix)} d'économie</span>` : "";
    return `
<article class="card${featured ? " featured" : ""}">
  <div class="card-media">${mediaHTML(p)}${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
  <div class="card-body">
    ${p.inspiration ? `<p class="inspi">Inspiré de ${p.inspiration}</p>` : ""}
    <h3>${p.nom}</h3>
    <p class="volume">${p.volume || ""}</p>
    <p class="desc">${p.description || ""}</p>
    <p class="notes">${p.notes || ""}</p>
    <div class="price-row"><span class="price">${fmt(p.prix)}</span>${old}</div>
    <p class="ship">${CONFIG.livraison}</p>
    <button class="btn btn-dark add-btn" data-id="${p.id}">Ajouter au panier</button>
  </div>
</article>`;
  }
  ["homme", "femme"].forEach((cat) => {
    const list = PRODUITS.filter((p) => p.categorie === cat);
    const grid = $("#grid-" + cat);
    grid.classList.toggle("solo", list.length === 1);
    grid.innerHTML = list.map((p) => cardHTML(p, list.length === 1)).join("");
  });

  // Galeries photos (glisser au doigt ou flèches)
  document.querySelectorAll(".gallery").forEach((g) => {
    const track = g.querySelector(".g-track");
    const n = +g.dataset.n;
    const counter = g.querySelector(".g-count");
    const idx = () => Math.round(track.scrollLeft / track.clientWidth);
    const go = (i) => track.scrollTo({ left: ((i + n) % n) * track.clientWidth, behavior: "smooth" });
    g.querySelector(".g-prev").addEventListener("click", () => go(idx() - 1));
    g.querySelector(".g-next").addEventListener("click", () => go(idx() + 1));
    let raf;
    track.addEventListener("scroll", () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => (counter.textContent = idx() + 1 + " / " + n));
    }, { passive: true });
  });

  // Apparition douce des cartes au scroll
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      }), { threshold: 0.12 })
    : null;
  document.querySelectorAll(".card").forEach((c) => (io ? io.observe(c) : c.classList.add("visible")));

  /* ---------- PANIER ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem("mryha_cart") || "{}"); } catch (e) { cart = {}; }
  Object.keys(cart).forEach((id) => { if (!byId[id]) delete cart[id]; }); // retire les produits supprimés

  const save = () => { try { localStorage.setItem("mryha_cart", JSON.stringify(cart)); } catch (e) {} };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((s, [id, q]) => s + byId[id].prix * q, 0);

  function render() {
    const ids = Object.keys(cart);
    const badge = $("#cart-count");
    badge.textContent = count();
    badge.classList.add("bump");
    setTimeout(() => badge.classList.remove("bump"), 250);

    $("#cart-items").innerHTML = ids.length
      ? ids.map((id) => {
          const p = byId[id], q = cart[id];
          return `
<div class="cart-item">
  <div class="ci-top"><span>${p.nom}</span><span>${fmt(p.prix * q)}</span></div>
  <div class="ci-actions">
    <button class="qty-btn" data-act="minus" data-id="${id}" aria-label="Diminuer">−</button>
    <span class="qty">${q}</span>
    <button class="qty-btn" data-act="plus" data-id="${id}" aria-label="Augmenter">+</button>
    <button class="rm-btn" data-act="rm" data-id="${id}">Supprimer</button>
  </div>
</div>`;
        }).join("")
      : `<p class="empty">Votre panier est vide.</p>`;

    $("#cart-total").textContent = fmt(total());
    $("#send-wa").disabled = ids.length === 0;
  }

  function add(id) {
    cart[id] = (cart[id] || 0) + 1;
    save(); render();
    toast(`« ${byId[id].nom} » ajouté au panier`);
  }

  // Boutons "Ajouter au panier"
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".add-btn");
    if (!b) return;
    add(b.dataset.id);
    b.textContent = "Ajouté ✓";
    b.classList.add("added");
    setTimeout(() => { b.textContent = "Ajouter au panier"; b.classList.remove("added"); }, 1200);
  });

  // + / − / Supprimer
  $("#cart-items").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const id = b.dataset.id;
    if (b.dataset.act === "plus") cart[id]++;
    if (b.dataset.act === "minus") cart[id]--;
    if (b.dataset.act === "rm" || cart[id] <= 0) delete cart[id];
    save(); render();
  });

  // Ouvrir / fermer
  const openCart = () => { $("#cart").classList.add("open"); $("#overlay").classList.add("show"); $("#cart").setAttribute("aria-hidden", "false"); };
  const closeCart = () => { $("#cart").classList.remove("open"); $("#overlay").classList.remove("show"); $("#cart").setAttribute("aria-hidden", "true"); };
  $("#open-cart").addEventListener("click", openCart);
  $("#close-cart").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

  /* ---------- ENVOI WHATSAPP ---------- */
  $("#send-wa").addEventListener("click", () => {
    if (!count()) return;
    const lignes = Object.entries(cart).map(([id, q]) => `${q} × ${byId[id].nom}${byId[id].inspiration ? " (" + byId[id].inspiration + ")" : ""} — ${fmt(byId[id].prix * q)}`);
    const msg =
      "Bonjour Maison RYHA, voici ma commande :\n\n" +
      lignes.join("\n") +
      "\n\nTotal : " + fmt(total()) +
      "\n" + CONFIG.livraison + ".\nMerci !";
    window.location.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
  });

  /* ---------- TOAST ---------- */
  let tt;
  function toast(txt) {
    const t = $("#toast");
    t.textContent = txt;
    t.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove("show"), 1800);
  }

  render();
  $("#cart-count").classList.remove("bump");
})();
