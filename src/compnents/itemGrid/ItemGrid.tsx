import "./itemGrid.css";
import { useRef, useLayoutEffect, useState } from "react";
import { animateCards } from "../../animation/animateCard";
import { useModal } from "../../hooks/useModal";
import { useNavigate } from "react-router-dom";
import { TiShoppingCart } from "react-icons/ti";
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";
import { useProducts } from "../../contexts/Products/useProducts";
import addToCart from "../../firebase/addToCart";
import LoadingDots from "../loading/LoadingDots";
import LoadingState from "../loading/LoadingState";
import EmptyState from "../Empty/EmptyState";
import { IoSearchOutline } from "react-icons/io5";
import productDetails from "../../assets/Data/ProductsDetails.json";
type ProductId = keyof typeof productDetails;

function ItemGrid() {
  const { openModal, setId } = useModal();
  const navigate = useNavigate();
  const { user } = useAuth();
  const notification = useNotification();
  const { filteredProducts, isLoading } = useProducts();
  const [addingProductId, setAddingProductId] = useState<string | null>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (cardsRef.current) {
      return animateCards(cardsRef.current);
    }
  }, []);

  const handleAddToCart = async (
    event: React.MouseEvent<HTMLButtonElement>,
    id: string,
  ) => {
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
    if (!user.id) return;

    setAddingProductId(id);

    try {
      const result = await addToCart(user.id, id);

      notification.setStatus(result.success ? "success" : "error");
      notification.setMessage({
        h1: result.success ? "Panier mis à jour" : "Ajout impossible",
        p: result.success
          ? (result.message ?? "L’article est disponible dans votre panier.")
          : "Impossible d’ajouter cet article. Veuillez réessayer.",
      });
      notification.setDisplay(true);
    } finally {
      setAddingProductId(null);
    }
  };

  // Render the context's already-filtered list instead of fetching product data locally.
  const visibleItems = filteredProducts;

  return (
    <section
      ref={cardsRef}
      id="boutique-item-grid"
      className={`item-grid${!isLoading && visibleItems.length === 0 ? " item-grid--empty" : ""}`}
    >
      {isLoading ? (
        <LoadingState message="Chargement du catalogue..." />
      ) : visibleItems.length === 0 ? (
        <EmptyState
          icon={<IoSearchOutline />}
          title="Aucun produit trouvé"
          description="Aucun article ne correspond à votre recherche pour le moment."
        />
      ) : (
        visibleItems.map((i, key) => (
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
                disabled={addingProductId === i.id}
                aria-busy={addingProductId === i.id}
                onClick={(event) => handleAddToCart(event, i.id)}
              >
                {addingProductId === i.id ? (
                  <LoadingDots label="Ajout au panier en cours" />
                ) : (
                  <TiShoppingCart className="cart-icon" />
                )}
              </button>
            </div>
          </div>
        ))
      )}
    </section>
  );
}

export default ItemGrid;
