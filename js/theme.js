/* 日夜模式：參考 sql-lab-vit2605 的圓形 View Transition */
(function () {
  "use strict";

  var THEME_KEY = "qinghe-theme";

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  }

  function applyTheme(theme, persist) {
    var next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);

    var button = document.getElementById("theme-toggle");
    if (button) {
      button.setAttribute(
        "aria-label",
        next === "dark" ? "切換為白晝模式" : "切換為黑夜模式"
      );
      button.setAttribute(
        "title",
        next === "dark" ? "切換為白晝模式" : "切換為黑夜模式"
      );
    }

    if (persist !== false) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    }
  }

  function setThemeRevealOrigin(el) {
    var root = document.documentElement;
    var rect = el.getBoundingClientRect();
    var x = rect.left + rect.width / 2;
    var y = rect.top + rect.height / 2;
    var radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    root.style.setProperty("--theme-x", x.toFixed(1) + "px");
    root.style.setProperty("--theme-y", y.toFixed(1) + "px");
    root.style.setProperty("--theme-r", Math.ceil(radius) + "px");
  }

  function canUseViewTransition() {
    if (typeof document.startViewTransition !== "function") return false;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    // iOS / 觸控裝置上 View Transition 容易裁切主內容，改瞬切
    if (window.matchMedia && window.matchMedia("(max-width: 980px)").matches) {
      return false;
    }
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) {
      return false;
    }
    var ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/i.test(ua)) return false;
    return true;
  }

  function toggleThemeAnimated() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    var button = document.getElementById("theme-toggle");

    if (!button || !canUseViewTransition()) {
      applyTheme(next);
      return;
    }

    setThemeRevealOrigin(button);
    var transition = document.startViewTransition(function () {
      applyTheme(next);
    });
    if (transition && transition.finished) {
      transition.finished.catch(function () {});
    }
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  // 同步已由 <head> 內聯腳本設定的主題標籤
  applyTheme(currentTheme(), false);

  ready(function () {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    applyTheme(currentTheme(), false);
    button.addEventListener("click", function () {
      toggleThemeAnimated();
    });
  });

  window.QingheTheme = {
    apply: applyTheme,
    toggle: toggleThemeAnimated,
    current: currentTheme
  };
})();
