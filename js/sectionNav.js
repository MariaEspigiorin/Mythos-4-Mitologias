export function initSectionNav({ lenis }) {
  const buttons = document.querySelectorAll("[data-goto]");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sel = btn.getAttribute("data-goto");
      const target = document.querySelector(sel);
      if (!target) return;

      const offset = 90;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      // Fallback
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(top);
      } else {
        window.scrollTo({ top, behavior: "smooth" });
      }

      const blocks = Array.from(document.querySelectorAll(".block"));
      blocks.forEach((b) => b.classList.remove("is-focus", "is-dim"));

      target.classList.add("is-focus");
      blocks
        .filter((b) => b !== target)
        .forEach((b) => b.classList.add("is-dim"));

      window.setTimeout(() => {
        blocks.forEach((b) => b.classList.remove("is-dim", "is-focus"));
      }, 900);
    });
  });
}
