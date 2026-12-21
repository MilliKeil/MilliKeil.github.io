const slideshow = document.querySelector(".plastic-surgery-gallery");

if (slideshow) {
  function toggleSlideshow() {
    slideshow.classList.toggle("is-paused");
  }

  slideshow.addEventListener("click", toggleSlideshow);
  slideshow.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleSlideshow();
    }
  });

  const nextButton = document.querySelector(".plastic-surgery-next");
  nextButton?.addEventListener("click", () => {
    const animation = slideshow.getAnimations()[0];
    if (!animation) {
      return;
    }

    const container = slideshow.closest(".plastic-surgery-container");
    const trackBounds = slideshow.getBoundingClientRect();
    const maxOffset = trackBounds.width - container.clientWidth;
    if (maxOffset <= 0) {
      return;
    }

    const transform = getComputedStyle(slideshow).transform;
    const currentOffset = Math.max(
      0,
      Math.min(maxOffset, transform === "none" ? 0 : -new DOMMatrixReadOnly(transform).m41)
    );
    const imageOffsets = [...slideshow.querySelectorAll("img")].map(
      (image) => image.getBoundingClientRect().left - trackBounds.left
    );
    const targetOffsets = imageOffsets.map((offset) => Math.min(maxOffset, offset));
    const nextImageIndex = currentOffset >= maxOffset - 1
      ? -1
      : targetOffsets.findIndex((offset) => offset > currentOffset + 1);
    const targetOffset = nextImageIndex === -1 ? 0 : targetOffsets[nextImageIndex];
    const duration = animation.effect.getTiming().duration;

    slideshow.classList.add("is-paused");
    animation.currentTime = (targetOffset / maxOffset) * duration;
  });
}
