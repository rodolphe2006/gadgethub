import { useEffect, useRef, useState } from "react";
import "./categories.css";
import { useProducts } from "../../../contexts/Products/useProducts";

function Categories() {
  const { categories, selectedCategory, setCategory } = useProducts();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const categoriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (!categoriesRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  function selectCategory(category: string, index: number) {
    // Keep the mobile selector and the product grid synchronized.
    setCategory(category);
    setActiveIndex(index);
    setIsOpen(false);
  }

  return (
    <div className="categories" ref={categoriesRef}>
      <h2 id="category-label">Category :</h2>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-labelledby="category-label"
        className="category-trigger"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span>{selectedCategory}</span>
        <span
          aria-hidden="true"
          className={`category-chevron${isOpen ? " is-open" : ""}`}
        />
      </button>

      {isOpen && (
        <ul
          className="category-menu"
          role="listbox"
          aria-labelledby="category-label"
        >
          {categories.map((category, index) => {
            const cleanCategory = category.trim();

            return (
              <li
                aria-selected={selectedCategory === cleanCategory}
                className={`category-option${activeIndex === index ? " is-active" : ""}`}
                key={cleanCategory}
                onClick={() => selectCategory(cleanCategory, index)}
                onMouseEnter={() => setActiveIndex(index)}
                role="option"
              >
                {cleanCategory}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Categories;
