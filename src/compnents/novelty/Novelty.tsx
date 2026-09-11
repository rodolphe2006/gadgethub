import "./novelty.css";

import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { useNoveltyCarousel } from "./useNoveltyCarousel";
import Products from "../../assets/Data/Products.json";
import productDetails from "../../assets/Data/ProductsDetails.json";
import { useModal } from "../../hooks/useModal";

type ProductId = keyof typeof productDetails;

function Novelty() {
  const { openModal } = useModal();
  const {
    titleRef,
    scrollAreaRef,
    containerRef,
    currentPage,
    currentItemIndex,
    isLaptop,
    ITEMS_PER_PAGE,
    scroll,
  } = useNoveltyCarousel({ items: Products, itemsPerPage: 3 });

  return (
    <section className="novelty">
      <h1 ref={titleRef}>Nos dernières Nouveautés</h1>
      <div className="novelty-scroll-area" ref={scrollAreaRef}>
        <div className="container-2" ref={containerRef}>
          {Products.map((i) => {
            const productId = i.id as ProductId;

            return (
              <div
                key={productId}
                className="item-container"
                onClick={() => {
                  openModal(productId);
                }}
              >
                <div className="box">
                  <div className="img-container">
                    <img src={i.image} alt="item image" />
                  </div>

                  <h3>{i.name}</h3>
                  <span>{i.condition}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="navigate">
          {" "}
          <button onClick={() => scroll(-1)}>
            <FaChevronLeft />
          </button>{" "}
          <button onClick={() => scroll(1)}>
            <FaChevronRight />
          </button>
        </div>

        <div className="indicators">
          {isLaptop
            ? // Laptop: show 2 page indicators
              Array.from({
                length: Math.ceil(Products.length / ITEMS_PER_PAGE),
              }).map((_, pageIndex) => (
                <button
                  key={pageIndex}
                  className={`indicator-dot ${pageIndex === currentPage ? "active" : ""}`}
                  onClick={() => {
                    const container = containerRef.current;
                    if (container) {
                      const itemWidth =
                        container.querySelector(".item-container")
                          ?.clientWidth ?? 0;
                      const gap = 24;
                      const itemStep = itemWidth + gap;
                      const pageStep = itemStep * ITEMS_PER_PAGE;
                      container.scrollTo({
                        left: pageIndex * pageStep,
                        behavior: "smooth",
                      });
                    }
                  }}
                />
              ))
            : // Mobile/Tablet: show individual item indicators
              Products.map((_, index) => (
                <button
                  key={index}
                  className={`indicator-dot ${index === currentItemIndex ? "active" : ""}`}
                  onClick={() => {
                    const container = containerRef.current;
                    if (container) {
                      const itemWidth =
                        container.querySelector(".item-container")
                          ?.clientWidth ?? 0;
                      const gap = 24;
                      const itemStep = itemWidth + gap;
                      container.scrollTo({
                        left: index * itemStep,
                        behavior: "smooth",
                      });
                    }
                  }}
                />
              ))}
        </div>
      </div>
    </section>
  );
}

export default Novelty;
