import "./Herosection.css";
import image from "../../assets/hero-image.png";

function Herosection() {
  return (
    <div className="heroSection">
      <div className="container-1">
        <div className="hero-text">
          <div>
            <h1>
              Tout votre matériel électronique.{" "}
              <span>Un seul endroit.</span>{" "}
            </h1>
            <p>
              Vos composants électroniques n'ont jamais été aussi proches de
              vous.
            </p>
          </div>
          <button className="cta-button">Contactez-nous</button>
        </div>
        <div className="hero-image">
          <img src={image} alt="phone image" />
        </div>
      </div>
    </div>
  );
}

export default Herosection;
