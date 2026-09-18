import { loginUser } from "../firebase/auth";
import { validateLoginForm, type LoginFormValues } from "./authValidation";

export async function handleLoginSubmit(form: LoginFormValues) {
  const validation = validateLoginForm(form);

  if (!validation.success) {
    return {
      status: false,
      msg:
        validation.error.issues[0]?.message ||
        "Veuillez vérifier les informations saisies.",
    };
  }

  const result = await loginUser(
    validation.data.email,
    validation.data.password,
  );

  if (!result.status) {
    return result;
  }

  return result;
}
