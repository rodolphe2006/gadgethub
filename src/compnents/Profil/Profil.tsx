import "./Profil.css";
import useAuth from "../../hooks/useAuth";
import { FaPenAlt } from "react-icons/fa";

function Profil() {
  const { user } = useAuth();
  return (
    <main className="profil">
      <div className="profil-container">
        <div className="enhancer">
          <div className="name-email">
            <span>R</span>
            <h1>{user?.name}</h1>{" "}
            <p>
              {user?.role == "customer"
                ? "Client GadgetHub"
                : "Administrateur GadgetHub"}
            </p>
          </div>
        </div>
        <div className="edit-container">
          {" "}
          <button className="edit">
            <FaPenAlt className="icon" />
            Modifier
          </button>
        </div>

        <div></div>
      </div>
    </main>
  );
}

export default Profil;
