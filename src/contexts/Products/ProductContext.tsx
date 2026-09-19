import { useCallback, useEffect, useMemo, useState } from "react";
import productsData from "../../assets/Data/Products.json";
import { ProductContext } from "./ProductContext";

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<typeof productsData>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [selectedProductId, setSelectedProductId] = useState("");

  useEffect(() => {
    let isActive = true;

    Promise.resolve(productsData).then((catalog) => {
      if (!isActive) return;

      setProducts(catalog);
      setIsLoading(false);
    });

    return () => {
      isActive = false;
    };
  }, []);

  // Derive categories from the product data so filters never drift from the catalog.
  const categories = useMemo(
    () => ["Toutes", ...new Set(products.map((product) => product.category))],
    [products],
  );

  // Keep search, category, and selected-product filtering in one shared list.
  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "Toutes" || product.category === selectedCategory;
      const matchesSearch =
        !normalizedQuery ||
        [product.name, product.shortDescription, product.category]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesProduct =
        !selectedProductId || product.id === selectedProductId;

      return matchesCategory && matchesSearch && matchesProduct;
    });
  }, [products, searchQuery, selectedCategory, selectedProductId]);

  // A text search clears a previous exact-product selection.
  const searchProducts = useCallback((query: string) => {
    setSearchQuery(query.trim());
    setSelectedProductId("");
  }, []);

  // Suggestions select one product by its stable id.
  const selectProduct = useCallback((id: string) => {
    setSelectedProductId(id);
    setSearchQuery("");
  }, []);

  // Category changes also clear an exact-product selection.
  const setCategory = useCallback((category: string) => {
    setSelectedCategory(category.trim() || "Toutes");
    setSelectedProductId("");
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedProductId("");
    setSelectedCategory("Toutes");
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        isLoading,
        filteredProducts,
        categories,
        searchQuery,
        selectedCategory,
        selectedProductId,
        searchProducts,
        selectProduct,
        setCategory,
        clearFilters,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
