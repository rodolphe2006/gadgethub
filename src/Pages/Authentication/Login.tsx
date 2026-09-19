import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useNotification from "../../hooks/useNotification.ts";
import Input from "../../compnents/input/Input";
import { handleLoginSubmit } from "../../utils/handleLoginSubmit.ts";
import { getAuthErrorMessage } from "../../utils/authNotification.ts";
import LoadingDots from "../../compnents/loading/LoadingDots";
import GoogleSignInButton from "../../compnents/googleSignIn/GoogleSignInButton";

type LoginProps = {
  onCreateAccount: () => void;
  onForgotPassword: () => void;
};

const fields = ["mail", "password"] as const;

function Login({ onCreateAccount, onForgotPassword }: LoginProps) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const notification = useNotification();

  async function handleRegisterUser(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const result = await handleLoginSubmit(form);

      notification.setDisplay(true);
      notification.setStatus(result.status ? "success" : "error");
      notification.setMessage({
        h1: result.status ? "Connexion réussie" : "Connexion impossible",
        p: result.status
          ? "Vous êtes maintenant connecté à votre compte."
          : getAuthErrorMessage(
              result,
              "Impossible de vous connecter. Veuillez réessayer.",
            ),
      });

      if (result.status) {
        navigate("/");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="auth-content Login">
      <div className="auth-content">
        <div className="head">
          <h1> Se connecter </h1>
          <p> Connectez-vous à votre compte </p>
        </div>
        <form onSubmit={handleRegisterUser}>
          {fields.map((field, key) => (
            <Input
              key={key}
              type={field}
              name={field === "mail" ? "email" : "password"}
              value={field === "mail" ? form.email : form.password}
              onChange={handleChange}
            />
          ))}
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? <LoadingDots /> : " Se connecter "}
          </button>
        </form>
        <button onClick={onForgotPassword} className="forgot-password">
          Mot de passe oublié ?{" "}
        </button>

        <GoogleSignInButton />
        <div>
          {" "}
          <p className="create">
            Pas encore de compte ?{" "}
            <button onClick={onCreateAccount}> Créer un compte </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
