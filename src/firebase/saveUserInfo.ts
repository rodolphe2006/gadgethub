import { db } from "./firebase";
import { doc, setDoc, Timestamp } from "firebase/firestore";

interface UserType {
  name: string;
  phone: string;
  createdAt: Timestamp;
}

async function saveUserInfo(uid: string, data: UserType) {
  try {
    const userRef = doc(db, "users", uid);
    const result = await setDoc(userRef, data);

    return { status: true, message: result };
  } catch (error) {
    return {
      status: false,
      message: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export default saveUserInfo;
