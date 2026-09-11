import "./modal.css";
import { useModal } from "../../hooks/useModal";
import item from "../../assets/Data/ProductsDetails.json";
import { TiShoppingCart } from "react-icons/ti";
import { MdArrowForwardIos } from "react-icons/md";
import { IoMdClose } from "react-icons/io";

function Modal() {
  const { open, closeModal, id } = useModal();

  const details = id ? item[id] : null;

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
            <button className="to-panier">
              <TiShoppingCart className="actions-icon" />
            </button>
            <button className="order">
              Commander
              <MdArrowForwardIos className="actions-icon" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Modal;
