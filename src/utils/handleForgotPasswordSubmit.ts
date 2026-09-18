import { resetPassword } from "../firebase/auth";
import {
  validateForgotPasswordForm,
  type ForgotPasswordFormValues,
} from "./authValidation";

export async function handleForgotPasswordSubmit(
  form: ForgotPasswordFormValues,
) {
  const validation = validateForgotPasswordForm(form);

  if (!validation.success) {
    return {
      status: false,
      msg:
        validation.error.issues[0]?.message ||
        "Veuillez vérifier l'adresse e-mail saisie.",
    };
  }

  const result = await resetPassword(validation.data.email);

  if (!result.status) {
    return result;
  }

  return result;
}
