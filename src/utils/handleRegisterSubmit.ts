import { Timestamp } from "firebase/firestore";
import { registerUser } from "../firebase/auth";
import {
  validateRegisterForm,
  type RegisterFormValues,
} from "./authValidation";

export async function handleRegisterSubmit(
  form: RegisterFormValues,
  notify: (message: string) => void,
) {
  const parsed = validateRegisterForm(form);

  if (!parsed.success) {
    notify(parsed.error.issues.map((issue) => issue.message).join("\n"));
    return false;
  }

  const result = await registerUser(parsed.data.email, parsed.data.password, {
    id: "",
    role: "user",
    name: parsed.data.name,
    phone: parsed.data.phone,
    createdAt: Timestamp.now(),
  });

  if (!result.status) {
    notify(result.message ?? "Une erreur est survenue pendant l'inscription.");
    return false;
  }

  notify("Compte créé avec succès !");
  return true;
}
