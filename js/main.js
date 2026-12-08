// ---- Személyes beállítások ----
const CONFIG = {
  // Az e-mail-cím két részletben van, hogy a spambotok ne találják meg könnyen
  emailUser: "bertabazsi12",
  emailDomain: "gmail.com",
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* Nyelvváltás (magyar / angol) */
// A magyar szövegeket az oldal betöltésekor elmenti, hogy vissza lehessen váltani.
const i18nEls = $$("[data-i18n]");
const i18nAttrEls = $$("[data-i18n-attr]");
const metaDesc = $('meta[name="description"]');

const huTexts = new Map(i18nEls.map((el) => [el, el.innerHTML]));
const huAttrs = new Map(
  i18nAttrEls.map((el) => [
    el,
    el.dataset.i18nAttr.split(";").map((pair) => {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      return { attr, key, hu: el.getAttribute(attr) };
    }),
  ])
);
const huMeta = { title: document.title, description: metaDesc ? metaDesc.content : "" };

let currentLang = document.documentElement.lang === "en" ? "en" : "hu";

function translate(key, fallback) {
  if (currentLang === "hu") return fallback;
  if (key in TRANSLATIONS_EN) return TRANSLATIONS_EN[key];
  console.warn(`Hiányzó angol fordítás: "${key}" (js/translations.js)`);
  return fallback;
}

function ui(key) {
  return UI_TEXTS[currentLang][key];
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  i18nEls.forEach((el) => {
    el.innerHTML = translate(el.dataset.i18n, huTexts.get(el));
  });
  huAttrs.forEach((list, el) => {
    list.forEach(({ attr, key, hu }) => el.setAttribute(attr, translate(key, hu)));
  });

  document.title = translate("meta.title", huMeta.title);
  if (metaDesc) metaDesc.content = translate("meta.description", huMeta.description);

  menuBtn.setAttribute("aria-label", nav.classList.contains("is-open") ? ui("menuClose") : ui("menuOpen"));
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

$("#langToggle").addEventListener("click", () => {
  applyLanguage(currentLang === "hu" ? "en" : "hu");
});

/* Világos / sötét mód */
$("#themeToggle").addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

/* Fejléc háttér görgetéskor */
const header = $("#header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Mobil menü */
const menuBtn = $("#menuToggle");
const nav = $("#nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  header.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? ui("menuClose") : ui("menuOpen"));
}

menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$(".nav__link").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Ha a látogató korábban angolt választott, azzal induljon az oldal
if (currentLang === "en") applyLanguage("en");

/* Aktív menüpont kiemelése */
const navLinks = $$(".nav__link");
const sections = navLinks.map((l) => $(l.getAttribute("href"))).filter(Boolean);

function updateActiveLink() {
  const line = window.innerHeight * 0.4;
  let current = null;
  sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) current = s; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections[sections.length - 1];
  }
  navLinks.forEach((l) =>
    l.classList.toggle("is-active", !!current && l.getAttribute("href") === "#" + current.id)
  );
}
window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("resize", updateActiveLink);
updateActiveLink();

/* Megjelenési animáció görgetéskor */
const revealEls = $$(".reveal");

revealEls.forEach((el) => {
  const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
  const index = siblings.indexOf(el);
  if (index > 0) el.style.setProperty("--delay", `${Math.min(index, 5) * 0.08}s`);
});

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* Projektek szűrése */
const filterBtns = $$(".filter");
const projects = $$(".project");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    projects.forEach((p) => {
      const categories = p.dataset.category.split(" ");
      const show = filter === "all" || categories.includes(filter);
      p.classList.toggle("is-hidden", !show);
      if (show) p.classList.add("is-visible");
    });
  });
});

/* E-mail: link és másolás */
const email = `${CONFIG.emailUser}@${CONFIG.emailDomain}`;
$("#mailLink").href = `mailto:${email}`;
$("#mailText").textContent = email;

const toast = $("#toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

$("#copyMail").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    showToast(ui("copied"));
  } catch (e) {
    showToast(email);
  }
});

/* Évszám a láblécben */
$("#year").textContent = new Date().getFullYear();
