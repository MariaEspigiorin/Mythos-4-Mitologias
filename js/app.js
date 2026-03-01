import { initHomeTransitions, openMyth, closeMyth } from "./homeTransitions.js";
import { initSectionNav } from "./sectionNav.js";
import { initRevealOnScroll } from "./revealOnScroll.js";
import { initBgMotion } from "./bgMotion.js";

function initLenis() {
  // Lenis
  if (typeof Lenis === "undefined") return null;

  const lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    smoothTouch: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  return lenis;
}

function bindBackButtons() {
  document.querySelectorAll('[data-action="back"]').forEach((btn) => {
    btn.addEventListener("click", () => closeMyth());
  });
}

function bindStripButtons() {
  document.querySelectorAll(".strip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const myth = btn.getAttribute("data-myth");
      openMyth(myth, btn);
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  const lenis = initLenis();

  initHomeTransitions({ lenis });
  initSectionNav({ lenis });
  initRevealOnScroll();
  initBgMotion();

  bindBackButtons();
  bindStripButtons();
});
