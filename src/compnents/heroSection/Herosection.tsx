import "./Herosection.css";
import "../../animation/animatedbg.css";
import arduinoImage from "../../assets/Rectangle 18.png";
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
  {
    image: arduinoImage,
    header: "Donnez vie à vos créations.",
    subtitle:
      "Arduino, ESP32, capteurs et composants électroniques pour transformer vos idées en projets concrets.",
    cta: "Découvrir",
    action: "",
  },
  {
    image: arduinoImage,
    header: "Les composants qui donnent vie à vos circuits.",
    subtitle:
      "Transistors, transformateurs, résistances, condensateurs et bien plus pour construire des solutions électroniques fiables.",
    cta: "Découvrir",
    action: "",
  },
  {
    image: phone,
    header: "Commandez en ligne, recevez sans déplacement.",
    subtitle:
      "Commandez vos matériels électroniques en quelques clics et recevez-les directement à votre adresse.",
    cta: "Se faire livrer",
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
      gsap.set(slides, { autoAlpha: 0 });
      gsap.set(slides[0], { autoAlpha: 1 });
      animateHeroSlide(slides[0]);

      let activeIndex = 0;
      const interval = window.setInterval(() => {
        const nextIndex = (activeIndex + 1) % slides.length;
        gsap.to(slides[activeIndex], {
          autoAlpha: 0,
          duration: 0.35,
          onComplete: () => {
            gsap.set(slides[nextIndex], { autoAlpha: 1 });
            animateHeroSlide(slides[nextIndex]);
          },
        });
        activeIndex = nextIndex;
      }, 8000);

      return () => window.clearInterval(interval);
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
