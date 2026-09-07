import "./about.css";
import "../../animation/animatedbg.css";
import { FaAngleRight } from "react-icons/fa";
import { useLayoutEffect, useRef } from "react";
import aboutheroanimate from "../../animation/aboutheroAnimate";
import { animateStackSection } from "../../animation/stackSection";
import { sectioncontent, link } from "../../data/sectionContent";
import { steps } from "../../data/CommentAcheter";
import Input from "../../compnents/input/Input";
import { contactInfo } from "../../data/contactInfo";
import { SiWhatsapp } from "react-icons/si";
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
const input = ["name", "mail", "tel"] as const;

function About() {
  const heroRef = useRef<HTMLElement | null>(null);
  const stackSectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!heroRef.current) return;

    return aboutheroanimate(heroRef.current);
  }, []);

  useLayoutEffect(() => {
    if (!stackSectionRef.current) return;

    return animateStackSection(stackSectionRef.current);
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

      {sectioncontent.map((c, k) => (
        <section key={k} id={c.id} className="about-sections">
          <h1>{c.h1}</h1>
          <p>{c.p}</p>
        </section>
      ))}

      <section ref={stackSectionRef} className="stack-section" id="C-A">
        <h1> Comment acheter chez Gadgethub </h1>
        <div className="cards">
          {steps.map((s, k) => (
            <div key={k} className={`card `}>
              <span>{s.id}</span>
              <div className="img">
                <img src={s.img} alt="" />
              </div>

              <div className={`descript  ${s.class}`}>
                <h2>{s.title}</h2>
                <p>{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section">
        <div>
          <h1>
            Une question ? <br /> Besoin d'un composant spécifique ?
          </h1>
          <p>Notre équipe est disponible pour vous accompagner.</p>
        </div>

        <button>Contacter-nous</button>
      </section>
      <section className="feed-back">
        <div>
          <h1>Laissez un feedback </h1>
          <p> Votre avis nous aide à améliorer nos services. </p>
        </div>

        <div className="feed-back-container">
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
                <Input type={i} key={k} />
              ))}
            </div>
            <div>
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
