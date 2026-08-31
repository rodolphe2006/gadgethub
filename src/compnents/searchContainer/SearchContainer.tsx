import SearchBar from "./searchbar/SearchBar";
import Categories from "./categories/Categories";
import "./searchContainer.css";
function SearchContainer() {
  return (
    <div className="search-container">
      <SearchBar type="text" />
      <Categories />
    </div>
  );
}

export default SearchContainer;
