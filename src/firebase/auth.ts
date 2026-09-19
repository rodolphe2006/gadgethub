import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "./firebase";
import saveUserInfo from "./saveUserInfo";

import type { UserType } from "../types/userType";
import { Timestamp } from "firebase/firestore";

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
      // Auth and Firestore must share the same Firebase UID.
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
      // Do not leave an Auth account without its required profile.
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
      // The custom reset page receives Firebase's oobCode from this URL.
      const result = await sendPasswordResetEmail(auth, email, {
        url: `${window.location.origin}/reset-password`,
        handleCodeInApp: true,
      });

      return { result, status: true };
    }
    return { msg: "missing password or mail", status: false };
  } catch (error) {
    return { error, status: false };
  }
}

/////////////////////////////////////////////////////
export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);

    if (result.user) {
      try {
        const user = result.user;

        // Create the same UID-based profile for Google users.
        await saveUserInfo(user.uid, {
          id: user.uid,
          name: user.displayName ?? "Utilisateur",
          role: "customer",
          phone: user.phoneNumber,
          createdAt: Timestamp.now(),
        });
      } catch (error) {
        return { error, status: false };
      }
    }

    return { result, status: true };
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
