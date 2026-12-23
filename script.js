/**
 * SAMA HANDMADE - Public site script
 * Renders products from SamaStore (edited in admin.html), handles AR/EN,
 * light/dark theme, mobile menu, and small UI behaviors.
 */

let currentLang = localStorage.getItem(STORAGE_LANG) || "ar";
if (currentLang !== "ar" && currentLang !== "en") currentLang = "ar";

/* ==================== HELPERS ==================== */
function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setupThemeFromSaved() {
  const html = document.documentElement;
  if (!html.getAttribute("data-theme")) {
    let t = localStorage.getItem(STORAGE_THEME);
    if (!t && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) t = "dark";
    html.setAttribute("data-theme", t || "light");
  }
}

/* ==================== LANGUAGE ==================== */
function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  const t = translations[lang] || translations.ar;

  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) el.textContent = t[key];
  });

  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
  }
  const langLabel = document.getElementById("lang-label");
  if (langLabel) langLabel.textContent = lang === "ar" ? "EN" : "AR";

  const menuToggle = document.getElementById("menu-toggle");
  if (menuToggle) menuToggle.setAttribute("aria-label", lang === "ar" ? "فتح القائمة" : "Open menu");
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) backToTop.setAttribute("aria-label", lang === "ar" ? "العودة للأعلى" : "Back to top");
  document.title = lang === "ar" ? "سما هاند ميد | Sama Handmade" : "Sama Handmade | سما هاند ميد";
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", lang === "ar"
      ? "سما هاند ميد - قطع مميزة مصنوعة بعناية. تصفح المجموعة وتواصل معنا."
      : "Sama Handmade - Thoughtfully made unique pieces. Browse the collection and get in touch.");
  }

  localStorage.setItem(STORAGE_LANG, lang);
  refreshThemeAria();
  renderProducts();
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_THEME, theme);
  refreshThemeAria();
}

function refreshThemeAria() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  btn.setAttribute("aria-label", isDark
    ? (currentLang === "ar" ? "تفعيل الوضع الفاتح" : "Switch to light mode")
    : (currentLang === "ar" ? "تفعيل الوضع الداكن" : "Switch to dark mode"));
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "dark" ? "light" : "dark");
}

/* ==================== PRODUCTS RENDER ==================== */
function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const list = SamaStore.getProducts();
  const isAr = currentLang === "ar";
  const t = translations[currentLang] || translations.ar;

  if (!Array.isArray(list) || list.length === 0) {
    grid.innerHTML = `<div class="products-empty glass-panel">${escapeHtml(t["products.empty"])}</div>`;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const name = escapeHtml(isAr ? (p.nameAr || p.nameEn) : (p.nameEn || p.nameAr));
    const category = escapeHtml(isAr ? (p.categoryAr || p.categoryEn || "") : (p.categoryEn || p.categoryAr || ""));
    const price = escapeHtml(p.price || "0");
    const currency = escapeHtml(isAr ? (p.currencyAr || "ج.م") : (p.currencyEn || "EGP"));
    const badge = p.badge
      ? `<span class="product-badge ${p.badge === "loved" ? "badge-soft" : ""}">${escapeHtml(t["products.badge." + p.badge] || "")}</span>`
      : "";

    const images = Array.isArray(p.images) ? p.images.filter(Boolean) : [];
    const cover = images[0] || "";
    const media = cover
      ? `<img src="${escapeHtml(cover)}" alt="${name}" loading="lazy" />`
      : `<div class="product-placeholder">
           <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
           <span>${escapeHtml(t["products.photoPlaceholder"])}</span>
         </div>`;

    const zoomHint = cover
      ? `<span class="product-zoom-hint"><span class="zoom-pill">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
           ${escapeHtml(t["products.viewPhoto"])}
         </span></span>`
      : "";

    const galleryBadge = images.length > 1
      ? `<span class="gallery-indicator">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
           ${images.length} ${escapeHtml(t["products.morePhotos"])}
         </span>`
      : "";

    return `
      <article class="product-card">
        <button type="button" class="product-media" data-open-gallery="${escapeHtml(p.id)}" aria-label="${escapeHtml(t["products.viewPhoto"])}: ${name}">
          ${media}${zoomHint}${badge}${galleryBadge}
        </button>
        <div class="product-body">
          ${category ? `<p class="product-category">${category}</p>` : ""}
          <h3 class="product-name">${name}</h3>
          <div class="product-footer">
            <p class="product-price"><span class="price-value">${price}</span> <span class="price-currency">${currency}</span></p>
            <a class="product-order" href="${SOCIAL_LINKS.instagram}" target="_blank" rel="noopener noreferrer">${escapeHtml(t["products.order"])}</a>
          </div>
        </div>
      </article>`;
  }).join("");
}

/* ==================== FULL-SIZE PHOTO VIEWER ==================== */
let lbImages = [];
let lbIndex = 0;
let lbTitle = "";
let lbLastTrigger = null;

function updateLightbox() {
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const counter = document.getElementById("lightbox-counter");
  const prev = document.getElementById("lightbox-prev");
  const next = document.getElementById("lightbox-next");
  const dots = document.getElementById("lightbox-dots");
  if (!img) return;

  img.src = lbImages[lbIndex] || "";
  img.alt = lbTitle;
  title.textContent = lbTitle;
  counter.textContent = `${lbIndex + 1} / ${lbImages.length}`;
  prev.hidden = lbImages.length <= 1;
  next.hidden = lbImages.length <= 1;

  dots.innerHTML = lbImages.length > 1
    ? lbImages.map((_, i) => `<button type="button" class="lightbox-dot ${i === lbIndex ? "active" : ""}" data-lb-index="${i}" aria-label="${i + 1}"></button>`).join("")
    : "";
}

function openLightbox(productId, trigger) {
  const product = SamaStore.getProducts().find((p) => p.id === productId);
  if (!product) return;
  const images = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
  if (!images.length) return;
  lbImages = images;
  lbIndex = 0;
  lbTitle = currentLang === "ar" ? (product.nameAr || product.nameEn) : (product.nameEn || product.nameAr);
  lbLastTrigger = trigger || null;

  const box = document.getElementById("lightbox");
  if (!box) return;
  box.hidden = false;
  document.body.classList.add("lightbox-open");
  updateLightbox();
  requestAnimationFrame(() => box.classList.add("open"));
  document.getElementById("lightbox-close").focus();
}

function closeLightbox() {
  const box = document.getElementById("lightbox");
  if (!box || box.hidden) return;
  box.classList.remove("open");
  document.body.classList.remove("lightbox-open");
  window.setTimeout(() => {
    box.hidden = true;
    document.getElementById("lightbox-img").src = "";
    if (lbLastTrigger) lbLastTrigger.focus();
  }, 260);
}

function stepLightbox(delta) {
  if (lbImages.length <= 1) return;
  lbIndex = (lbIndex + delta + lbImages.length) % lbImages.length;
  updateLightbox();
}

function setupLightbox() {
  const grid = document.getElementById("products-grid");
  const box = document.getElementById("lightbox");
  if (!grid || !box) return;

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-gallery]");
    if (btn) openLightbox(btn.getAttribute("data-open-gallery"), btn);
  });

  document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
  document.getElementById("lightbox-dots").addEventListener("click", (e) => {
    const dot = e.target.closest("[data-lb-index]");
    if (!dot) return;
    lbIndex = Number(dot.getAttribute("data-lb-index"));
    updateLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") stepLightbox(currentLang === "ar" ? -1 : 1);
    else if (e.key === "ArrowLeft") stepLightbox(currentLang === "ar" ? 1 : -1);
  });

  // Touch swipe support
  let startX = 0;
  box.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });
}

/* ==================== MOBILE MENU ==================== */
function setupMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!toggle || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove("open");
    toggle.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
  };
  const openMenu = () => {
    navLinks.classList.add("open");
    toggle.classList.add("active");
    toggle.setAttribute("aria-expanded", "true");
  };

  toggle.addEventListener("click", () => {
    navLinks.classList.contains("open") ? closeMenu() : openMenu();
  });
  navLinks.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (!navLinks.classList.contains("open")) return;
    if (!navLinks.contains(e.target) && !toggle.contains(e.target)) closeMenu();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => { if (window.innerWidth > 920) closeMenu(); }, 100);
  });
}

/* ==================== SCROLL UI ==================== */
function setupScrollUI() {
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");
  const sections = ["home", "products", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
    if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);

    // Active nav link
    let active = "home";
    const line = window.scrollY + window.innerHeight * 0.32;
    sections.forEach((sec) => {
      if (sec.offsetTop <= line) active = sec.id;
    });
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + active);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}

/* ==================== ANCHORS ==================== */
function setupAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const header = document.getElementById("site-header");
      const offset = (header ? header.offsetHeight : 90) + 18;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
      history.pushState(null, "", targetId);
    });
  });
}

/* ==================== LIVE SYNC WITH ADMIN ==================== */
function setupLiveSync() {
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_PRODUCTS) renderProducts();
    if (e.key === STORAGE_LANG && e.newValue && e.newValue !== currentLang) {
      applyLanguage(e.newValue);
    }
    if (e.key === STORAGE_THEME && e.newValue) {
      document.documentElement.setAttribute("data-theme", e.newValue);
      refreshThemeAria();
    }
  });
  try {
    const channel = new BroadcastChannel("sama_store");
    channel.onmessage = (e) => {
      if (e.data && e.data.type === "products-updated") renderProducts();
    };
  } catch (err) {}
}

/* ==================== INIT ==================== */
document.addEventListener("DOMContentLoaded", () => {
  setupThemeFromSaved();
  applyLanguage(currentLang);

  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) langToggle.addEventListener("click", () => applyLanguage(currentLang === "ar" ? "en" : "ar"));
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) themeToggle.addEventListener("click", toggleTheme);

  const year = document.getElementById("footer-year");
  if (year) year.textContent = String(new Date().getFullYear());

  setupMobileMenu();
  setupScrollUI();
  setupAnchors();
  setupLightbox();
  setupLiveSync();
});
