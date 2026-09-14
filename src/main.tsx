import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import ModalProvider from "./contexts/Modal/ModalProvider.tsx";
import NotificationProvider from "./contexts/Notif/NotificationProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <NotificationProvider>
        <ModalProvider>
          <App />
        </ModalProvider>
      </NotificationProvider>
    </BrowserRouter>
  </StrictMode>,
);
