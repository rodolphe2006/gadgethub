import "./about.css";
import "../../animation/animatedbg.css";
import { FaAngleRight } from "react-icons/fa";
import { useLayoutEffect, useRef, useState } from "react";
import aboutheroanimate from "../../animation/aboutheroAnimate";

import { sectioncontent, link } from "../../data/sectionContent";
import { steps } from "../../data/CommentAcheter";
import Input from "../../compnents/input/Input";
import { contactInfo } from "../../data/contactInfo";
import { animateCards } from "../../animation/animateCard";
import { animateContactSection } from "../../animation/animateContactSection";
import animateSidebar from "../../animation/animateSidebar";

const input = ["name", "mail", "tel"] as const;

function About() {
  const [formValues, setFormValues] = useState({ name: "", mail: "", tel: "" });
  const heroRef = useRef<HTMLElement | null>(null);
  const stackSectionRef = useRef<HTMLElement | null>(null);
  const aboutSectionsRef = useRef<HTMLElement | null>(null);

  const cardsRef = useRef<HTMLDivElement>(null);
  const contactSectionRef = useRef<HTMLElement | null>(null);
  const feedbackIntroRef = useRef<HTMLDivElement>(null);
  const feedbackContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!cardsRef.current) return;
    return animateCards(cardsRef.current);
  }, []);

  useLayoutEffect(() => {
    if (!cardsRef.current) return;

    return animateCards(cardsRef.current);
  }, []);

  useLayoutEffect(() => {
    if (!contactSectionRef.current) return;

    return animateContactSection(contactSectionRef.current);
  }, []);

  useLayoutEffect(() => {
    if (!feedbackIntroRef.current) return;

    return animateContactSection(feedbackIntroRef.current);
  }, []);

  useLayoutEffect(() => {
    if (!feedbackContainerRef.current) return;

    return animateSidebar(feedbackContainerRef.current);
  }, []);

  useLayoutEffect(() => {
    if (!aboutSectionsRef.current) return;

    return animateSidebar(aboutSectionsRef.current);
  }, []);

  useLayoutEffect(() => {
    if (!heroRef.current) return;

    return aboutheroanimate(heroRef.current);
  }, []);

  return (
    <main className="about">
      <section ref={heroRef} className="hero-about aurora-bg">
        <h1>
          À propos de <span>Gadgethub</span>
        </h1>
        <ul>
          {link.map((l, k) => (
            <a href={l.to} key={k}>
              {l.title}
              <FaAngleRight />
            </a>
          ))}
        </ul>
      </section>
      <section ref={aboutSectionsRef}>
        {sectioncontent.map((c, k) => (
          <div key={k} id={c.id} className="about-sections">
            <h1>{c.h1}</h1>
            <p>{c.p}</p>
          </div>
        ))}
      </section>

      <section ref={stackSectionRef} className="stack-section" id="C-A">
        <h1> Comment acheter chez Gadgethub </h1>
        <div className="cards" ref={cardsRef}>
          {steps.map((s, k) => (
            <div key={k} className="items card-stack-section">
              <span>{s.id}</span>
              <h2>{s.title}</h2>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section ref={contactSectionRef} className="contact-section" id="C-N">
        <div>
          <h1>
            Une question ? <br /> Besoin d'un composant spécifique ?
          </h1>
          <p>Notre équipe est disponible pour vous accompagner.</p>
        </div>

        <button className="cta">Contacter-nous</button>
      </section>
      <section className="feed-back">
        <div className="about-img"></div>
        <div ref={feedbackIntroRef}>
          <h1>Laissez un feedback </h1>
          <p> Votre avis nous aide à améliorer nos services. </p>
        </div>

        <div ref={feedbackContainerRef} className="feed-back-container">
          <div className="contact-info">
            {contactInfo.map((c, k) => (
              <div key={k}>
                <h3>{c.title}</h3>
                <p>{c.value1}</p>
                {c.value2 && <p>{c.value2}</p>}
                <p>{c.value}</p>
              </div>
            ))}
          </div>
          <form action="">
            <div className="inputs">
              {" "}
              {input.map((i, k) => (
                <Input
                  key={k}
                  type={i}
                  name={i}
                  value={formValues[i]}
                  onChange={(event) =>
                    setFormValues({ ...formValues, [i]: event.target.value })
                  }
                />
              ))}
            </div>
            <div className="envoyer">
              <textarea name="" id="" placeholder="Ecrivez Ici"></textarea>
              <button>Envoyer</button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default About;
