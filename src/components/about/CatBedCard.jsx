// The cat bed card: opening it tells the corner cat ("simbha:bed" event), who dashes off-screen to his bed and curls up in it here.
// Closing it, or scrolling it out of view, sends him back to his corner.
"use client";
import { useEffect, useRef, useState } from "react";
import { about } from "@/content/siteContent";

function tellCornerCat(isLookingAtBed) {
  window.dispatchEvent(new CustomEvent("simbha:bed", { detail: { isLookingAtBed } }));
}

export default function CatBedCard() {
  const cardRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const { catBed } = about;

  // Scrolling the card out of view closes the bed, so the cat goes home
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setIsOpen(false);
    }, { threshold: 0.2 });
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    tellCornerCat(isOpen);
  }, [isOpen]);

  useEffect(() => () => tellCornerCat(false), []);

  return (
    <div ref={cardRef} className="flex h-full flex-col gap-2 rounded-card bg-fur p-4 sm:gap-3 sm:p-6">
      <p className="font-mono text-xs text-ink-2">{catBed.label}</p>
      <div className="flex flex-1 items-center gap-4 lg:flex-col lg:items-stretch lg:gap-3">
      <svg aria-hidden="true" viewBox="0 0 120 56" className="w-[36%] max-w-[170px] shrink-0 lg:mx-auto lg:w-full">
        <ellipse cx="60" cy="42" rx="56" ry="13" className="fill-blue" />
        <ellipse cx="60" cy="37" rx="44" ry="9" className="fill-blue-d" />
        <g className={`origin-bottom transition-all duration-500 ease-out ${isOpen ? "translate-y-0 opacity-100 delay-500" : "translate-y-3 opacity-0"}`}>
          <rect x="34" y="22" width="44" height="16" rx="5" className="fill-[#9a9ba3]" />
          <rect x="70" y="16" width="16" height="15" rx="3" className="fill-[#9a9ba3]" />
          <path d="M71 17l2-6 4 5M85 17l-2-6-4 5" className="fill-[#9a9ba3]" />
          <path d="M74 25h3M80 25h3" className="stroke-ink" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M34 33c-6 0-8 4-4 6" className="stroke-[#9a9ba3]" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      </svg>
      <div className="flex min-w-0 flex-1 flex-col gap-2 lg:gap-3">
      <div aria-live="polite">
        <h3 className="font-display text-[17px] font-semibold leading-tight sm:text-xl">{isOpen ? catBed.occupiedTitle : catBed.title}</h3>
        <p className="mt-1 text-sm text-ink-2 sm:mt-1.5 sm:text-base">{isOpen ? catBed.occupiedText : catBed.text}</p>
      </div>
      <button
        type="button"
        aria-pressed={isOpen}
        onClick={() => setIsOpen(open => !open)}
        className="mt-auto inline-flex min-h-11 items-center justify-center self-start rounded-full bg-ink px-4 text-sm sm:px-5 font-semibold text-white transition duration-200 hover:bg-blue active:scale-[.97]"
      >
        {isOpen ? catBed.closeLabel : catBed.buttonLabel}
      </button>
      </div>
      </div>
    </div>
  );
}
