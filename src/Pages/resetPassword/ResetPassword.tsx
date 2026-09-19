import "./resetPassword.css";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import confirmPasswordReset from "../../firebase/confirmPasswordReset";
import Input from "../../compnents/input/Input";
import LoadingDots from "../../compnents/loading/LoadingDots";
import useNotification from "../../hooks/useNotification";
import { getAuthErrorMessage } from "../../utils/authNotification";
import { validateResetPasswordForm } from "../../utils/authValidation";

function ResetPassword() {
  const [form, setForm] = useState({ password: "", confirmation: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const notification = useNotification();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    // Zod validates password strength and confirms both fields match.
    const validation = validateResetPasswordForm(form);
    if (!validation.success) {
      notification.setDisplay(true);
      notification.setStatus("error");
      notification.setMessage({
        h1: "Mot de passe invalide",
        p:
          validation.error.issues[0]?.message ||
          "Veuillez vérifier les mots de passe saisis.",
      });
      return;
    }

    const code = searchParams.get("oobCode");
    if (!code) {
      notification.setDisplay(true);
      notification.setStatus("error");
      notification.setMessage({
        h1: "Lien invalide",
        p: "Ce lien de réinitialisation est invalide ou incomplet.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await confirmPasswordReset(code, validation.data.password);

      notification.setDisplay(true);
      notification.setStatus("success");
      notification.setMessage({
        h1: "Mot de passe modifié",
        p: "Votre mot de passe a été réinitialisé. Vous pouvez vous connecter.",
      });
      navigate("/Authentication");
    } catch (error) {
      notification.setDisplay(true);
      notification.setStatus("error");
      notification.setMessage({
        h1: "Réinitialisation impossible",
        p: getAuthErrorMessage(
          { error },
          "Ce lien a peut-être expiré. Demandez un nouveau lien de réinitialisation.",
        ),
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="Auth aurora-bg">
      <section className="Auth-container">
        <div className="auth-content">
          <div className="head">
            <h1>Réinitialiser le mot de passe</h1>
            <p>
              Choisissez un nouveau mot de passe pour sécuriser votre compte.
            </p>
          </div>
          <form onSubmit={handleSubmit}>
            <Input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
            <Input
              type="password"
              name="confirmation"
              value={form.confirmation}
              onChange={handleChange}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? <LoadingDots /> : "Modifier le mot de passe"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ResetPassword;
