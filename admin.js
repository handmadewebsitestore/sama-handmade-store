/**
 * SAMA HANDMADE - Owner Panel Script
 * Private link access + add / edit / delete / reorder products,
 * multiple photo upload with compression, local persistence, and live sync.
 */

const ADMIN_I18N = {
  ar: {
    "noaccess.title": "الصفحة غير متاحة",
    "noaccess.desc": "هذه الصفحة مخصصة لصاحبة المشروع فقط.",
    "lock.back": "← العودة للموقع",
    "chip": "لوحة التحكم",
    "viewSite": "معاينة الموقع ↗",
    "intro.eyebrow": "إدارة المتجر",
    "intro.title": "أضيلي منتجاتك وأسعارك بسهولة",
    "intro.sub": "أي تعديل تحفظيه يظهر فوراً على الموقع. الصور والبيانات تُحفظ في هذا المتصفح.",
    "stats.count": "عدد المنتجات",
    "stats.withImages": "منتجات بصور",
    "stats.badges": "منتجات مميزة",
    "form.title": "إضافة منتج جديد",
    "form.editTitle": "تعديل المنتج",
    "form.cancelEdit": "إلغاء التعديل",
    "form.nameAr": "اسم المنتج (عربي) *",
    "form.nameEn": "اسم المنتج (إنجليزي)",
    "form.price": "السعر *",
    "form.currencyAr": "العملة (عربي)",
    "form.currencyEn": "العملة (إنجليزي)",
    "form.categoryAr": "التصنيف (عربي)",
    "form.categoryEn": "التصنيف (إنجليزي)",
    "form.badge": "شارة على الصورة",
    "form.badge.none": "بدون شارة",
    "form.badge.new": "جديد / New",
    "form.badge.loved": "الأكثر طلباً / Popular",
    "form.images": "صور المنتج (تقدري تختاري أكتر من صورة)",
    "form.chooseImages": "+ اختيار صور",
    "form.removeAll": "إزالة كل الصور",
    "form.imageHelp": "أول صورة بتظهر على الكارت، والباقي بيظهروا لما الزائر يدوس على الصورة (تُضغط تلقائياً)",
    "form.save": "حفظ المنتج",
    "form.update": "حفظ التعديل",
    "form.clear": "تفريغ الحقول",
    "list.title": "المنتجات الحالية",
    "list.export": "تنزيل ملف النشر",
    "list.restore": "استعادة النموذج",
    "list.empty": "لا توجد منتجات بعد — أضيلي أول منتج من النموذج.",
    "list.edit": "تعديل",
    "list.moveUp": "تحريك للأعلى",
    "list.moveDown": "تحريك للأسفل",
    "list.delete": "حذف",
    "confirm.delete": "هل تريدين حذف هذا المنتج؟",
    "confirm.restore": "سيتم استبدال المنتجات الحالية بالمنتجات النموذجية. هل تريدين المتابعة؟",
    "toast.saved": "تم حفظ المنتج بنجاح ✓",
    "toast.updated": "تم تحديث المنتج ✓",
    "toast.deleted": "تم حذف المنتج",
    "toast.restored": "تمت استعادة النموذج الافتراضي",
    "toast.exported": "تم تنزيل ملف catalog.js — استبدلي به الملف الموجود عند النشر ✓",
    "toast.imageError": "تعذّرت قراءة بعض الصور، جرّبي صوراً أخرى",
    "toast.storageFull": "مساحة التخزين ممتلئة — جرّبي صوراً أقل أو أصغر",
    "note.text": "مهم: التعديلات تظهر فوراً على هذا الجهاز. عشان تظهريها لكل زوار الموقع بعد النشر: اضغطي «تنزيل ملف النشر» ثم استبدلي ملف catalog.js في مجلد الموقع على الاستضافة. احتفظي باللينك الخاص بيكي للدخول."
  },
  en: {
    "noaccess.title": "Page unavailable",
    "noaccess.desc": "This page is only for the project owner.",
    "lock.back": "← Back to website",
    "chip": "Owner Panel",
    "viewSite": "Preview site ↗",
    "intro.eyebrow": "Store management",
    "intro.title": "Add your products and prices easily",
    "intro.sub": "Every change you save shows up on the website immediately. Photos and data are saved in this browser.",
    "stats.count": "Products",
    "stats.withImages": "With photos",
    "stats.badges": "Highlighted",
    "form.title": "Add new product",
    "form.editTitle": "Edit product",
    "form.cancelEdit": "Cancel edit",
    "form.nameAr": "Product name (Arabic) *",
    "form.nameEn": "Product name (English)",
    "form.price": "Price *",
    "form.currencyAr": "Currency (Arabic)",
    "form.currencyEn": "Currency (English)",
    "form.categoryAr": "Category (Arabic)",
    "form.categoryEn": "Category (English)",
    "form.badge": "Image badge",
    "form.badge.none": "No badge",
    "form.badge.new": "New",
    "form.badge.loved": "Popular",
    "form.images": "Product photos (you can select multiple)",
    "form.chooseImages": "+ Choose photos",
    "form.removeAll": "Remove all photos",
    "form.imageHelp": "The first photo appears on the card; the rest open when visitors click it (auto-compressed)",
    "form.save": "Save product",
    "form.update": "Save changes",
    "form.clear": "Clear fields",
    "list.title": "Current products",
    "list.export": "Download catalog file",
    "list.restore": "Restore samples",
    "list.empty": "No products yet — add your first one using the form.",
    "list.edit": "Edit",
    "list.moveUp": "Move up",
    "list.moveDown": "Move down",
    "list.delete": "Delete",
    "confirm.delete": "Delete this product?",
    "confirm.restore": "This will replace your current products with the sample ones. Continue?",
    "toast.saved": "Product saved ✓",
    "toast.updated": "Product updated ✓",
    "toast.deleted": "Product deleted",
    "toast.restored": "Sample products restored",
    "toast.exported": "catalog.js downloaded — replace the file on your host to publish ✓",
    "toast.imageError": "Some images could not be read, try different ones",
    "toast.storageFull": "Storage is full — use fewer or smaller images",
    "note.text": "Important: edits appear instantly on this device. To show your products to ALL visitors after publishing, click \"Download catalog file\" and replace catalog.js in your hosting folder. Keep your private link safe."
  }
};

let adminLang = localStorage.getItem(STORAGE_LANG) || "ar";
if (adminLang !== "ar" && adminLang !== "en") adminLang = "ar";
let pendingImages = [];
let toastTimer = null;

function t(key) {
  return (ADMIN_I18N[adminLang] && ADMIN_I18N[adminLang][key]) || key;
}

function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("show"), 2800);
}

/* ==================== PRIVATE LINK CHECK ==================== */
function hasPrivateAccess() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get("key") === OWNER_SECRET;
  } catch (e) {
    return false;
  }
}

/* ==================== LANGUAGE & THEME ==================== */
function applyAdminLanguage(lang) {
  adminLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  localStorage.setItem(STORAGE_LANG, lang);

  document.querySelectorAll("[data-admin-i18n]").forEach((el) => {
    const key = el.getAttribute("data-admin-i18n");
    if (t(key) !== key) el.textContent = t(key);
  });
  const langLabel = document.getElementById("admin-lang-label");
  if (langLabel) langLabel.textContent = lang === "ar" ? "EN" : "AR";

  const isEdit = Boolean(document.getElementById("product-id") && document.getElementById("product-id").value);
  const editorTitle = document.getElementById("editor-title");
  const saveBtn = document.getElementById("save-btn");
  if (editorTitle) editorTitle.textContent = isEdit ? t("form.editTitle") : t("form.title");
  if (saveBtn) saveBtn.textContent = isEdit ? t("form.update") : t("form.save");

  refreshThemeAria();
  renderStats();
  renderList();
  renderThumbs();
}

function refreshThemeAria() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const btn = document.getElementById("admin-theme");
  if (!btn) return;
  btn.setAttribute("aria-label", isDark
    ? (adminLang === "ar" ? "تفعيل الوضع الفاتح" : "Switch to light mode")
    : (adminLang === "ar" ? "تفعيل الوضع الداكن" : "Switch to dark mode"));
}

function toggleAdminTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_THEME, next);
  refreshThemeAria();
}

/* ==================== IMAGE COMPRESSION ==================== */
function compressImage(file, maxSide = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("decode"));
      img.onload = () => {
        let { width, height } = img;
        const scale = Math.min(1, maxSide / Math.max(width, height));
        width = Math.round(width * scale);
        height = Math.round(height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderThumbs() {
  const box = document.getElementById("image-thumbs");
  const removeAll = document.getElementById("remove-all-images");
  if (!box) return;
  removeAll.hidden = pendingImages.length === 0;
  box.innerHTML = pendingImages.map((src, i) => `
    <div class="thumb-item">
      <img src="${escapeHtml(src)}" alt="Photo ${i + 1}" />
      ${i === 0 ? '<span class="thumb-index">1</span>' : ""}
      <button type="button" class="thumb-remove" data-remove-image="${i}" aria-label="Remove photo">×</button>
    </div>`).join("");
}

/* ==================== FORM ==================== */
function clearForm() {
  document.getElementById("product-form").reset();
  document.getElementById("product-id").value = "";
  document.getElementById("currency-ar").value = "ج.م";
  document.getElementById("currency-en").value = "EGP";
  document.getElementById("image-input").value = "";
  pendingImages = [];
  renderThumbs();
  const editorTitle = document.getElementById("editor-title");
  const saveBtn = document.getElementById("save-btn");
  if (editorTitle) editorTitle.textContent = t("form.title");
  if (saveBtn) saveBtn.textContent = t("form.save");
  const cancel = document.getElementById("cancel-edit");
  if (cancel) cancel.hidden = true;
}

function editProduct(id) {
  const list = SamaStore.getProducts();
  const p = list.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("product-id").value = p.id;
  document.getElementById("name-ar").value = p.nameAr || "";
  document.getElementById("name-en").value = p.nameEn || "";
  document.getElementById("price").value = p.price || "";
  document.getElementById("currency-ar").value = p.currencyAr || "ج.م";
  document.getElementById("currency-en").value = p.currencyEn || "EGP";
  document.getElementById("category-ar").value = p.categoryAr || "";
  document.getElementById("category-en").value = p.categoryEn || "";
  document.getElementById("badge").value = p.badge || "";
  pendingImages = Array.isArray(p.images) ? [...p.images] : [];
  document.getElementById("image-input").value = "";
  renderThumbs();
  document.getElementById("editor-title").textContent = t("form.editTitle");
  document.getElementById("save-btn").textContent = t("form.update");
  document.getElementById("cancel-edit").hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function saveProduct(e) {
  e.preventDefault();
  const id = document.getElementById("product-id").value;
  const product = {
    id: id || SamaStore.newId(),
    nameAr: document.getElementById("name-ar").value.trim(),
    nameEn: document.getElementById("name-en").value.trim(),
    price: document.getElementById("price").value.trim(),
    currencyAr: document.getElementById("currency-ar").value.trim() || "ج.م",
    currencyEn: document.getElementById("currency-en").value.trim() || "EGP",
    categoryAr: document.getElementById("category-ar").value.trim(),
    categoryEn: document.getElementById("category-en").value.trim(),
    badge: document.getElementById("badge").value,
    images: [...pendingImages]
  };
  if (!product.nameAr || !product.price) return;

  const list = SamaStore.getProducts();
  const isEdit = Boolean(id);
  if (isEdit) {
    const idx = list.findIndex((x) => x.id === id);
    if (idx !== -1) list[idx] = product;
    else list.unshift(product);
  } else {
    list.unshift(product);
  }

  try {
    SamaStore.saveProducts(list);
    showToast(isEdit ? t("toast.updated") : t("toast.saved"));
    clearForm();
    renderAll();
  } catch (err) {
    showToast(t("toast.storageFull"));
  }
}

function deleteProduct(id) {
  if (!window.confirm(t("confirm.delete"))) return;
  const list = SamaStore.getProducts().filter((x) => x.id !== id);
  SamaStore.saveProducts(list);
  showToast(t("toast.deleted"));
  renderAll();
}

function moveProduct(id, direction) {
  const list = SamaStore.getProducts();
  const idx = list.findIndex((x) => x.id === id);
  const target = idx + direction;
  if (idx === -1 || target < 0 || target >= list.length) return;
  [list[idx], list[target]] = [list[target], list[idx]];
  SamaStore.saveProducts(list);
  renderList();
}

/* ==================== RENDER ==================== */
function renderStats() {
  const list = SamaStore.getProducts();
  const withImages = list.filter((p) => (p.images || []).length > 0).length;
  const withBadges = list.filter((p) => p.badge).length;
  const el = document.getElementById("admin-stats");
  if (!el) return;
  el.innerHTML = `
    <div class="stat-card glass-panel"><span class="stat-num">${list.length}</span><span class="stat-label">${t("stats.count")}</span></div>
    <div class="stat-card glass-panel"><span class="stat-num">${withImages}</span><span class="stat-label">${t("stats.withImages")}</span></div>
    <div class="stat-card glass-panel"><span class="stat-num">${withBadges}</span><span class="stat-label">${t("stats.badges")}</span></div>`;
}

function renderList() {
  const el = document.getElementById("admin-list");
  if (!el) return;
  const list = SamaStore.getProducts();
  const isAr = adminLang === "ar";

  if (!list.length) {
    el.innerHTML = `<div class="admin-empty">${escapeHtml(t("list.empty"))}</div>`;
    return;
  }

  const icons = {
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>'
  };

  el.innerHTML = list.map((p, idx) => {
    const name = escapeHtml(isAr ? (p.nameAr || p.nameEn) : (p.nameEn || p.nameAr));
    const currency = escapeHtml(isAr ? (p.currencyAr || "ج.م") : (p.currencyEn || "EGP"));
    const badge = p.badge ? `<span class="admin-item-badge">${escapeHtml(t("form.badge." + p.badge))}</span>` : "";
    const imgs = p.images || [];
    const photoCount = imgs.length > 1 ? `<span class="admin-item-badge">${imgs.length} ${isAr ? "صور" : "photos"}</span>` : "";
    const thumb = imgs[0]
      ? `<img src="${escapeHtml(imgs[0])}" alt="${name}" />`
      : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>';

    return `
      <div class="admin-item">
        <div class="admin-item-thumb">${thumb}</div>
        <div class="admin-item-body">
          <p class="admin-item-name">${name}</p>
          <p class="admin-item-meta">
            <span class="admin-item-price">${escapeHtml(p.price || "0")} ${currency}</span>${badge}${photoCount}
          </p>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="mini-btn" data-action="up" data-id="${escapeHtml(p.id)}" title="${escapeHtml(t("list.moveUp"))}" ${idx === 0 ? "disabled style='opacity:.35'" : ""}>${icons.up}</button>
          <button type="button" class="mini-btn" data-action="down" data-id="${escapeHtml(p.id)}" title="${escapeHtml(t("list.moveDown"))}" ${idx === list.length - 1 ? "disabled style='opacity:.35'" : ""}>${icons.down}</button>
          <button type="button" class="mini-btn" data-action="edit" data-id="${escapeHtml(p.id)}" title="${escapeHtml(t("list.edit"))}">${icons.edit}</button>
          <button type="button" class="mini-btn danger" data-action="delete" data-id="${escapeHtml(p.id)}" title="${escapeHtml(t("list.delete"))}">${icons.trash}</button>
        </div>
      </div>`;
  }).join("");
}

function renderAll() {
  renderStats();
  renderList();
}

/* ==================== INIT ==================== */
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem(STORAGE_THEME);
  if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);

  // If opened without the private key, show nothing and stop
  if (!hasPrivateAccess()) {
    document.getElementById("no-access").hidden = false;
    applyAdminLanguage(adminLang);
    return;
  }

  document.getElementById("admin-wrap").hidden = false;
  document.getElementById("admin-lang").addEventListener("click", () => applyAdminLanguage(adminLang === "ar" ? "en" : "ar"));
  document.getElementById("admin-theme").addEventListener("click", toggleAdminTheme);

  const form = document.getElementById("product-form");
  form.addEventListener("submit", saveProduct);
  document.getElementById("reset-form-btn").addEventListener("click", clearForm);
  document.getElementById("cancel-edit").addEventListener("click", clearForm);

  // Multiple image upload
  document.getElementById("image-input").addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    let failed = 0;
    for (const file of files) {
      try {
        pendingImages.push(await compressImage(file));
      } catch (err) {
        failed++;
      }
    }
    e.target.value = "";
    renderThumbs();
    if (failed) showToast(t("toast.imageError"));
  });
  document.getElementById("image-thumbs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-image]");
    if (!btn) return;
    pendingImages.splice(Number(btn.getAttribute("data-remove-image")), 1);
    renderThumbs();
  });
  document.getElementById("remove-all-images").addEventListener("click", () => {
    pendingImages = [];
    document.getElementById("image-input").value = "";
    renderThumbs();
  });

  // List actions
  document.getElementById("admin-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn || btn.disabled) return;
    const action = btn.getAttribute("data-action");
    const id = btn.getAttribute("data-id");
    if (action === "edit") editProduct(id);
    else if (action === "delete") deleteProduct(id);
    else if (action === "up") moveProduct(id, -1);
    else if (action === "down") moveProduct(id, 1);
  });

  // Publish catalog
  document.getElementById("export-catalog").addEventListener("click", () => {
    SamaStore.downloadCatalogFile();
    showToast(t("toast.exported"));
  });

  // Restore defaults
  document.getElementById("restore-defaults").addEventListener("click", () => {
    if (!window.confirm(t("confirm.restore"))) return;
    SamaStore.clearProducts();
    window.SAMA_CATALOG = null;
    showToast(t("toast.restored"));
    clearForm();
    renderAll();
  });

  clearForm();
  applyAdminLanguage(adminLang);
});
