import "./itemGrid.css";
import { useRef, useLayoutEffect } from "react";
import { animateCards } from "../../animation/animateCard";
import { useModal } from "../../hooks/useModal";
import { useNavigate } from "react-router-dom";
import { TiShoppingCart } from "react-icons/ti";
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";
import { useProducts } from "../../contexts/Products/useProducts";

import productDetails from "../../assets/Data/ProductsDetails.json";
type ProductId = keyof typeof productDetails;

function ItemGrid() {
  const { openModal, setId } = useModal();
  const navigate = useNavigate();
  const { user } = useAuth();
  const notification = useNotification();
  const { filteredProducts } = useProducts();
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

  // Render the context's already-filtered list instead of fetching product data locally.
  const visibleItems = filteredProducts;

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
