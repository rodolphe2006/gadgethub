import "./sidebar.css";
import { CategoriesList } from "../../data/CategoriesList";
import { useLayoutEffect, useRef } from "react";
import animateSidebar from "../../animation/animateSidebar";

function Sidebar() {
  const sideBarRef = useRef(null);

  useLayoutEffect(() => {
    if (sideBarRef.current) {
      animateSidebar(sideBarRef.current);
    }
  }, []);
  return (
    <div className="side-bar" ref={sideBarRef}>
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
