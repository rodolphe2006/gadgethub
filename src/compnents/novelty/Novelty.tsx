import "./novelty.css";
import image from "../../assets/image_test.png";
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { useNoveltyCarousel } from "./useNoveltyCarousel";
const novelty_List = [
  { id: 1, image: image, name: "Apple AirPods Max", state: "debut" },
  { id: 2, image: image, name: "Apple AirPods Max", state: "Neuf" },
  { id: 3, image: image, name: "Apple AirPods Max", state: "Neuf" },
  { id: 4, image: image, name: "Apple AirPods Max", state: "Neuf" },
  { id: 5, image: image, name: "Apple AirPods Max", state: "Neuf" },
  { id: 6, image: image, name: "Apple AirPods Max", state: "fin" },
];

function Novelty() {
  const {
    titleRef,
    scrollAreaRef,
    containerRef,
    currentPage,
    currentItemIndex,
    isLaptop,
    ITEMS_PER_PAGE,
    scroll,
  } = useNoveltyCarousel({ items: novelty_List, itemsPerPage: 3 });

  return (
    <section className="novelty">
      <h1 ref={titleRef}>Nos dernières Nouveautés</h1>
      <div className="novelty-scroll-area" ref={scrollAreaRef}>
        <div className="container-2" ref={containerRef}>
          {novelty_List.map((i) => (
            <div key={i.id} className="item-container">
              <div className="box">
                <div className="img-container">
                  <img src={i.image} alt="item image" />
                </div>

                <h3>{i.name}</h3>
                <span>{i.state}</span>
              </div>
            </div>
          ))}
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
                length: Math.ceil(novelty_List.length / ITEMS_PER_PAGE),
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
              novelty_List.map((_, index) => (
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
