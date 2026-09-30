import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";
import { CiLogout } from "react-icons/ci";
import { logout as logoutUser } from "../../firebase/auth";
import { getAuthErrorMessage } from "../../utils/authNotification";
import "./logout.css";
import LoadingDots from "../loading/LoadingDots";

function Logout() {
  const { user } = useAuth();
  const notification = useNotification();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      const result = await logoutUser();

      notification.setStatus(result.status ? "success" : "error");
      notification.setMessage({
        h1: result.status ? "Déconnexion réussie" : "Déconnexion impossible",
        p: result.status
          ? "Vous êtes maintenant déconnecté."
          : getAuthErrorMessage(
              result,
              "Impossible de vous déconnecter. Veuillez réessayer.",
            ),
      });
      notification.setDisplay(true);
      if (result.status) navigate("/");
    } finally {
      setIsLoggingOut(false);
    }
  }

  if (!user) return null;

  return (
    <div className="logout">
      <div>
        <h3>{user.name}</h3>
        <span>
          {user.role === "customer" ? "Client GadgetHub" : "Admin GadgetHub"}
        </span>
      </div>
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        aria-busy={isLoggingOut}
      >
        {isLoggingOut ? <LoadingDots /> : <CiLogout className="icon" />}
        {isLoggingOut ? "Déconnexion..." : "Déconnexion"}
      </button>
    </div>
  );
}

export default Logout;
