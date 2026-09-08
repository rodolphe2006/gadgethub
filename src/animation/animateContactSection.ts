import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateContactSection(section: HTMLElement) {
  const title = section.querySelector("h1");
  const subtitle = section.querySelector("p");
  const cta = section.querySelector(".cta");

  const animation = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none none",
    },
  });

  animation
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
    );

  if (cta) {
    animation.fromTo(
      cta,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.5",
    );
  }

  return () => {
    animation.kill();
  };
}
