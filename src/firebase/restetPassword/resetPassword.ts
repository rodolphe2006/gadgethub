import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase.ts";

export async function resetPassword(email: string) {
  try {
    if (email) {
      const result = await sendPasswordResetEmail(auth, email);

      return { result, status: true };
    }
    return { msg: "missing password or mail", status: false };
  } catch (error) {
    return { error, status: false };
  }
}
