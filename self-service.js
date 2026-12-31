const marqueeSlides = [...document.querySelectorAll(".marquee-slide")];
const marqueeControls = [...document.querySelectorAll(".marquee-control")];
const marquee = document.querySelector(".property-marquee");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeMarqueeSlide = 0;
let slideshowTimer;

function showMarqueeSlide(index) {
  activeMarqueeSlide = (index + marqueeSlides.length) % marqueeSlides.length;
  marqueeSlides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeMarqueeSlide;
    slide.hidden = !isActive;
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });
  marqueeControls.forEach((control, controlIndex) => {
    control.setAttribute("aria-pressed", String(controlIndex === activeMarqueeSlide));
  });
}

marqueeControls.forEach((control, index) => {
  control.addEventListener("click", () => showMarqueeSlide(index));
});

function startMarqueeSlideshow() {
  window.clearInterval(slideshowTimer);
  if (
    reduceMotion ||
    document.hidden ||
    marquee.matches(":hover") ||
    marquee.contains(document.activeElement)
  ) return;
  slideshowTimer = window.setInterval(() => showMarqueeSlide(activeMarqueeSlide + 1), 6500);
}

marquee.addEventListener("mouseenter", () => window.clearInterval(slideshowTimer));
marquee.addEventListener("mouseleave", startMarqueeSlideshow);
marquee.addEventListener("focusin", () => window.clearInterval(slideshowTimer));
marquee.addEventListener("focusout", event => {
  if (!marquee.contains(event.relatedTarget)) startMarqueeSlideshow();
});

document.addEventListener("visibilitychange", () => {
  window.clearInterval(slideshowTimer);
  if (!document.hidden) startMarqueeSlideshow();
});

showMarqueeSlide(activeMarqueeSlide);
startMarqueeSlideshow();
