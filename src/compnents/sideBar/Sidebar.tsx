import "./sidebar.css";
import { CategoriesList } from "../../data/CategoriesList";
import { FaUser } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { FaPhoneAlt } from "react-icons/fa";
const actions = [
  { icon: <FaUser className="icon" /> },
  { icon: <TiShoppingCart className="icon" /> },
];
function Sidebar() {
  return (
    <div className="side-bar">
      <div className="categories-conatainer">
        <h2>categories</h2>
        <ul>
          {CategoriesList.map((category) => {
            const cleanCategory = category.trim();

            return <button key={cleanCategory}>{cleanCategory}</button>;
          })}
        </ul>
      </div>

      <div className="sidebar-cta">
        <div className="profil-cart">
          {actions.map((a, index) => (
            <button key={index}>{a.icon}</button>
          ))}
        </div>

        <button className="contact">
          <FaPhoneAlt /> Contact
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
