import { resetPassword } from "../firebase/auth";
import {
  validateForgotPasswordForm,
  type ForgotPasswordFormValues,
} from "./authValidation";

export async function handleForgotPasswordSubmit(
  form: ForgotPasswordFormValues,
  notify: (message: string) => void,
) {
  const validation = validateForgotPasswordForm(form);

  if (!validation.success) {
    notify(validation.error.issues.map((issue) => issue.message).join("\n"));
    return false;
  }

  const result = await resetPassword(validation.data.email);

  if (!result.status) {
    const message =
      result.error instanceof Error
        ? result.error.message
        : "Impossible d'envoyer le lien de réinitialisation.";
    notify(message);
    return false;
  }

  notify("Lien de réinitialisation envoyé avec succès !");
  return true;
}
