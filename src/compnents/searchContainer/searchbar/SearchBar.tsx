import { IoSearchSharp } from "react-icons/io5";
import "./searchbar.css";

type Props = {
  type: React.HTMLInputTypeAttribute;
};
function SearchBar({ type }: Props) {
  return (
    <div className="SearchBar">
      <input type={type} placeholder="Recherche..." />

      {type === "mail" ? (
        <button className="subscribe-btn">S'inscrire</button>
      ) : (
        <button>
          <IoSearchSharp className="icon" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
