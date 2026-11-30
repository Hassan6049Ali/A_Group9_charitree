/**
 * Charitree Support Module - Shared Behavior
 * Mobile navigation and small helpers used on every page.
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
});

/**
 * Accessible Mobile Hamburger Drawer
 * Keeps aria-expanded synchronized and closes on Escape or outside clicks.
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("primary-nav");

  if (!toggleBtn || !navMenu) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    navMenu.classList.toggle("is-open", isOpen);
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen);
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a") && window.innerWidth <= 768) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      toggleBtn.getAttribute("aria-expanded") === "true" &&
      !event.target.closest(".site-header")
    ) {
      setOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && navMenu.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

/**
 * Safe JSON localStorage helpers
 */
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

/**
 * Format PKR amounts cleanly (e.g. Rs. 50,000)
 */
function formatPkr(amount) {
  return `Rs. ${Number(amount).toLocaleString("en-PK")}`;
}
