import { db } from "./firebase";
import { getDocs, collection } from "firebase/firestore";

async function getCartItems(uid: string) {
  try {
    const pannierRef = collection(
      db,
      "Gadgethub",
      "data",
      "users",
      uid,
      "pannier"
    );

    const snap = await getDocs(pannierRef);

    if (snap.empty) {
      return {
        success: true,
        items: [],
      };
    }

    const productIds = snap.docs.map((doc) => doc.id);

    return {
      success: true,
      items: productIds,
    };

  } catch (error) {
    return {
      success: false,
      error,
    };
  }
}

export default getCartItems;