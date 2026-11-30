/**
 * Charitree Navigation & Shared UI Interactions
 * Matches main branch's header (.menu-toggle / #primary-nav), footer year,
 * and toast notifications (window.CharitreeUI.showToast).
 */
(function () {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");

  function setMenuOpen(isOpen) {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    nav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const currentlyOpen = menuButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && nav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuButton.focus();
      }
    });
  }

  const yearText = String(new Date().getFullYear());
  document.querySelectorAll("[data-year], #current-year").forEach((node) => {
    node.textContent = yearText;
  });

  let fallbackTimer = null;
  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (region) {
      const toast = document.createElement("div");
      toast.className = "toast-message";
      toast.textContent = message;
      region.appendChild(toast);
      window.setTimeout(() => toast.remove(), 3400);
      return;
    }

    let toast = document.getElementById("charitree-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "charitree-toast";
      toast.className = "toast-banner";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(fallbackTimer);
    fallbackTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  document.querySelectorAll("[data-toast-message]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const msg = trigger.getAttribute("data-toast-message");
      if (trigger.getAttribute("href") === "#") {
        event.preventDefault();
      }
      if (msg) showToast(msg);
    });
  });

  window.CharitreeUI = {
    showToast,
  };

  // Dropdown menus in the shared navigation
  const closeDropdowns = () => {
    document.querySelectorAll(".nav-item.is-open").forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".nav-dropdown-btn").setAttribute("aria-expanded", "false");
    });
  };
  document.querySelectorAll(".nav-dropdown-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const item = btn.closest(".nav-item");
      const willOpen = !item.classList.contains("is-open");
      closeDropdowns();
      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav-item")) closeDropdowns();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDropdowns();
  });
})();
