import Herosection from "../../compnents/heroSection/Herosection";
import Mainboutique from "../../compnents/Mainboutique/Mainboutique";
import Novelty from "../../compnents/novelty/Novelty";
import SearchContainer from "../../compnents/searchContainer/SearchContainer";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

function Boutique() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedProductId = searchParams.get("product") ?? "";
  const searchQuery = searchParams.get("search") ?? "";

  // Bring results into view whether the search started on mobile or the navbar.
  useEffect(() => {
    if (!selectedProductId && !searchQuery) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById("boutique-item-grid")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [searchQuery, selectedProductId]);

  return (
    <>
      <Herosection />
      <Novelty />
      <SearchContainer
        onSelect={(id) => {
          if (id) {
            setSearchParams({ product: id });
          } else {
            setSearchParams({});
          }
        }}
        onSearch={(query) => {
          setSearchParams(query ? { search: query } : {});
        }}
      />
      <Mainboutique
        selectedProductId={selectedProductId}
        searchQuery={searchQuery}
      />
    </>
  );
}

export default Boutique;
