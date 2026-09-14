import { createContext, type SetStateAction } from "react";
import productDetails from "../../assets/Data/ProductsDetails.json";
type ProductId = keyof typeof productDetails;
interface ModalContextType {
  id: ProductId | null;
  open: boolean;
  openModal: (selectedId?: ProductId) => void;
  closeModal: () => void;
  setId: React.Dispatch<SetStateAction<ProductId | null>>;
}

export const ModalContext = createContext<ModalContextType | null>(null);
