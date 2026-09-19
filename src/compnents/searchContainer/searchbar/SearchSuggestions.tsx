import "./searchSuggestions.css";

type SearchResult = {
  id: string;
  name: string;
};

type Props = {
  results: SearchResult[];
  onSelect: (id: string) => void;
};

function SearchSuggestions({ results, onSelect }: Props) {
  if (results.length === 0) {
    return null;
  }

  return (
    <div
      className="search-suggestions"
      role="listbox"
      aria-label="Suggestions de recherche"
    >
      {results.map((result) => (
        <button
          type="button"
          className="search-suggestion"
          key={result.id}
          role="option"
          onClick={() => onSelect(result.id)}
        >
          <span>{result.name}</span>
        </button>
      ))}
    </div>
  );
}

export default SearchSuggestions;
