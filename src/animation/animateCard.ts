import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateCards(element: HTMLElement) {
  const cards = element.querySelectorAll(".items");

  const animation = gsap.fromTo(
    cards,
    {
      opacity: 0,
      y: 10,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: "power3.out",

      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none ",
      },
    },
  );

  return () => {
    animation.kill();
  };
}
