import { useEffect, useRef } from "react";
import "./novelty.css";
import image from "../../assets/image_test.png";
const novelty_List = [
  { id: 1, image: image, name: "Apple AirPods Max", state: "Neuf" },
  { id: 2, image: image, name: "Apple AirPods Max", state: "Neuf" },
  { id: 3, image: image, name: "Apple AirPods Max", state: "Neuf" },
];

function Novelty() {
  const containerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;

    const updateIndicator = () => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const progress = maxScroll > 0 ? container.scrollLeft / maxScroll : 0;
      indicator.style.transform = `translateX(${progress * 100}%)`;
    };

    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let timer: number | undefined;

    const stopAutoplay = () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (!mediaQuery.matches || reducedMotionQuery.matches) return;

      timer = window.setTimeout(() => {
        container.scrollTo({ left: container.scrollWidth, behavior: "smooth" });
        timer = window.setTimeout(() => {
          container.scrollTo({ left: 0, behavior: "smooth" });
          startAutoplay();
        }, 2800);
      }, 2800);
    };

    const handleMediaChange = () => {
      stopAutoplay();
      if (!mediaQuery.matches)
        container.scrollTo({ left: 0, behavior: "auto" });
      startAutoplay();
    };

    container.addEventListener("scroll", updateIndicator, { passive: true });
    container.addEventListener("pointerdown", stopAutoplay);
    container.addEventListener("pointerup", startAutoplay);
    mediaQuery.addEventListener("change", handleMediaChange);
    reducedMotionQuery.addEventListener("change", handleMediaChange);
    updateIndicator();
    startAutoplay();

    return () => {
      stopAutoplay();
      container.removeEventListener("scroll", updateIndicator);
      container.removeEventListener("pointerdown", stopAutoplay);
      container.removeEventListener("pointerup", startAutoplay);
      mediaQuery.removeEventListener("change", handleMediaChange);
      reducedMotionQuery.removeEventListener("change", handleMediaChange);
    };
  }, []);

  return (
    <div className="novelty">
      <h1>Nos dernières Nouveautés</h1>
      <div className="novelty-scroll-area">
        <div className="container-2" ref={containerRef}>
          {novelty_List.map((i) => (
            <div key={i.id} className="item-container">
              <div>
                <img src={i.image} alt="item image" />
              </div>

              <h3>{i.name}</h3>
              <span>{i.state}</span>
            </div>
          ))}
        </div>
        <div className="novelty-scroll-indicator" aria-hidden="true">
          <span ref={indicatorRef} />
        </div>
      </div>
    </div>
  );
}

export default Novelty;
