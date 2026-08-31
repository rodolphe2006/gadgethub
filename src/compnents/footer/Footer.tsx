import { Link } from "react-router-dom";
import "./footer.css";
import SearchBar from "../searchContainer/searchbar/SearchBar";

import img from "../../assets/Gadgethub.png";
const links = ["Contact", "Panier", "Boutique"];
function Footer() {
  return (
    <footer>
      <div className="logo">
        <img src={img} alt="" />
      </div>
      <div className="footer-container">
        <div className="follow-liens">
          <div className="lien-rapides">
            <h1>Liens rapides</h1>
            <ul>
              {links.map((l, key) => (
                <Link to="#" key={key}>
                  {l}
                </Link>
              ))}
            </ul>
          </div>

          <div className="follow">
            <h1>Suivez-nous</h1>
            <a href="https://www.tiktok.com/@gadgethub3107?is_from_webapp=1&sender_device=pc">
              TikTok
            </a>
          </div>
        </div>

        <div className="subscribe">
          <h1>Restez informé</h1>
          <SearchBar type="mail" />
          <p>
            Recevez nos nouveautés, offres et actualités directement dans votre
            boîte mail.
          </p>
        </div>
      </div>

      <div className="last">
        <p>© 2026 Gadgethub. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export default Footer;
