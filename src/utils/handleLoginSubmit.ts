import { loginUser } from "../firebase/auth";
import { validateLoginForm, type LoginFormValues } from "./authValidation";

export async function handleLoginSubmit(
  form: LoginFormValues,
  notify: (message: string) => void,
) {
  const validation = validateLoginForm(form);

  if (!validation.success) {
    notify(validation.error.issues.map((issue) => issue.message).join("\n"));
    return false;
  }

  const result = await loginUser(
    validation.data.email,
    validation.data.password,
  );

  if (!result.status) {
    const message =
      result.error instanceof Error
        ? result.error.message
        : "Impossible de se connecter pour le moment.";
    notify(message);
    return false;
  }

  notify("Connexion réussie !");
  return true;
}
