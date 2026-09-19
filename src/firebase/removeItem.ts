import { db } from "./firebase";
import { deleteDoc, doc } from "firebase/firestore";

async function removeFromCart(uid: string, productId: string) {
  try {
    const itemRef = doc(
      db,
      "Gadgethub",
      "data",
      "users",
      uid,
      "pannier",
      productId
    );

    await deleteDoc(itemRef);

    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,
      error,
    };
  }
}

export default removeFromCart;