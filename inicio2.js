const menuToggle = document.querySelector(".home2-menu-toggle");
const navigation = document.querySelector(".home2-navigation");
const clubDropdown = document.querySelector(".home2-dropdown");

if (clubDropdown) {
  const dropdownTrigger = clubDropdown.querySelector("summary");
  const supportsHover = window.matchMedia("(hover: hover) and (min-width: 721px)");

  clubDropdown.addEventListener("focusout", (event) => {
    if (!clubDropdown.contains(event.relatedTarget)) {
      clubDropdown.open = false;
    }
  });

  if (supportsHover.matches) {
    clubDropdown.addEventListener("mouseenter", () => {
      clubDropdown.open = true;
    });

    clubDropdown.addEventListener("mouseleave", () => {
      if (!clubDropdown.contains(document.activeElement)) {
        clubDropdown.open = false;
      }
    });

    dropdownTrigger.addEventListener("click", (event) => {
      event.preventDefault();
      clubDropdown.open = true;
    });
  }

  clubDropdown.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      clubDropdown.open = false;
      dropdownTrigger.focus();
    }
  });
}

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
