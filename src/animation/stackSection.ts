import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateStackSection(section: HTMLElement) {
  const cards = gsap.utils.toArray<HTMLElement>(".card", section);

  if (cards.length < 2) return () => undefined;

  gsap.set(cards, {
    yPercent: 105,
    scale: 0.92,
    opacity: 0,
    transformOrigin: "center center",
  });
  gsap.set(cards[0], { yPercent: 0, scale: 1, opacity: 1 });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: `+=${cards.length * 500}`,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });

  cards.slice(1).forEach((card, index) => {
    timeline
      .to(cards[index], { yPercent: -8, scale: 0.94, duration: 1 })
      .to(card, { yPercent: 0, scale: 1, opacity: 1, duration: 1 }, "<");
  });

  return () => timeline.kill();
}
