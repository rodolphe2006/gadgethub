import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);
export function animateHeader(element: HTMLElement) {
  const words = SplitText.create(element, { type: "words" });
  gsap.from(words.words, {
    opacity: 0,
    y: 40,
    rotation: 5,
    duration: 0.6,
    stagger: 0.1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".novelty h1",
      start: "top 80%",
      toggleActions: "play none none",
    },
  });
  return () => {
    words.revert();
  };
}
export function animateArrivals(element: HTMLDivElement) {
  const animation = gsap.fromTo(
    element,
    {
      opacity: 0,
      scale: 0.9,
      y: 200,
      filter: "blur(10px)",
    },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      ease: "power1",
      duration: 0.6,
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
