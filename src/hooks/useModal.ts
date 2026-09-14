import { useContext } from "react";
import { ModalContext } from "../contexts/Modal/ModalContext";

export function useModal() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}
