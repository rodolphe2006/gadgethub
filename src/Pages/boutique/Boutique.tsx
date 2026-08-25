import Herosection from "../../compnents/heroSection/Herosection";
import Mainboutique from "../../compnents/Mainboutique/Mainboutique";
import Novelty from "../../compnents/novelty/Novelty";
import SearchContainer from "../../compnents/searchContainer/SearchContainer";

function Boutique() {
  return (
    <>
      <Herosection />
      <Novelty />
      <SearchContainer />
      <Mainboutique />
    </>
  );
}

export default Boutique;
