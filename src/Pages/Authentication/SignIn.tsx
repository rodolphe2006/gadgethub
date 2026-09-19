import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../compnents/input/Input";
import { handleRegisterSubmit } from "../../utils/handleRegisterSubmit.ts";
import useNotification from "../../hooks/useNotification.ts";
import { getAuthErrorMessage } from "../../utils/authNotification.ts";
import LoadingDots from "../../compnents/loading/LoadingDots";
import GoogleSignInButton from "../../compnents/googleSignIn/GoogleSignInButton";

type SignInProps = {
  onLogin: () => void;
};

const fields = ["name", "mail", "tel", "password"] as const;

function SignIn({ onLogin }: SignInProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const notification = useNotification();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  async function handleRegisterUser(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const result = await handleRegisterSubmit(form);

      notification.setDisplay(true);
      notification.setStatus(result.status ? "success" : "error");
      notification.setMessage({
        h1: result.status ? "Compte créé" : "Création impossible",
        p: result.status
          ? "Votre compte a été créé avec succès."
          : getAuthErrorMessage(
              result,
              "Impossible de créer votre compte. Veuillez réessayer.",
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
    <div className="auth-content">
      <div className="head">
        <h1> Créer un compte </h1>
        <p>Créez votre compte et commandez vos produits en toute simplicité.</p>
      </div>
      <form onSubmit={handleRegisterUser}>
        {fields.map((field, key) => (
          <Input
            key={key}
            type={field}
            name={
              field === "mail" ? "email" : field === "tel" ? "phone" : field
            }
            value={
              field === "name"
                ? form.name
                : field === "mail"
                  ? form.email
                  : field === "tel"
                    ? form.phone
                    : form.password
            }
            onChange={handleChange}
          />
        ))}

        <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? <LoadingDots /> : "Créer un compte "}
        </button>
      </form>

      <GoogleSignInButton />

      <p className="create">
        Déjà un compte ? <button onClick={onLogin}> Se connecter </button>
      </p>
    </div>
  );
}

export default SignIn;
