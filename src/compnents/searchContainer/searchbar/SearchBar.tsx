import { IoSearchSharp } from "react-icons/io5";
import "./searchbar.css";
function SearchBar() {
  return (
    <div className="SearchBar">
      <input type="text" placeholder="Recherche..." />

      <button>
        <IoSearchSharp className="icon" />
      </button>
    </div>
  );
}

export default SearchBar;
