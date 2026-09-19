import { IoSearchSharp } from "react-icons/io5";
import { useState } from "react";
import "./searchbar.css";
import useSearch from "../../../hooks/useSearch";
import SearchSuggestions from "./SearchSuggestions";
type Props = {
  type: React.HTMLInputTypeAttribute;
  onSelect?: (id: string) => void;
  onSearch?: (query: string) => void;
};
function SearchBar({ type, onSelect, onSearch }: Props) {
  const [searched, setSearched] = useState<string>("");
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);

  const result = useSearch(searched);

  // Suggestions select one product; the search button submits the full query.
  function handleSearchChange(value: string) {
    setSearched(value);
    if (!value.trim()) {
      onSelect?.("");
    }
  }

  function handleSelect(id: string) {
    setSearched(result.find((item) => item.id === id)?.name ?? "");
    setIsSuggestionsOpen(false);
    onSelect?.(id);
  }

  function handleSearch() {
    setIsSuggestionsOpen(false);
    onSearch?.(searched.trim());
  }

  function handleBlur(event: React.FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsSuggestionsOpen(false);
    }
  }

  return (
    <div className="SearchBar" onBlur={handleBlur}>
      <input
        type={type}
        placeholder="Recherche..."
        value={searched}
        onFocus={() => setIsSuggestionsOpen(true)}
        onChange={(e) => handleSearchChange(e.target.value)}
      />

      {type === "text" && onSelect && isSuggestionsOpen && (
        <SearchSuggestions results={result} onSelect={handleSelect} />
      )}

      {type === "mail" ? (
        <button className="subscribe-btn">S'inscrire</button>
      ) : (
        <button
          type="button"
          aria-label="Lancer la recherche"
          onClick={handleSearch}
        >
          <IoSearchSharp className="icon" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
