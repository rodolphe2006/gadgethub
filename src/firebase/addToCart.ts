import { db } from "./firebase";
import { getDoc, setDoc, doc } from "firebase/firestore";

async function addToCart(uid: string, productId: string) {
  try {
    if (!uid || !productId) {
      return { success: false, message: "Identifiant utilisateur ou produit manquant." };
    }

    const itemRef = doc(
      db,
      "Gadgethub",
      "data",
      "users",
      uid,
      "pannier",
      productId,
    );
    const snap = await getDoc(itemRef);

    if (!snap.exists()) {
      await setDoc(itemRef, { id: productId, quantity: 1 });
      return { success: true, message: "Article ajouté au panier." };
    }

    return { success: true, message: "Cet article est déjà dans votre panier." };
  } catch (error) {
    return { success: false, error };
  }
}

export default addToCart;
