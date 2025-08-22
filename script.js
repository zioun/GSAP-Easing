// initialize gsap scroll Trigger
gsap.registerPlugin(ScrollTrigger);

// basic animation
document.addEventListener("DOMContentLoaded", () => {
  gsap.to(".box", {
    x: 200,
    duration: 2,
  });
});
