/**
 * Get Help dropdown in the main navigation.
 * Click opens or closes the menu without leaving the page; hover also opens it on desktop.
 */
document.addEventListener("DOMContentLoaded", () => {
  const dropdowns = document.querySelectorAll(".nav-dropdown");

  const setOpen = (dropdown, isOpen) => {
    dropdown.classList.toggle("is-open", isOpen);
    dropdown.querySelector(".nav-dropdown__btn").setAttribute("aria-expanded", String(isOpen));
  };

  dropdowns.forEach((dropdown) => {
    const button = dropdown.querySelector(".nav-dropdown__btn");
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      setOpen(dropdown, !dropdown.classList.contains("is-open"));
    });
  });

  document.addEventListener("click", () => dropdowns.forEach((d) => setOpen(d, false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") dropdowns.forEach((d) => setOpen(d, false));
  });
});
