/* ===== Ammara's Uni Life and Projects Gallery | CodeAlpha Task 1 =====
 * HOW TO ADD PHOTOS
 * 1. Put pictures in the "images" folder named photo1.jpeg, photo2.jpeg ...
 * 2. Write the file name in an album below. "images/photo3.jpeg" alone is enough.
 *    For a title, note and project link use:
 *    { file: "images/photo12.jpeg", title: "Weather App", desc: "HTML, CSS, JS", link: "https://github.com/..." }
 *    Short way:  ["images/photo5.jpeg", "Title", "Your own description", "https://project-link (optional)"],
 * 3. Names listed here but not uploaded yet are simply skipped, nothing breaks.
 * All photos are shown at the same size automatically.
 */
const PROFILE = {
  name: "Ammara",
  headline: "Computer Science Student | Frontend Development Intern at CodeAlpha",
  location: "Karachi, Pakistan",      // e.g. "Karachi, Pakistan" (leave "" to hide)
  university: "Jinnah University for Women",    // e.g. "Your University Name" (leave "" to hide)
  email: "mk1830516@gmail.com",         // e.g. "you@gmail.com" (leave "" to hide)
  linkedin: "https://www.linkedin.com/in/ammara-m-nadeem-679668385",      // paste your LinkedIn profile link, e.g. "https://www.linkedin.com/in/your-name"
  github: "https://github.com/mk1830516-hub",
  about: "I am a Computer Science student who enjoys building clean, responsive websites. I am learning frontend development through hands-on projects, and this gallery shows my university life, my work and moments I share on LinkedIn.",
  skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Git & GitHub"],
  experience: [
    { role: "Frontend Development Intern", org: "CodeAlpha", period: "", text: "Building responsive web projects with HTML, CSS and JavaScript." },
  ],
  education: [
    { degree: "Computer Science", org: "Jinnah University for Women", period: "" },
  ],
};
// Profile picture: put a photo named images/profile.png (optional)

const ALBUMS = [
  {
    name: "Uni Life",
    label: "Uni Life",   // text shown on each photo
    intro: "Classes, friends and memories from my university days.",
    photos: [
      "images/photo1.jpeg",
      "images/photo2.jpeg", "images/photo3.jpeg", "images/photo4.jpeg", "images/photo5.jpeg",
      "images/photo6.jpeg", "images/photo7.jpeg", "images/photo8.jpeg", "images/photo9.jpeg", "images/photo10.jpeg",
    ],
  },
  {
    name: "Projects",
    label: "Project",    // text shown on each photo
    intro: "Things I have built. Open a photo and use the button to visit the project.",
    photos: [
      "images/photo11.jpeg",
      ["images/photo12.jpeg", "Project", "Obstacle detection device for visually impaired people, with circuit connections."],
      "images/photo13.jpeg", "images/photo14.jpeg", "images/photo15.jpeg",
      "images/photo16.jpeg", "images/photo17.jpeg", "images/photo18.jpeg", "images/photo19.jpeg", "images/photo20.jpeg",
    ],
  },
  {
    name: "LinkedIn",
    label: "LinkedIn",
    intro: "Pictures from my LinkedIn posts, achievements and events.",
    photos: [
      "images/photo21.jpeg", "images/photo22.jpeg", "images/photo23.jpeg", "images/photo24.jpeg", "images/photo25.jpeg",
    ],
  },
];

const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

/* Flatten albums into one list with ids */
const ALL = [];
let PHOTOS = [];
ALBUMS.forEach((a) => a.photos.forEach((p) => {
  const o = typeof p === "string" ? { file: p }
    : Array.isArray(p) ? { file: p[0], ...(p[1] && { title: p[1] }), desc: p[2] || "", link: p[3] || "" } : p;
  ALL.push({ title: a.label || a.name, desc: "", link: "", ...o, album: a.name, id: ALL.length });
}));

let favs = new Set(store.get("ammara-favs", []));
let state = { q: "", sort: "default", favOnly: false };
let list = [], cur = 0, timer = null, zoomed = false, lastFocus = null;
const slug = (s) => "album-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function loadImg(img, src, onFail) {
  const ext = src.split(".").pop().toLowerCase(), base = src.replace(/\.[^.]+$/, "");
  const queue = ["png", "jpg", "jpeg", "webp"].filter((e) => e !== ext);
  img.onerror = () => {
    const n = queue.shift();
    if (n) img.src = `${base}.${n}`;
    else { img.onerror = null; onFail && onFail(); }
  };
  img.src = src;
}

function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800);
}

/* Theme */
const root = document.documentElement;
root.dataset.theme = store.get("ammara-theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
$("themeBtn").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  store.set("ammara-theme", root.dataset.theme);
};

/* Render: one section per album, all cards the same size */
function visibleIn(album) {
  const q = state.q.trim().toLowerCase();
  const arr = PHOTOS.filter((p) => p.album === album.name &&
    (!state.favOnly || favs.has(p.id)) &&
    (!q || `${p.title} ${p.desc} ${p.album}`.toLowerCase().includes(q)));
  if (state.sort === "az") arr.sort((a, b) => a.title.localeCompare(b.title));
  if (state.sort === "za") arr.sort((a, b) => b.title.localeCompare(a.title));
  return arr;
}

function render() {
  const wrap = $("albums"), tabs = $("tabs");
  wrap.innerHTML = ""; tabs.innerHTML = ""; list = [];
  const all = document.createElement("button");
  all.className = "tab"; all.textContent = "All"; all.dataset.target = "gallery";
  all.onclick = () => $("gallery").scrollIntoView({ behavior: "smooth" });
  tabs.appendChild(all);

  ALBUMS.forEach((album) => {
    const items = visibleIn(album);
    if (!items.length) return;
    const sec = document.createElement("section");
    sec.className = "album"; sec.id = slug(album.name);
    sec.innerHTML = "<header><div><h2></h2><p></p></div><span class='badge'></span></header><div class='gallery'></div>";
    sec.querySelector("h2").textContent = album.name;
    sec.querySelector("p").textContent = album.intro || "";
    sec.querySelector(".badge").textContent = `${items.length} photo${items.length > 1 ? "s" : ""}`;
    const grid = sec.querySelector(".gallery");

    items.forEach((p, i) => {
      const idx = list.length; list.push(p);
      const c = document.createElement("article");
      c.className = "card"; c.style.animationDelay = `${Math.min(i * 50, 400)}ms`;
      const open = document.createElement("button");
      open.className = "open"; open.setAttribute("aria-label", `Open ${p.title}`);
      const img = document.createElement("img");
      img.alt = p.title; img.loading = "lazy"; img.onload = () => img.classList.add("ok");
      loadImg(img, p.file, () => c.classList.add("missing"));
      const cap = document.createElement("div"); cap.className = "cap";
      cap.innerHTML = "<span class='tag'></span><strong></strong><small></small>";
      cap.children[0].textContent = p.album; if (p.title === p.album) cap.children[0].hidden = true; cap.children[1].textContent = p.title; cap.children[2].textContent = p.desc;
      if (p.link) { const l = document.createElement("span"); l.className = "linkdot"; l.textContent = "\u2197"; open.appendChild(l); }
      open.append(img, cap); open.onclick = () => openLb(idx);
      const heart = document.createElement("button");
      heart.className = "heart"; heart.setAttribute("aria-label", "Favorite");
      heart.setAttribute("aria-pressed", favs.has(p.id)); heart.textContent = favs.has(p.id) ? "\u2665" : "\u2661";
      heart.onclick = () => toggleFav(p.id);
      c.append(open, heart); grid.appendChild(c);
    });
    wrap.appendChild(sec);

    const t = document.createElement("button");
    t.className = "tab"; t.textContent = `${album.name} (${items.length})`; t.dataset.target = sec.id;
    t.onclick = () => sec.scrollIntoView({ behavior: "smooth" });
    tabs.appendChild(t);
  });

  if (!list.length) wrap.innerHTML = "<p class='empty'>No photos match. Try another word, or turn off the Favorites filter.</p>";
  $("count").textContent = `Showing ${list.length} of ${PHOTOS.length} photos`;
  $("statPhotos").textContent = PHOTOS.length;
  $("statCats").textContent = ALBUMS.filter((a) => PHOTOS.some((p) => p.album === a.name)).length;
  $("statFavs").textContent = favs.size;
  markActive();
}

function markActive() {
  const tabs = [...$("tabs").children]; if (!tabs.length) return;
  let active = tabs[0];
  tabs.slice(1).forEach((t) => {
    const el = $(t.dataset.target);
    if (el && el.getBoundingClientRect().top < innerHeight * 0.35) active = t;
  });
  tabs.forEach((t) => t.classList.toggle("on", t === active));
  if (markActive.last !== active.dataset.target) {
    markActive.last = active.dataset.target;
    const box = $("tabs");
    box.scrollLeft = active.offsetLeft - box.clientWidth / 2 + active.offsetWidth / 2;
  }
}

function toggleFav(id) {
  favs.has(id) ? favs.delete(id) : favs.add(id);
  store.set("ammara-favs", [...favs]);
  toast(favs.has(id) ? "Added to favorites" : "Removed from favorites");
  const open = !lb.hidden, keep = open ? list[cur].id : null;
  render();
  if (open) { const i = list.findIndex((p) => p.id === keep); i >= 0 ? (cur = i, syncLb()) : closeLb(); }
}

$("search").oninput = (e) => { state.q = e.target.value; render(); };
$("sort").onchange = (e) => { state.sort = e.target.value; render(); };
$("favOnly").onclick = (e) => { state.favOnly = !state.favOnly; e.currentTarget.setAttribute("aria-pressed", state.favOnly); render(); };
$("slideAll").onclick = () => { if (!list.length) return; openLb(0); play(true); };

/* Lightbox */
const lb = $("lb"), lbImg = $("lbImg");

let showToken = 0, playing = false;
function show(i) {
  cur = (i + list.length) % list.length;
  const p = list[cur];
  zoomed = false; lbImg.classList.remove("zoomed"); lbImg.style.transformOrigin = ""; $("lbZoom").innerHTML = "&#43;";
  const token = ++showToken;
  lbImg.classList.add("swap"); $("spin").classList.add("on");
  const ld = new Image();
  const finish = (ok) => {
    if (token !== showToken) return;
    if (ok) lbImg.src = ld.src; else toast("This photo could not be loaded");
    $("spin").classList.remove("on"); lbImg.classList.remove("swap");
    schedule();
  };
  ld.onload = () => finish(true);
  loadImg(ld, p.file, () => finish(false));
  lbImg.alt = p.title;
  $("lbTitle").textContent = p.title; $("lbDesc").textContent = p.desc;
  $("lbCount").textContent = `${cur + 1} / ${list.length} · ${p.album}`;
  const lk = $("lbLink"); lk.hidden = !p.link; if (p.link) lk.href = p.link;
  $("lbDl").href = p.file; $("lbDl").setAttribute("download", p.file.split("/").pop());
  history.replaceState(null, "", `#photo-${p.id + 1}`);
  syncLb(); buildThumbs();
}

function syncLb() {
  const on = favs.has(list[cur].id);
  $("lbFav").textContent = on ? "\u2665" : "\u2661"; $("lbFav").classList.toggle("on", on);
}

function buildThumbs() {
  const t = $("thumbs"); t.innerHTML = "";
  list.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "thumb" + (i === cur ? " on" : ""); b.setAttribute("aria-label", p.title);
    const im = document.createElement("img"); im.alt = ""; loadImg(im, p.file);
    b.appendChild(im); b.onclick = () => show(i); t.appendChild(b);
  });
  const c = t.children[cur]; if (c) t.scrollLeft = c.offsetLeft - t.clientWidth / 2 + c.offsetWidth / 2;
}

function openLb(i) {
  lastFocus = document.activeElement; lb.hidden = false;
  requestAnimationFrame(() => lb.classList.add("is-open"));
  document.body.style.overflow = "hidden"; show(i); $("lbClose").focus();
}

function closeLb() {
  play(false); if (document.fullscreenElement) document.exitFullscreen();
  lb.classList.remove("is-open"); document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname + location.search);
  setTimeout(() => { lb.hidden = true; }, 250); lastFocus && lastFocus.focus();
}

function schedule() {
  clearTimeout(timer); timer = null;
  if (playing) timer = setTimeout(() => show(cur + 1), 3000);
}
function play(on) {
  if (on && list.length < 2) { toast("Add at least 2 photos for a slideshow"); on = false; }
  playing = on; clearTimeout(timer); timer = null;
  if (on && !$("spin").classList.contains("on")) schedule();
  $("lbPlay").innerHTML = on ? "&#10074;&#10074;" : "&#9654;";
  if (on) toast("Slideshow started");
}

$("lbNext").onclick = () => show(cur + 1);
$("lbPrev").onclick = () => show(cur - 1);
$("lbClose").onclick = closeLb;
$("lbPlay").onclick = () => play(!playing);
$("lbFav").onclick = () => toggleFav(list[cur].id);
$("lbFs").onclick = () => (document.fullscreenElement ? document.exitFullscreen() : lb.requestFullscreen?.());
$("lbShare").onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); toast("Link copied"); } catch { toast("Copy the link from the address bar"); }
};
$("lbZoom").onclick = () => { zoomed = !zoomed; lbImg.classList.toggle("zoomed", zoomed); $("lbZoom").innerHTML = zoomed ? "&minus;" : "&#43;"; };
lbImg.onclick = (e) => {
  const r = lbImg.getBoundingClientRect();
  lbImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  $("lbZoom").click();
};
$("stage").onclick = (e) => { if (e.target === $("stage")) closeLb(); };

document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  const k = e.key.toLowerCase();
  if (k === "arrowright") show(cur + 1);
  else if (k === "arrowleft") show(cur - 1);
  else if (k === "escape") closeLb();
  else if (k === " " && e.target.tagName !== "BUTTON") { e.preventDefault(); play(!playing); }
  else if (k === "f") toggleFav(list[cur].id);
});

let tx = null;
lb.addEventListener("touchstart", (e) => { tx = e.changedTouches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  if (tx === null) return; const d = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1));
});

/* Page extras */
let ticking = false;
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const h = document.documentElement, y = h.scrollTop, max = h.scrollHeight - h.clientHeight;
    $("progress").style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    $("toTop").hidden = y < 500; markActive(); markNav();
  });
}
addEventListener("scroll", onScroll, { passive: true });
function setNavH() { root.style.setProperty("--nav-h", document.querySelector(".nav").offsetHeight + "px"); }
setNavH(); addEventListener("resize", setNavH);
$("toTop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
$("year").textContent = new Date().getFullYear();

/* Profile (LinkedIn style header, About and Contact) */
const addLink = (box, label, href) => {
  const a = document.createElement("a");
  a.className = "btn"; a.href = href; a.textContent = label;
  if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
  box.appendChild(a);
};
const web = (u) => (u && !/^(https?:|mailto:)/.test(u) ? "https://" + u : u);
const linkSet = [["LinkedIn \u2197", web(PROFILE.linkedin)], ["GitHub \u2197", web(PROFILE.github)], ["Email", PROFILE.email && "mailto:" + PROFILE.email]].filter((l) => l[1]);
["heroLinks", "contactLinks"].forEach((id) => linkSet.forEach(([l, h]) => addLink($(id), l, h)));
$("pName").textContent = PROFILE.name; $("avatarLetter").textContent = PROFILE.name[0];
$("pHeadline").textContent = PROFILE.headline;
$("pMeta").textContent = [PROFILE.university, PROFILE.location].filter(Boolean).join(" \u00b7 ");
$("aboutBio").textContent = PROFILE.about;
PROFILE.skills.forEach((k) => { const li = document.createElement("li"); li.textContent = k; $("skills").appendChild(li); });
const timeline = (box, title, items, f) => {
  if (!items.length) return;
  const h = document.createElement("h4"); h.textContent = title; box.appendChild(h);
  items.forEach((x) => {
    const d = document.createElement("div"); d.className = "tl";
    d.innerHTML = "<strong></strong><span></span><em></em><p></p>";
    const [t, o, p, tx] = f(x); d.children[0].textContent = t; d.children[1].textContent = o;
    d.children[2].textContent = p; d.children[3].textContent = tx; box.appendChild(d);
  });
};
timeline($("exp"), "", PROFILE.experience, (x) => [x.role, x.org, x.period, x.text]);
timeline($("edu"), "Education", PROFILE.education, (x) => [x.degree, x.org, x.period, ""]);
const av = new Image(); av.alt = ""; av.onload = () => { $("avatar").innerHTML = ""; $("avatar").appendChild(av); };
loadImg(av, "images/profile.png", () => {});

/* Clickable stats and nav highlight */
document.querySelectorAll(".stat").forEach((b) => b.onclick = () => {
  if (b.dataset.go === "favs") { $("favOnly").click(); }
  $("gallery").scrollIntoView({ behavior: "smooth" });
});
const navLinks = [...document.querySelectorAll("#mainNav a")];
function markNav() {
  let cur = navLinks[0];
  navLinks.forEach((a) => { const el = document.querySelector(a.getAttribute("href")); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = a; });
  navLinks.forEach((a) => a.classList.toggle("on", a === cur));
}
markNav();
document.querySelectorAll("#mainNav a, .brand").forEach((a) => a.addEventListener("click", (e) => {
  const t = document.querySelector(a.getAttribute("href"));
  if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
}));

/* Init: keep only photos whose files really exist */
function exists(p) {
  return new Promise((res) => {
    const im = new Image(); const t = setTimeout(() => res(false), 8000);
    im.onload = () => { clearTimeout(t); res(true); };
    loadImg(im, p.file, () => { clearTimeout(t); res(false); });
  });
}
(async function init() {
  const ok = await Promise.all(ALL.map(exists));
  PHOTOS = ALL.filter((_, i) => ok[i]);
  const missing = ALL.filter((_, i) => !ok[i]).map((p) => p.file);
  if (missing.length) console.info("Not uploaded yet (skipped):", missing.join(", "));
  render();
  const m = location.hash.match(/^#photo-(\d+)$/);
  if (m) { const i = list.findIndex((p) => p.id === +m[1] - 1); if (i >= 0) openLb(i); }
})();
