import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export default function aboutheroanimate(element: HTMLElement) {
  const title = element.querySelector("h1");
  const links = element.querySelectorAll("a");

  if (!title) return () => {};

  const words = SplitText.create(title, { type: "words" });
  const timeline = gsap.timeline();

  timeline
    .from(words.words, {
      opacity: 0,
      y: 34,
      duration: 0.7,
      stagger: 0.08,
      ease: "power3.out",
    })
    .fromTo(
      links,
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
      },
      "-=0.2",
    );

  return () => {
    timeline.kill();
    words.revert();
  };
}

