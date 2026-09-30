import { Timestamp } from "firebase/firestore";
import { registerUser } from "../firebase/auth";
import {
  validateRegisterForm,
  type RegisterFormValues,
} from "./authValidation";

export async function handleRegisterSubmit(form: RegisterFormValues) {
  const parsed = validateRegisterForm(form);

  if (!parsed.success) {
    return {
      status: false,
      msg:
        parsed.error.issues[0]?.message ||
        "Veuillez vérifier les informations saisies.",
    };
  }

  const result = await registerUser(parsed.data.email, parsed.data.password, {
    id: "",
    role: "customer",
    name: parsed.data.name,
    phone: parsed.data.phone,
    createdAt: Timestamp.now(),
  });

  if (!result.status) {
    return result;
  }

  return result;
}
