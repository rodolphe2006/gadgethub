import "./pannier.css";
import { useEffect, useState } from "react";
import { IoTrashBinOutline } from "react-icons/io5";
import { useModal } from "../../hooks/useModal";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";
import getCartItems from "../../firebase/getCartItems";
import removeFromCart from "../../firebase/removeItem";
import items from "../../assets/Data/Products.json";
import productDetails from "../../assets/Data/ProductsDetails.json";
import LoadingState from "../../compnents/loading/LoadingState";
import EmptyState from "../../compnents/Empty/EmptyState";
import { IoBagHandleOutline } from "react-icons/io5";
import ConfirmDelete from "../../compnents/ConfirmDelete/ConfirmDelete";

type ProductId = keyof typeof productDetails;

function Pannier() {
  const { openModal } = useModal();
  const [products, setProducts] = useState<typeof items>([]);
  const [removingProductId, setRemovingProductId] = useState<string | null>(
    null,
  );
  const [productToRemove, setProductToRemove] = useState<
    (typeof items)[number] | null
  >(null);
  const [isCartLoading, setIsCartLoading] = useState(true);
  const navigate = useNavigate();

  const { user, loading } = useAuth();
  const notification = useNotification();

  const quantity = 5;

  useEffect(() => {
    async function handleGetItems() {
      if (!user) return [];

      const response = await getCartItems(user.id);

      if (!response.success || !response.items) {
        return [];
      }

      return items.filter((product) => response.items.includes(product.id));
    }

    async function loadCart() {
      setIsCartLoading(true);
      try {
        const cartProducts = await handleGetItems();
        setProducts(cartProducts);
      } finally {
        setIsCartLoading(false);
      }
    }

    if (!loading && !user) {
      notification.setStatus("info");
      notification.setMessage({
        h1: "Connexion requise",
        p: "Veuillez vous connecter pour accéder à votre panier.",
      });
      notification.setDisplay(true);

      navigate("/", { replace: true });
      return;
    }

    if (user) {
      loadCart();
    }
  }, [loading, user, navigate, notification]);

  if (loading) {
    return <LoadingState message="Vérification de votre panier..." />;
  }

  if (!user) {
    return null;
  }

  async function handleRemoveItem() {
    if (!user || !productToRemove || removingProductId) return;

    const productId = productToRemove.id;
    setRemovingProductId(productId);

    try {
      const result = await removeFromCart(user.id, productId);

      if (!result.success) {
        notification.setStatus("error");
        notification.setMessage({
          h1: "Suppression impossible",
          p: "Impossible de retirer cet article du panier. Veuillez réessayer.",
        });
        notification.setDisplay(true);
        return;
      }

      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.id !== productId),
      );
      setProductToRemove(null);
      notification.setStatus("success");
      notification.setMessage({
        h1: "Article retiré",
        p: "L’article a été retiré de votre panier.",
      });
      notification.setDisplay(true);
    } finally {
      setRemovingProductId(null);
    }
  }

  function requestRemoveItem(
    event: React.MouseEvent<HTMLButtonElement>,
    product: (typeof items)[number],
  ) {
    event.stopPropagation();
    if (removingProductId) return;
    setProductToRemove(product);
  }

  return (
    <main className="pannier">
      <section className="card-container">
        {isCartLoading ? (
          <LoadingState message="Chargement de vos articles..." />
        ) : products.length === 0 ? (
          <EmptyState
            icon={<IoBagHandleOutline />}
            title="Votre panier est encore vide"
            description="Parcourez la boutique et ajoutez-y les articles qui vous plaisent."
            actionLabel="Explorer la boutique"
            onAction={() => navigate("/")}
          />
        ) : (
          products.map((product) => {
            const productId = product.id as ProductId;

            return (
              <div
                key={product.id}
                className="card"
                onClick={() => openModal(productId)}
              >
                <div className="card-img">
                  <img src={product.image} alt={product.shortDescription} />

                  <span>{product.condition}</span>
                </div>

                <div className="name-price">
                  <div className="name">
                    <h1>{product.name}</h1>

                    <p>{product.shortDescription}</p>

                    <p className="pieces">
                      <span>{quantity}</span> pieces
                    </p>
                  </div>

                  <div className="price-delete">
                    <h3>
                      {quantity * product.price}
                      {product.currency === "USD" ? "$" : "Fc"}
                    </h3>

                    <button
                      type="button"
                      aria-label={`Retirer ${product.name} du panier`}
                      title="Retirer du panier"
                      disabled={removingProductId === product.id}
                      aria-busy={removingProductId === product.id}
                      onClick={(event) => requestRemoveItem(event, product)}
                    >
                      <IoTrashBinOutline className="icon" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </section>
      {productToRemove && (
        <ConfirmDelete
          productName={productToRemove.name}
          isLoading={removingProductId === productToRemove.id}
          onCancel={() => setProductToRemove(null)}
          onConfirm={handleRemoveItem}
        />
      )}
    </main>
  );
}

export default Pannier;
