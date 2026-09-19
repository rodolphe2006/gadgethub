import "./mainBoutique.css";
import Sidebar from "../sideBar/Sidebar";
import ItemGrid from "../itemGrid/ItemGrid";

type Props = {
  selectedProductId: string;
  searchQuery: string;
};

function Mainboutique({ selectedProductId, searchQuery }: Props) {
  return (
    <section className="main-boutique">
      <Sidebar />
      <ItemGrid
        selectedProductId={selectedProductId}
        searchQuery={searchQuery}
      />
    </section>
  );
}

export default Mainboutique;
