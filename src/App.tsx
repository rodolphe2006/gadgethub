import { Route, Routes } from "react-router-dom";
import Authentication from "./Pages/Authentication/Authentication";
import Boutique from "./Pages/boutique/Boutique";
import About from "./Pages/about/About";
import Pannier from "./Pages/pannier/Pannier";
import NavbarLayout from "./compnents/NavbarLayout";
import Modal from "./compnents/Modal/Modal";
import Notification from "./compnents/notification/Notification";
import ResetPassword from "./Pages/resetPassword/ResetPassword";
import Profil from "./compnents/Profil/Profil";
function App() {
  return (
    <>
      <Notification />
      <Modal />
      <NavbarLayout>
        <Routes>
          <Route index element={<Boutique />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/Authentication" element={<Authentication />} />\
          <Route path="/about" element={<About />} />
          <Route path="/Pannier" element={<Pannier />} />
        </Routes>
      </NavbarLayout>
    </>
  );
}

export default App;
