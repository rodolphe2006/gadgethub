import "./mainBoutique.css";
import Sidebar from "../sideBar/Sidebar";
import ItemGrid from "../itemGrid/ItemGrid";

function Mainboutique() {
  return (
    <section className="main-boutique">
      <Sidebar />
      <ItemGrid />
    </section>
  );
}

export default Mainboutique;
