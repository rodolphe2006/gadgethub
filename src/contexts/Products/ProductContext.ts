import { createContext } from "react";
import type { Product } from "./ProductContext.types";

export type ProductContextValue = {
  products: Product[];
  isLoading: boolean;
  filteredProducts: Product[];
  categories: string[];
  searchQuery: string;
  selectedCategory: string;
  selectedProductId: string;
  searchProducts: (query: string) => void;
  selectProduct: (id: string) => void;
  setCategory: (category: string) => void;
  clearFilters: () => void;
};

// Shared product state consumed by the boutique, search, and category controls.
export const ProductContext = createContext<ProductContextValue | null>(null);
