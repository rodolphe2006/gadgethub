import { doc, setDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "./firebase";
import type { OrderCustomer, OrderProduct } from "../types/oderType";

async function createOrder(
  userId: string,
  products: OrderProduct[],
  customer: OrderCustomer,
) {
  try {
    if (!userId || products.length === 0) {
      return {
        success: false,
        message: "Informations de commande manquantes.",
      };
    }

    const ordersRef = collection(db, "Gadgethub", "data", "orders");

    const orderRef = doc(ordersRef);

    await setDoc(orderRef, {
      orderId: orderRef.id,

      customerId: userId,

      customerName: customer.name,

      customerPhone: customer.phone,

      products,

      createdAt: Timestamp.now(),
    });

    return { success: true, orderId: orderRef.id };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Création de commande impossible.",
    };
  }
}

export default createOrder;
