import { db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";
import type { UserType } from "../types/userType";
async function getUserInfo(uid: string) {
  if (!uid) return;

  try {
    const userReference = doc(db, "Gadgethub", "data", "users", uid);

    const snapshot = await getDoc(userReference);

    if (!snapshot.exists()) {
      return {
        status: false,
        data: null,
        message: "User not found",
      };
    }

    return { status: true, data: snapshot.data() as UserType };
  } catch (error) {
    return {
      status: false,
      data: null,
      message: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export default getUserInfo;
