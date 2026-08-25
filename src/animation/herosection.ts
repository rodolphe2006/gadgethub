import { gsap } from "gsap";

export const animateHeroSlide = (slide: HTMLElement) => {
  const title = slide.querySelector("h1");
  const subtitle = slide.querySelector("p");
  const cta = slide.querySelector(".cta");
  const image = slide.querySelector(".image-hero");

  // Each timeline is scoped to one slide, so inactive slides never animate.
  return gsap
    .timeline()
    .fromTo(
      title,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
    )
    .fromTo(
      subtitle,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.5",
    )
    .fromTo(
      cta,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.5",
    )
    .fromTo(
      image,
      { y: 80, scale: 0.7, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.5",
    );
};
