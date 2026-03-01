export function initRevealOnScroll() {
  const els = document.querySelectorAll("[data-reveal]");
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;

        gsap.to(e.target, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
        });

        io.unobserve(e.target);
      });
    },
    { threshold: 0.15 },
  );

  els.forEach((el) => io.observe(el));
}
