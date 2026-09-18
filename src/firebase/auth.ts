import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase";
import saveUserInfo from "./saveUserInfo";

import type { UserType } from "../types/userType";

export async function registerUser(
  email: string,
  password: string,
  data: UserType,
) {
  if (!email || !password) {
    return { msg: "Email and password are required.", status: false };
  }

  try {
    // Create Authentication account

    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    try {
      // Save Firestore profile
      const saveResult = await saveUserInfo(credential.user.uid, {
        ...data,
        id: credential.user.uid,
      });

      if (!saveResult.status) {
        throw new Error(
          typeof saveResult.message === "string"
            ? saveResult.message
            : "Impossible d'enregistrer le profil utilisateur.",
        );
      }

      return {
        status: true,
        user: credential.user,
      };
    } catch (error) {
      // Roll back Authentication if Firestore fails
      await credential.user.delete();

      throw error;
    }
  } catch (error) {
    return {
      status: false,
      message: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/////////////////////////////////////////////////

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

/////////////////////////////////////////////////////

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

/////////////////////////////////////////////////////

export async function logout() {
  try {
    const result = await signOut(auth);

    return { result, status: true };
  } catch (error) {
    return { error, status: false };
  }
}
