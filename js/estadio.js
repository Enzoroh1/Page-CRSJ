(() => {
  const gallery = document.querySelector("[data-stadium-gallery]");

  if (!gallery) {
    return;
  }

  const image = gallery.querySelector("[data-stadium-gallery-image]");
  const caption = gallery.querySelector("[data-stadium-caption]");
  const selectors = Array.from(document.querySelectorAll("[data-stadium-slide]"));
  const previous = gallery.querySelector("[data-stadium-previous]");
  const next = gallery.querySelector("[data-stadium-next]");
  let activeIndex = selectors.findIndex((selector) => selector.getAttribute("aria-pressed") === "true");

  if (!image || !caption || selectors.length === 0 || !previous || !next) {
    return;
  }

  if (activeIndex < 0) {
    activeIndex = 0;
  }

  const showSlide = (index) => {
    activeIndex = (index + selectors.length) % selectors.length;
    const activeSelector = selectors[activeIndex];

    image.src = activeSelector.dataset.image;
    image.alt = activeSelector.dataset.alt;
    caption.textContent = activeSelector.dataset.caption;

    selectors.forEach((selector, selectorIndex) => {
      selector.setAttribute("aria-pressed", String(selectorIndex === activeIndex));
    });
  };

  selectors.forEach((selector, index) => {
    selector.addEventListener("click", () => showSlide(index));
  });

  previous.addEventListener("click", () => showSlide(activeIndex - 1));
  next.addEventListener("click", () => showSlide(activeIndex + 1));
})();
