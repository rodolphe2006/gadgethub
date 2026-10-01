import "./modal.css";
import { useState } from "react";
import { useModal } from "../../hooks/useModal";
import item from "../../assets/Data/ProductsDetails.json";
import { TiShoppingCart } from "react-icons/ti";
import { MdArrowForwardIos } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";
import addToCart from "../../firebase/addToCart";
import LoadingDots from "../loading/LoadingDots";
import { sendWhatsAppOrder } from "../../hooks/useWhatsapp";
import createOrder from "../../firebase/createOder";

function Modal() {
  const { open, closeModal, id } = useModal();
  const navigate = useNavigate();
  const { user } = useAuth();
  const notification = useNotification();
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isOrdering, setIsOrdering] = useState(false);

  const details = id ? item[id] : null;

  // Product actions require an account before they can affect the cart/order flow.
  const handleOrder = async () => {
    if (!user) {
      notification.setStatus("info");
      notification.setMessage({
        h1: "Connexion requise",
        p: "Veuillez vous connecter pour commander un article.",
      });
      notification.setDisplay(true);
      closeModal();
      navigate("/Authentication");
      return;
    }

    if (!details || !id || isOrdering) return;

    const whatsappPopup = window.open(
      "about:blank",
      "_blank",
      "noopener,noreferrer",
    );
    setIsOrdering(true);

    try {
      const orderProduct = {
        id,
        name: details.name,
        price: details.price,
        currency: details.currency,
        quantity: 1,
      };
      const customer = {
        name: user.name,
        phone: user.phone,
      };
      const result = await createOrder(user.id, [orderProduct], customer);

      if (!result.success) {
        if (whatsappPopup) whatsappPopup.close();
        notification.setStatus("error");
        notification.setMessage({
          h1: "Commande impossible",
          p: "Votre commande n’a pas pu être enregistrée. Veuillez réessayer.",
        });
        notification.setDisplay(true);
        return;
      }

      sendWhatsAppOrder([orderProduct], customer, whatsappPopup);
      notification.setStatus("info");
      notification.setMessage({
        h1: "Demande envoyée",
        p: "Votre commande a été enregistrée. Notre équipe vous répondra dans les plus brefs délais.",
      });
      notification.setDisplay(true);
    } finally {
      setIsOrdering(false);
    }
  };

  async function handleAddToCart() {
    if (!user) {
      notification.setStatus("info");
      notification.setMessage({
        h1: "Connexion requise",
        p: "Veuillez vous connecter pour ajouter cet article à votre panier.",
      });
      notification.setDisplay(true);
      closeModal();
      navigate("/Authentication");
      return;
    }

    if (!details || !id || isAddingToCart) return;

    setIsAddingToCart(true);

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
      setIsAddingToCart(false);
    }
  }

  if (!open || !details) {
    return (
      <main
        className={`modal ${open ? "modal-opened" : ""}`}
        onClick={closeModal}
      >
        <section className="modal-card" aria-hidden="true" />
      </main>
    );
  }

  return (
    <main className={`modal ${open && "modal-opened"}`} onClick={closeModal}>
      <section
        className="modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close" onClick={closeModal}>
          <IoMdClose />
        </button>
        <div className="Modal-img">
          {details.image && <img src={details.image} alt={details.name} />}
        </div>
        <div>
          <div className="modal-content">
            <h1>{details.name}</h1>
            <p>{details.description}</p>
            <div className="condi-price">
              <p>{details.condition}</p>
              <span>
                {details.price} {details.currency === "USD" ? "$" : "Fc"}
              </span>
            </div>
          </div>

          <div className="specif">
            <h3>spécifications</h3>

            {details.specifications.map((s, k) => (
              <div key={k}>
                {" "}
                <h4>{s.label}</h4> <p>{s.value}</p>{" "}
              </div>
            ))}
          </div>

          <div className="actions">
            <button
              className="to-panier"
              onClick={handleAddToCart}
              disabled={isAddingToCart}
              aria-busy={isAddingToCart}
              aria-label="Ajouter au panier"
              title="Ajouter au panier"
            >
              {isAddingToCart ? (
                <LoadingDots label="Ajout au panier en cours" />
              ) : (
                <TiShoppingCart className="actions-icon" />
              )}
            </button>
            <button
              className="order"
              onClick={handleOrder}
              disabled={isOrdering}
              aria-busy={isOrdering}
            >
              {isOrdering ? (
                <LoadingDots label="Envoi de la commande en cours" />
              ) : (
                <>
                  Commander
                  <MdArrowForwardIos className="actions-icon" />
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Modal;
