import { ModalContext } from "./ModalContext";
import { useState } from "react";

import productDetails from "../../assets/Data/ProductsDetails.json";
type ProductId = keyof typeof productDetails;

export default function ModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [id, setId] = useState<ProductId | null>(null);

  const openModal = (selectedId?: ProductId) => {
    if (selectedId !== undefined) {
      setId(selectedId);
    }
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setId(null);
  };

  return (
    <ModalContext.Provider
      value={{
        open,
        openModal,
        closeModal,
        setId,
        id,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}
