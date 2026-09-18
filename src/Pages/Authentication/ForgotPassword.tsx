import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import Input from "../../compnents/input/Input";
import { handleForgotPasswordSubmit } from "../../utils/handleForgotPasswordSubmit";
import useNotification from "../../hooks/useNotification.ts";
import { getAuthErrorMessage } from "../../utils/authNotification.ts";
import LoadingDots from "../../compnents/loading/LoadingDots";

type ForgotPasswordProps = {
  onBack: () => void;
};

const fields = ["mail"] as const;

function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [form, setForm] = useState({ email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const notification = useNotification();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const result = await handleForgotPasswordSubmit(form);

      notification.setDisplay(true);
      notification.setStatus(result.status ? "success" : "error");
      notification.setMessage({
        h1: result.status ? "E-mail envoyé" : "Envoi impossible",
        p: result.status
          ? "Consultez votre boîte de réception pour réinitialiser votre mot de passe."
          : getAuthErrorMessage(
              result,
              "Impossible d'envoyer le lien. Veuillez réessayer.",
            ),
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-content">
      <div className="head">
        <h1> Mot de passe oublié ? </h1>
        <p>Entrez votre email pour recevoir un lien de réinitialisation.</p>
      </div>
      <form onSubmit={handleSubmit}>
        {fields.map((field, key) => (
          <Input
            key={key}
            type={field}
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        ))}
        <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? <LoadingDots /> : " Envoyer le lien "}
        </button>
      </form>

      <button onClick={onBack} className="back">
        <FaArrowLeft />
      </button>
    </div>
  );
}

export default ForgotPassword;
