// Selected work's card row: below 1024px the cards swipe sideways (snapping, with dots like "What I build"),
// from 1024px up the same row becomes the bento grid with the featured card across the top
"use client";
import { useRef, useState } from "react";

export default function WorkCarousel({ slideList }) {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function slideStepWidth() {
    const [firstSlide, secondSlide] = carouselRef.current.children;
    return secondSlide.offsetLeft - firstSlide.offsetLeft;
  }

  function handleScroll() {
    setActiveIndex(Math.round(carouselRef.current.scrollLeft / slideStepWidth()));
  }

  function showSlide(index) {
    carouselRef.current.scrollTo({ left: index * slideStepWidth(), behavior: "smooth" });
  }

  return (
    <>
      <div
        ref={carouselRef}
        onScroll={handleScroll}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected work"
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-7 sm:scroll-px-7 sm:px-7 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden"
      >
        {slideList.map((slide, index) => (
          <div
            key={slide.key}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slideList.length}: ${slide.name}`}
            className={`flex w-[86%] flex-none snap-start sm:w-[62%] md:w-[52%] lg:w-auto [&>*]:w-full ${slide.isFeatured ? "lg:col-span-2" : ""}`}
          >
            {slide.content}
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center lg:hidden">
        {slideList.map((slide, index) => (
          <button key={slide.key} type="button" onClick={() => showSlide(index)} aria-label={`Show ${slide.name}`} aria-current={index === activeIndex} className="group grid min-h-11 min-w-8 place-items-center">
            <span className={`h-2 rounded-full transition-all duration-300 ${index === activeIndex ? "w-6 bg-blue" : "w-2 bg-[#c9cbd8] group-hover:bg-ink-2"}`} />
          </button>
        ))}
      </div>
    </>
  );
}
