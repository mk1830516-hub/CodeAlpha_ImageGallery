/* ===== Image Gallery | CodeAlpha Task 1 =====
 */

/* Put your photos inside the "images" folder with these exact names.
 * w and h are the photo's approximate width and height (keeps the layout smooth).
 * To add more photos, copy one line, change the file name, title and category.
 */
const PHOTOS = [
  { src: "images/photo1.jpeg", full: "images/photo1.png", w: 600, h: 400, title: "Computer Science student", category: "CS Student" },
  { src: "images/photo2.jpeg", full: "images/photo2.png", w: 600, h: 400, title: "My project",                category: "Projects" },
];

const gallery = document.getElementById("gallery");
const filtersEl = document.getElementById("filters");
const countEl = document.getElementById("count");

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbTitle = document.getElementById("lbTitle");
const lbMeta = document.getElementById("lbMeta");
const lbSpinner = document.getElementById("lbSpinner");

let activeCategory = "All";
let visible = [];      // photos currently shown (after filtering)
let current = 0;       // index inside `visible`
let lastFocused = null;

/* ---------- Filters ---------- */
function buildFilters() {
  const categories = ["All", ...new Set(PHOTOS.map((p) => p.category))];
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", cat === activeCategory);
    btn.addEventListener("click", () => {
      activeCategory = cat;
      filtersEl.querySelectorAll(".filter-btn").forEach((b) =>
        b.setAttribute("aria-pressed", b === btn)
      );
      renderGallery();
    });
    filtersEl.appendChild(btn);
  });
}

/* ---------- Gallery ---------- */
function renderGallery() {
  visible = PHOTOS.filter((p) => activeCategory === "All" || p.category === activeCategory);
  gallery.innerHTML = "";

  visible.forEach((p, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.style.animationDelay = `${Math.min(i * 40, 400)}ms`;
    card.setAttribute("aria-label", `Open ${p.title}`);

    const img = document.createElement("img");
    img.src = p.src;
    img.alt = p.title;
    img.width = p.w;
    img.height = p.h;
    img.loading = "lazy";
    img.addEventListener("load", () => img.classList.add("loaded"));
    img.addEventListener("error", () => img.classList.add("loaded"));

    const cap = document.createElement("div");
    cap.className = "caption";
    cap.innerHTML = `<strong></strong><span></span>`;
    cap.querySelector("strong").textContent = p.title;
    cap.querySelector("span").textContent = p.category;

    card.append(img, cap);
    card.addEventListener("click", () => openLightbox(i));
    gallery.appendChild(card);
  });

  countEl.textContent = `Showing ${visible.length} of ${PHOTOS.length} photos`;
}

/* ---------- Lightbox ---------- */
function showPhoto(index) {
  current = (index + visible.length) % visible.length;
  const p = visible[current];

  lbImg.classList.add("swapping");
  lbSpinner.classList.add("on");

  const loader = new Image();
  loader.onload = loader.onerror = () => {
    lbImg.src = loader.src;
    lbImg.alt = p.title;
    lbTitle.textContent = p.title;
    lbMeta.textContent = `${p.category} · ${current + 1} of ${visible.length}`;
    lbSpinner.classList.remove("on");
    lbImg.classList.remove("swapping");
  };
  loader.src = p.full;

  // Warm the cache for the neighbours so next/prev feels instant
  [current + 1, current - 1].forEach((n) => {
    const nb = visible[(n + visible.length) % visible.length];
    new Image().src = nb.full;
  });
}

function openLightbox(index) {
  lastFocused = document.activeElement;
  lightbox.hidden = false;
  requestAnimationFrame(() => lightbox.classList.add("open"));
  document.body.style.overflow = "hidden";
  showPhoto(index);
  document.getElementById("lbClose").focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => { lightbox.hidden = true; }, 250);
  if (lastFocused) lastFocused.focus();
}

const next = () => showPhoto(current + 1);
const prev = () => showPhoto(current - 1);

document.getElementById("lbNext").addEventListener("click", next);
document.getElementById("lbPrev").addEventListener("click", prev);
document.getElementById("lbClose").addEventListener("click", closeLightbox);

// Click the dark backdrop to close
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.classList.contains("lb-figure")) closeLightbox();
});

// Keyboard: arrows to navigate, Esc to close
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "ArrowRight") next();
  else if (e.key === "ArrowLeft") prev();
  else if (e.key === "Escape") closeLightbox();
  else if (e.key === "Tab") {
    // keep focus inside the dialog
    const f = [...lightbox.querySelectorAll("button")];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// Touch: swipe left/right
let touchX = null;
lightbox.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  touchX = null;
});

/* ---------- Init ---------- */
buildFilters();
renderGallery();
