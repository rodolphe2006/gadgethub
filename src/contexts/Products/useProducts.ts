import { useContext } from "react";
import { ProductContext } from "./ProductContext";

export function useProducts() {
  // Fail early when a product consumer is mounted outside ProductProvider.
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error("useProducts must be used inside ProductProvider");
  }

  return context;
}
