import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

export default function animateSidebar(element: HTMLElement) {
  const animation = gsap.fromTo(
    element,
    {
      opacity: 0,

      y: 200,
    },
    {
      opacity: 1,

      y: 0,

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
