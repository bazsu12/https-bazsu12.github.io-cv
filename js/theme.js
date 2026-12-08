// A <head>-ben fut, még a megjelenítés előtt, hogy ne villanjon az oldal.
// Téma: ha a látogató már választott, azt használja, egyébként a rendszer beállítását.
// Nyelv: alapból magyar, de ha a látogató korábban angolt választott, azt jegyzi meg.
(function () {
  var theme = null, lang = null;
  try {
    theme = localStorage.getItem("theme");
    lang = localStorage.getItem("lang");
  } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var root = document.documentElement;
  root.setAttribute("data-theme", theme || (prefersDark ? "dark" : "light"));
  if (lang === "en") root.lang = "en";
  root.classList.add("js");
})();
