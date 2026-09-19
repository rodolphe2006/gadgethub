import items from "../assets/Data/Products.json";

function useSearch(searched: string) {
  if (!searched.trim()) return [];

  const result = items.filter((item) =>
    item.name.toLowerCase().includes(searched.toLowerCase()),
  );

  const names = result.map((i) => ({
    name: i.name,
    id: i.id,
  }));

  return names;
}

export default useSearch;
