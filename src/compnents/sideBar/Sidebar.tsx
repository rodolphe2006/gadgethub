import "./sidebar.css";
import { useProducts } from "../../contexts/Products/useProducts";

function Sidebar() {
  const { categories, selectedCategory, setCategory } = useProducts();

  // Desktop category buttons update the same global filter as mobile categories.
  return (
    <div className="side-bar">
      <div className="categories-conatainer">
        <h2>categories</h2>
        <ul>
          {categories.map((category) => {
            return (
              <button
                key={category}
                className={selectedCategory === category ? "active" : ""}
                onClick={() => setCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
