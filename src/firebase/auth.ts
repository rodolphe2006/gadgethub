import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase";

export async function registerUser(email: string, password: string) {
  try {
    if (email && password) {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      return { result, status: true };
    }
    return { msg: "missing password or mail", status: false };
  } catch (error) {
    return { error, status: false };
  }
}
export async function loginUser(email: string, password: string) {
  try {
    if (email && password) {
      const result = await signInWithEmailAndPassword(auth, email, password);

      return { result, status: true };
    }
    return { msg: "missing password or mail", status: false };
  } catch (error) {
    return { error, status: false };
  }
}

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

export async function logout() {
  try {
    const result = await signOut(auth);

    return { result, status: true };
  } catch (error) {
    return { error, status: false };
  }
}
