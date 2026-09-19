import { confirmPasswordReset as firebaseConfirmPasswordReset } from "firebase/auth";
import { auth } from "./firebase";

export default function confirmPasswordReset(code: string, password: string) {
  return firebaseConfirmPasswordReset(auth, code, password);
}
