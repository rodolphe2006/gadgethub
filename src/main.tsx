import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import ModalProvider from "./contexts/Modal/ModalProvider.tsx";
import NotificationProvider from "./contexts/Notif/NotificationProvider.tsx";
import AuthenticationProvider from "./contexts/Authentication/Authentication.tsx";
import { ProductProvider } from "./contexts/Products/ProductContext.tsx";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthenticationProvider>
        <NotificationProvider>
          {/* Product filters are available to the whole application. */}
          <ProductProvider>
            <ModalProvider>
              <App />
            </ModalProvider>
          </ProductProvider>
        </NotificationProvider>
      </AuthenticationProvider>
    </BrowserRouter>
  </StrictMode>,
);
