/**
 * Charitree Navigation & Shared UI Interactions
 * Handles desktop dropdown menus, mobile drawer toggle, accordions, and toast notifications.
 */
(function () {
  "use strict";

  const dropdownItems = Array.from(document.querySelectorAll("[data-dropdown]"));
  const mobileToggleBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const accordionButtons = Array.from(document.querySelectorAll("[data-accordion-toggle]"));
  const toastTriggers = Array.from(document.querySelectorAll("[data-toast-message]"));

  function closeAllDropdowns(exceptItem) {
    dropdownItems.forEach((item) => {
      if (item !== exceptItem) {
        item.classList.remove("is-open");
        const btn = item.querySelector(".nav-dropdown-toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  dropdownItems.forEach((item) => {
    const toggle = item.querySelector(".nav-dropdown-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !item.classList.contains("is-open");
      closeAllDropdowns(item);
      item.classList.toggle("is-open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-dropdown]")) {
      closeAllDropdowns(null);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllDropdowns(null);
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
        setMobileDrawer(false);
      }
    }
  });

  function setMobileDrawer(isOpen) {
    if (!mobileDrawer || !mobileToggleBtn) return;
    mobileDrawer.classList.toggle("is-open", isOpen);
    mobileToggleBtn.setAttribute("aria-expanded", String(isOpen));
    mobileToggleBtn.textContent = isOpen ? "✕" : "☰";
    mobileToggleBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }

  if (mobileToggleBtn && mobileDrawer) {
    mobileToggleBtn.addEventListener("click", () => {
      const nextState = !mobileDrawer.classList.contains("is-open");
      setMobileDrawer(nextState);
    });
  }

  accordionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".mobile-accordion");
      if (!parent) return;
      const isOpen = parent.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  let toastTimer = null;
  function showToast(message) {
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
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  toastTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const msg = trigger.getAttribute("data-toast-message");
      if (trigger.getAttribute("href") === "#") {
        event.preventDefault();
      }
      if (msg) showToast(msg);
      closeAllDropdowns(null);
    });
  });

  window.CharitreeUI = {
    showToast,
  };
})();
