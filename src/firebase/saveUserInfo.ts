import { db } from "./firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import type { UserType } from "../types/userType";

async function saveUserInfo(uid: string, data: UserType) {
  try {
    // Keep all profiles under the shared Gadgethub/data/users/{uid} path.
    const userRef = doc(db, "Gadgethub", "data", "users", uid);

    const userSnap = await getDoc(userRef);
    let result;
    if (!userSnap.exists()) {
      result = await setDoc(userRef, data);
      return { status: true, message: result };
    }

    return { status: true, message: result };
  } catch (error) {
    return {
      status: false,
      message: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export default saveUserInfo;
