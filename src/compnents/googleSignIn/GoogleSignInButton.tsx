import { useState } from "react";
import { FaGoogle } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { signInWithGoogle } from "../../firebase/auth";
import useNotification from "../../hooks/useNotification";
import { getAuthErrorMessage } from "../../utils/authNotification";
import LoadingDots from "../loading/LoadingDots";

function GoogleSignInButton() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const notification = useNotification();

  async function handleGoogleSignIn() {
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      // The Firebase helper handles popup auth and creates the user's profile.
      const result = await signInWithGoogle();

      notification.setDisplay(true);
      notification.setStatus(result.status ? "success" : "error");
      notification.setMessage({
        h1: result.status ? "Connexion réussie" : "Connexion impossible",
        p: result.status
          ? "Vous êtes maintenant connecté avec Google."
          : getAuthErrorMessage(
              result,
              "Impossible de se connecter avec Google. Veuillez réessayer.",
            ),
      });

      if (result.status) {
        navigate("/");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <button
      type="button"
      className="google-btn"
      onClick={handleGoogleSignIn}
      disabled={isSubmitting}
      aria-busy={isSubmitting}
    >
      {isSubmitting ? (
        <LoadingDots />
      ) : (
        <>
          <FaGoogle className="google-icon" />
          Continuer avec Google
        </>
      )}
    </button>
  );
}

export default GoogleSignInButton;
