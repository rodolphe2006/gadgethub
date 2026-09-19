import items from "../assets/Data/Products.json";

function useSearchByCategory(categ: string) {
  if (!categ.trim()) return [];

  const result = items.filter((item) =>
    item.name.toLowerCase().includes(categ.toLowerCase()),
  );

  return result;
}

export default useSearchByCategory;
