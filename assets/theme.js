(function () {
  const storageKey = "fieldnotes-theme";
  const root = document.documentElement;
  const preference = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  let saved = null;
  try { saved = localStorage.getItem(storageKey); } catch (_) { /* Storage can be unavailable. */ }
  if (saved !== "light" && saved !== "dark") saved = null;

  function applyTheme() {
    const theme = saved || (preference && preference.matches ? "dark" : "light");
    root.dataset.theme = theme;
    const button = document.getElementById("theme-toggle");
    if (button) {
      const next = theme === "dark" ? "light" : "dark";
      button.textContent = next === "dark" ? "Dark mode" : "Light mode";
      button.setAttribute("aria-label", "Switch to " + next + " mode");
    }
  }
  applyTheme();
  if (preference && preference.addEventListener) preference.addEventListener("change", applyTheme);

  function addToggle() {
    const header = document.querySelector(".header-inner");
    if (!header) return;
    const button = document.createElement("button");
    button.id = "theme-toggle";
    button.className = "theme-toggle";
    button.type = "button";
    button.addEventListener("click", function () {
      saved = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(storageKey, saved); } catch (_) { /* Keep the choice for this page. */ }
      applyTheme();
    });
    header.appendChild(button);
    applyTheme();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addToggle);
  else addToggle();
}());
