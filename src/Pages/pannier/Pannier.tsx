import "./pannier.css";
import { useEffect, useState } from "react";
import { IoTrashBinOutline } from "react-icons/io5";
import { useModal } from "../../hooks/useModal";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";
import getCartItems from "../../firebase/getCartItems";
import items from "../../assets/Data/Products.json";
import productDetails from "../../assets/Data/ProductsDetails.json";

type ProductId = keyof typeof productDetails;

function Pannier() {
  const { openModal } = useModal();
  const [products, setProducts] = useState<typeof items>([]);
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
      const cartProducts = await handleGetItems();
      setProducts(cartProducts);
    }

    if (!loading && !user) {
      notification.setStatus("info");
      notification.setMessage({
        h1: "Connexion requise",
        p: "Veuillez vous connecter pour accéder à votre panier.",
      });
      notification.setDisplay(true);

      navigate("/Authentication", { replace: true });
      return;
    }

    if (user) {
      loadCart();
    }
  }, [loading, user, navigate, notification]);

  if (loading || !user) {
    return null;
  }

  return (
    <main className="pannier">
      <section className="card-container">
        {products.map((product, index) => {
          const productId = product.id as ProductId;

          return (
            <div
              key={index}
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

                  <button>
                    <IoTrashBinOutline className="icon" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}

export default Pannier;
