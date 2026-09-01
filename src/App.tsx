import { Route, Routes } from "react-router-dom";
import Authentication from "./Pages/Authentication/Authentication";
import Boutique from "./Pages/boutique/Boutique";
import Contact from "./Pages/contact/Contact";
import Pannier from "./Pages/pannier/Pannier";
import NavbarLayout from "./compnents/NavbarLayout";
function App() {
  return (
    <NavbarLayout>
      <Routes>
        <Route index element={<Boutique />} />
        <Route path="/Authentication" element={<Authentication />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Pannier" element={<Pannier />} />
      </Routes>
    </NavbarLayout>
  );
}

export default App;
