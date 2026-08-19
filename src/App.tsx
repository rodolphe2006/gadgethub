import { Route, Routes } from "react-router-dom";
import About from "./Pages/about/About";
import Boutique from "./Pages/boutique/Boutique";
import Contact from "./Pages/contact/Contact";
import NavbarLayout from "./compnents/NavbarLayout";
function App() {
  return (
    <NavbarLayout>
      <Routes>
        <Route index element={<Boutique />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </NavbarLayout>
  );
}

export default App;
