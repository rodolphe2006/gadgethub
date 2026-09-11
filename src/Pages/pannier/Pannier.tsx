import "./pannier.css";
import { IoTrashBinOutline } from "react-icons/io5";
import { FaChevronRight } from "react-icons/fa";
import items from "../../assets/Data/Products.json";
import productDetails from "../../assets/Data/ProductsDetails.json";
import { useModal } from "../../hooks/useModal";

type ProductId = keyof typeof productDetails;

function Pannier() {
  const { openModal } = useModal();
  const quantity = 5;
  const totalusd = 200;
  const totalfc = 20000;
  return (
    <main className="pannier">
      <div className="commander">
        <h1>
          Total | <span>{totalusd}$ </span> et <span>{totalfc}Fc</span>
        </h1>
        <button>
          Commander <FaChevronRight />
        </button>
      </div>

      <section className="card-conatiner">
        {items.map((i, k) => {
          const productId = i.id as ProductId;

          return (
            <div
              key={k}
              className="card"
              onClick={() => {
                openModal(productId);
              }}
            >
              <div className="card-img">
                <img src={i.image} alt={i.shortDescription} />
                <span>{i.condition}</span>
              </div>

              <div className="name-price">
                <div className="name">
                  <h1>{i.name}</h1>
                  <p>{i.shortDescription}</p>
                  <p className="pieces">
                    <span>{quantity}</span> pieces
                  </p>
                </div>
                <div className="price-delete">
                  <h3>
                    {quantity * i.price}
                    {i.currency === "USD" ? "$" : "Fc"}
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
