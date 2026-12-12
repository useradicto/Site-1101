(function () {
  var THEME_KEY = "theme";

  function storageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* Private mode and blocked storage should still switch the theme. */
    }
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncThemeColor(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", theme === "dark" ? "#141413" : "#FAF9F6");
  }

  function paintToggle(button, theme) {
    var value = button.querySelector(".theme-toggle__value");
    if (value) value.textContent = theme === "dark" ? "Dark" : "Light";
    button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    button.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    if (persist) storageSet(THEME_KEY, theme);
    syncThemeColor(theme);
    var button = document.querySelector("#theme-toggle");
    if (button) paintToggle(button, theme);
  }

  function initTheme() {
    var button = document.querySelector("#theme-toggle");
    var theme = currentTheme();
    applyTheme(theme, false);
    if (!button) return;
    button.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  function initMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector("#site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function showFallback(img) {
    if (!img.isConnected || img.getAttribute("data-fallback-applied") === "true") return;
    img.setAttribute("data-fallback-applied", "true");

    var alt = (img.getAttribute("alt") || "").trim();
    var fallback = document.createElement("div");
    fallback.className = "img-fallback";

    var width = Number(img.getAttribute("width"));
    var height = Number(img.getAttribute("height"));
    if (width > 0 && height > 0) fallback.style.aspectRatio = width + " / " + height;

    var label = document.createElement("p");
    label.className = "img-fallback__label";
    label.textContent = "Image unavailable";

    var caption = document.createElement("p");
    caption.className = "img-fallback__caption";
    caption.textContent = alt || "Untitled image";

    fallback.append(label, caption);
    img.replaceWith(fallback);
  }

  function initImages(root) {
    var images = (root || document).querySelectorAll("img");
    images.forEach(function (img) {
      if (img.getAttribute("data-fallback-armed") === "true") return;
      img.setAttribute("data-fallback-armed", "true");
      img.addEventListener("error", function () {
        showFallback(img);
      });
      if (img.complete && img.naturalWidth === 0) showFallback(img);
    });
  }

  function initYear() {
    var slot = document.querySelector("[data-year]");
    if (slot) slot.textContent = String(new Date().getFullYear());
  }

  function initMonogramToggle() {
    var button = document.querySelector("[data-monogram-toggle]");
    var value = document.querySelector("[data-monogram-value]");
    if (!button || !value) return;

    button.addEventListener("click", function () {
      var showGitHub = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", showGitHub ? "true" : "false");
      button.setAttribute(
        "aria-label",
        showGitHub ? "Show location: Baku · AZ" : "Show GitHub: @useradicto"
      );
      value.textContent = showGitHub ? "GitHub: @useradicto" : "Baku · AZ";
    });
  }

  function legacyCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    try {
      field.select();
      if (!document.execCommand("copy")) {
        throw new Error("Clipboard copy was not permitted.");
      }
    } finally {
      field.remove();
    }
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        legacyCopy(text);
      });
    }
    return Promise.resolve().then(function () {
      legacyCopy(text);
    });
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-email]").forEach(function (button) {
      button.addEventListener("click", function () {
        var widget = button.closest(".contact-widget");
        var status = widget && widget.querySelector("[data-copy-status]");
        var email = button.getAttribute("data-copy-email");

        button.disabled = true;
        button.textContent = "Copying…";
        if (status) status.textContent = "";

        copyText(email).then(function () {
          button.textContent = "Copied";
          button.classList.add("is-copied");
          if (status) status.textContent = "Copied to clipboard.";
          window.setTimeout(function () {
            button.textContent = "Copy";
            button.classList.remove("is-copied");
            button.disabled = false;
          }, 1800);
        }).catch(function () {
          button.textContent = "Copy";
          button.disabled = false;
          if (status) status.textContent = "Copy failed. Select and copy the email address instead.";
        });
      });
    });
  }

  initTheme();
  initMenu();
  initImages(document);
  initYear();
  initMonogramToggle();
  initCopyButtons();
})();
