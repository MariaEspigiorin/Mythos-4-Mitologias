export function initBgMotion() {
  const mist = document.querySelector(".hero__mist");
  if (!mist) return;

  gsap.to(mist, {
    x: 18,
    y: -10,
    duration: 12,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });

  gsap.to(mist, {
    opacity: 0.26,
    duration: 10,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
}
