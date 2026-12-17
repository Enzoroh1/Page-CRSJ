const menuToggle = document.querySelector(".home2-menu-toggle");
const navigation = document.querySelector(".home2-navigation");
const dropdowns = document.querySelectorAll(".home2-dropdown");

dropdowns.forEach((dropdown) => {
  const dropdownTrigger = dropdown.querySelector("summary");
  const supportsHover = window.matchMedia("(hover: hover) and (min-width: 721px)");

  dropdown.addEventListener("focusout", (event) => {
    if (!dropdown.contains(event.relatedTarget)) {
      dropdown.open = false;
    }
  });

  if (supportsHover.matches) {
    dropdown.addEventListener("mouseenter", () => {
      dropdown.open = true;
    });

    dropdown.addEventListener("mouseleave", () => {
      if (!dropdown.contains(document.activeElement)) {
        dropdown.open = false;
      }
    });

    dropdownTrigger.addEventListener("click", (event) => {
      event.preventDefault();
      dropdown.open = true;
    });
  }

  dropdown.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      dropdown.open = false;
      dropdownTrigger.focus();
    }
  });
});

if (menuToggle && navigation) {
  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    navigation.classList.toggle("is-open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}
