/* Persistent, accessible light/dark theme for this portfolio. Default: original light palette. */
(function () {
  "use strict";
  var key = "luis-nunez-portfolio-theme";
  var root = document.documentElement;
  var theme = "light";
  try { if (localStorage.getItem(key) === "dark") theme = "dark"; } catch (_) {}
  function apply(value) {
    theme = value === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    buttons.forEach(function (button) {
      var next = theme === "dark" ? "light" : "dark";
      button.setAttribute("aria-label", "Switch to " + next + " mode");
      button.querySelector("[data-theme-label]").textContent = next === "dark" ? "Dark mode" : "Light mode";
      button.querySelector(".theme-symbol").textContent = theme === "dark" ? "☀" : "◐";
    });
  }
  apply(theme);
  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    apply(theme);
    buttons.forEach(function (button) {
      button.hidden = false;
      button.addEventListener("click", function () {
        apply(theme === "dark" ? "light" : "dark");
        try { localStorage.setItem(key, theme); } catch (_) {}
      });
    });
  });
  window.addEventListener("storage", function (event) {
    if (event.key === key) apply(event.newValue === "dark" ? "dark" : "light");
  });
}());
