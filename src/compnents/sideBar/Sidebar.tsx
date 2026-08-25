import "./sidebar.css";
import { CategoriesList } from "../../data/CategoriesList";



function Sidebar() {
  return (
    <div className="side-bar">
      <div className="categories-conatainer">
        <h2>categories</h2>
        <ul>
          {CategoriesList.map((category) => {
            const cleanCategory = category.trim();

            return <button key={cleanCategory}>{cleanCategory}</button>;
          })}
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
