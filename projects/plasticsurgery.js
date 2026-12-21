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
}
