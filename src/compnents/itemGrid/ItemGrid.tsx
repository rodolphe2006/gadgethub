import items from "../../assets/Data/Products.json";
import "./itemGrid.css";
import { useRef, useLayoutEffect } from "react";
import { animateCards } from "../../animation/animateCard";
import { useModal } from "../../hooks/useModal";

import productDetails from "../../assets/Data/ProductsDetails.json";
type ProductId = keyof typeof productDetails;

function ItemGrid() {
  const { openModal, setId } = useModal();
  const cardsRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (cardsRef.current) {
      return animateCards(cardsRef.current);
    }
  }, []);

  return (
    <section ref={cardsRef} className="item-grid">
      {items.map((i, key) => (
        <div
          key={key}
          className="items"
          onClick={() => {
            openModal(i.id as ProductId);
            setId(i.id as ProductId);
          }}
        >
          <span className="condition">{i.condition}</span>
          <div className="item-image">
            <img src={i.image} alt="item image" />
          </div>
          <div className="description">
            <h2>{i.name}</h2>
            <p>{i.shortDescription}</p>
          </div>
          <div className="price-action">
            <span>{`${i.price} ${i.currency === "USD" ? "$" : "Fc"}`}</span>
            <button>Acheter</button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default ItemGrid;
