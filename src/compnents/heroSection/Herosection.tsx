import "./Herosection.css";
import "../../animation/animatedbg.css";

import { animateHeroSlide } from "../../animation/herosection";
import phone from "../../assets/Rectangle 17.png";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const heroContents = [
  {
    image: phone,
    header: "Tout l’électronique dans le creux de votre main.",
    subtitle:
      "Découvrez une large sélection de composants électroniques pour donner vie à vos projets.",
    cta: "Explorer",
    action: "",
  },
];

function Herosection() {
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const slides = slideRefs.current.filter(
      (slide): slide is HTMLDivElement => slide !== null,
    );
    if (!slides.length) return;

    const context = gsap.context(() => {
      gsap.set(slides[0], { autoAlpha: 1 });
      animateHeroSlide(slides[0]);
    });

    return () => context.revert();
  }, []);

  return (
    <section className="heroSection aurora-bg">
      {heroContents.map((d, index) => (
        <div
          className="container"
          key={d.header}
          ref={(slide) => {
            slideRefs.current[index] = slide;
          }}
          aria-hidden={index !== 0}
        >
          <div className="header">
            <div>
              <h1>{d.header}</h1>
              <p>{d.subtitle}</p>
            </div>
            <button className="cta">{d.cta}</button>
          </div>

          <div className="image-container">
            <img src={d.image} alt={d.image} className="image-hero" />
          </div>
        </div>
      ))}

      <div></div>
    </section>
  );
}

export default Herosection;
