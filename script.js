(() => {
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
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

const sponsorsViewport = document.querySelector(".sponsors__viewport");
const sponsorsTrack = document.querySelector(".sponsors__track");
const sponsorsPrevious = document.querySelector("[data-sponsors-prev]");
const sponsorsNext = document.querySelector("[data-sponsors-next]");
const sponsorsPagination = document.querySelector("[data-sponsors-pagination]");

if (sponsorsViewport && sponsorsTrack && sponsorsPrevious && sponsorsNext && sponsorsPagination) {
  let sponsorPageCount = 0;
  let sponsorDots = [];

  const renderSponsorPagination = () => {
    sponsorPageCount = Math.max(1, Math.ceil(sponsorsViewport.scrollWidth / sponsorsViewport.clientWidth));
    sponsorsPagination.replaceChildren();

    for (let pageIndex = 0; pageIndex < sponsorPageCount; pageIndex += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "sponsors__dot";
      dot.setAttribute("aria-label", `Ir a la página ${pageIndex + 1} de colaboradores`);
      dot.setAttribute("aria-current", pageIndex === 0 ? "true" : "false");
      dot.addEventListener("click", () => {
        const maxScroll = sponsorsViewport.scrollWidth - sponsorsViewport.clientWidth;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        sponsorsViewport.scrollTo({
          left: sponsorPageCount > 1 ? (maxScroll * pageIndex) / (sponsorPageCount - 1) : 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      });
      sponsorsPagination.append(dot);
    }

    sponsorDots = [...sponsorsPagination.querySelectorAll(".sponsors__dot")];
    updateSponsorControls();
  };

  const updateSponsorControls = () => {
    sponsorsPrevious.disabled = sponsorsViewport.scrollLeft <= 1;
    sponsorsNext.disabled =
      sponsorsViewport.scrollLeft + sponsorsViewport.clientWidth >= sponsorsViewport.scrollWidth - 1;

    const maxScroll = sponsorsViewport.scrollWidth - sponsorsViewport.clientWidth;
    const activePage =
      maxScroll > 1
        ? Math.round((sponsorsViewport.scrollLeft / maxScroll) * (sponsorPageCount - 1))
        : 0;

    sponsorDots.forEach((dot, index) => {
      dot.setAttribute("aria-current", String(index === activePage));
    });
  };

  const scrollSponsors = (direction) => {
    const firstCard = sponsorsTrack.querySelector(".sponsor-card");
    if (!firstCard) {
      return;
    }

    const gap = Number.parseFloat(getComputedStyle(sponsorsTrack).columnGap) || 0;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sponsorsViewport.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  sponsorsPrevious.addEventListener("click", () => scrollSponsors(-1));
  sponsorsNext.addEventListener("click", () => scrollSponsors(1));
  sponsorsViewport.addEventListener("scroll", updateSponsorControls);
  window.addEventListener("resize", renderSponsorPagination);
  renderSponsorPagination();
}
})();
