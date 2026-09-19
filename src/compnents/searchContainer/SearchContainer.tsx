import SearchBar from "./searchbar/SearchBar";
import Categories from "./categories/Categories";
import "./searchContainer.css";

type Props = {
  onSelect: (id: string) => void;
  onSearch: (query: string) => void;
};

function SearchContainer({ onSelect, onSearch }: Props) {
  return (
    <div className="search-container">
      <SearchBar type="text" onSelect={onSelect} onSearch={onSearch} />
      <Categories />
    </div>
  );
}

export default SearchContainer;
