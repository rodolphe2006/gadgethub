import items from "../../assets/Data/Products.json";
import "./itemGrid.css";
import { useRef, useLayoutEffect } from "react";
import { animateCards } from "../../animation/animateCard";
import { useModal } from "../../hooks/useModal";
import { useNavigate } from "react-router-dom";
import { TiShoppingCart } from "react-icons/ti";
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";

import productDetails from "../../assets/Data/ProductsDetails.json";
type ProductId = keyof typeof productDetails;

type Props = {
  selectedProductId?: string;
  searchQuery?: string;
};

function ItemGrid({ selectedProductId, searchQuery = "" }: Props) {
  const { openModal, setId } = useModal();
  const navigate = useNavigate();
  const { user } = useAuth();
  const notification = useNotification();
  const cardsRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (cardsRef.current) {
      return animateCards(cardsRef.current);
    }
  }, []);

  const handleAddToCart = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    // Keep card clicks separate from the protected add-to-cart action.
    if (!user) {
      notification.setStatus("info");
      notification.setMessage({
        h1: "Connexion requise",
        p: "Veuillez vous connecter pour ajouter un article à votre panier.",
      });
      notification.setDisplay(true);
      navigate("/Authentication");
      return;
    }

    alert("Article ajouté au panier.");
  };

  // An id selects one product; a text query keeps every matching product.
  const visibleItems = selectedProductId
    ? items.filter((item) => item.id === selectedProductId)
    : searchQuery
      ? items.filter((item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()),
        )
      : items;

  return (
    <section ref={cardsRef} id="boutique-item-grid" className="item-grid">
      {visibleItems.map((i, key) => (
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
            <button
              type="button"
              aria-label="Ajouter au panier"
              title="Ajouter au panier"
              onClick={handleAddToCart}
            >
              <TiShoppingCart className="cart-icon" />
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default ItemGrid;
