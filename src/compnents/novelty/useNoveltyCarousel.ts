import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { animateHeader, animateArrivals } from "../../animation/noveltyAnim";

interface UseNoveltyCarouselProps {
  items: Array<{ id: string; [key: string]: unknown }>;
  itemsPerPage?: number;
}

interface UseNoveltyCarouselReturn {
  titleRef: RefObject<HTMLHeadingElement | null>;
  scrollAreaRef: RefObject<HTMLDivElement | null>;
  containerRef: RefObject<HTMLDivElement | null>;
  currentPage: number;
  currentItemIndex: number;
  isLaptop: boolean;
  ITEMS_PER_PAGE: number;
  scroll: (d: number) => void;
}

export const useNoveltyCarousel = ({
  items,
  itemsPerPage = 3,
}: UseNoveltyCarouselProps): UseNoveltyCarouselReturn => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [isLaptop, setIsLaptop] = useState(window.innerWidth >= 1024);
  const ITEMS_PER_PAGE = itemsPerPage;

  const scroll = (d: number) => {
    const container = containerRef.current;
    if (!container) return;

    if (isLaptop) {
      // Laptop: scroll by groups of items
      const itemWidth =
        container.querySelector(".item-container")?.clientWidth ?? 0;
      const gap = 24;
      const itemStep = itemWidth + gap;
      const pageStep = itemStep * ITEMS_PER_PAGE;
      const currentScroll = container.scrollLeft;
      const maxScroll = container.scrollWidth - container.clientWidth;

      let newScroll = currentScroll + d * pageStep;
      newScroll = Math.max(0, Math.min(newScroll, maxScroll));

      container.scrollTo({ left: newScroll, behavior: "smooth" });
    } else {
      // Mobile/Tablet: scroll by single items
      const itemWidth =
        container.querySelector(".item-container")?.clientWidth ?? 0;
      const gap = 24;
      const itemStep = itemWidth + gap;
      const currentScroll = container.scrollLeft;
      const maxScroll = container.scrollWidth - container.clientWidth;

      let newScroll = currentScroll + d * itemStep;
      newScroll = Math.max(0, Math.min(newScroll, maxScroll));

      container.scrollTo({ left: newScroll, behavior: "smooth" });
    }
  };

  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const itemWidth =
      container.querySelector(".item-container")?.clientWidth ?? 0;
    const gap = 24;
    const itemStep = itemWidth + gap;
    const currentIndex = Math.round(container.scrollLeft / itemStep);

    if (isLaptop) {
      // Laptop: update page based on scroll position
      const pageStep = itemStep * ITEMS_PER_PAGE;
      const page = Math.round(container.scrollLeft / pageStep);
      setCurrentPage(
        Math.min(page, Math.ceil(items.length / ITEMS_PER_PAGE) - 1),
      );
    } else {
      // Mobile/Tablet: update based on individual items
      setCurrentItemIndex(Math.min(currentIndex, items.length - 1));
    }
  }, [isLaptop, ITEMS_PER_PAGE, items.length]);

  useLayoutEffect(() => {
    const cleanups: (() => void)[] = [];

    if (titleRef.current) {
      const cleanup = animateHeader(titleRef.current);
      cleanups.push(cleanup);
    }

    if (scrollAreaRef.current) {
      const cleanup = animateArrivals(scrollAreaRef.current);
      cleanups.push(cleanup);
    }

    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
    }

    const handleResize = () => setIsLaptop(window.innerWidth >= 1024);
    window.addEventListener("resize", handleResize);

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
      window.removeEventListener("resize", handleResize);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [handleScroll, isLaptop, items.length]);

  return {
    titleRef,
    scrollAreaRef,
    containerRef,
    currentPage,
    currentItemIndex,
    isLaptop,
    ITEMS_PER_PAGE,
    scroll,
  };
};
