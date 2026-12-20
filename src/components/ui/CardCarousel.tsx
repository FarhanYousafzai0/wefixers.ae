"use client";

import { ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { type ReactNode, useEffect, useRef, useState } from "react";

type Props = { label: string; count: number; heading: ReactNode; children: ReactNode };

/** Scroll-snap carousel. Cards render on the server; only the arrows and dots need JavaScript. */
export function CardCarousel({ label, count, heading, children }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [{ start, end, active }, setPosition] = useState({ start: true, end: false, active: 0 });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const next = {
        start: el.scrollLeft <= 5,
        end: el.scrollLeft >= max - 5,
        active: max > 0 ? Math.round((el.scrollLeft / max) * (count - 1)) : 0,
      };
      setPosition((prev) => (prev.start === next.start && prev.end === next.end && prev.active === next.active ? prev : next));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count]);

  const scroll = (direction: 1 | -1) =>
    track.current?.scrollBy({ left: direction * track.current.clientWidth, behavior: "smooth" });

  const arrow = (disabled: boolean) =>
    `p-2.5 rounded-full border transition-all ${
      disabled
        ? "border-gray-100 bg-gray-50/50 text-gray-300 cursor-not-allowed"
        : "border-gray-200 bg-white text-gray-800 hover:bg-gray-50 shadow-xs cursor-pointer"
    }`;

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        {heading}
        <div className="flex items-center gap-2 self-start md:self-end">
          <button type="button" onClick={() => scroll(-1)} disabled={start} className={arrow(start)} aria-label="Scroll left">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => scroll(1)} disabled={end} className={arrow(end)} aria-label="Scroll right">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div
        ref={track}
        role="group"
        aria-label={label}
        tabIndex={0}
        className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-6 px-1"
      >
        {children}
      </div>
      <div className="w-full flex justify-center gap-1.5 mt-2 md:hidden" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <span
            key={index}
            className={`h-1 rounded-full transition-all duration-300 ${index === active ? "w-5 bg-blue-600" : "w-1.5 bg-gray-200"}`}
          />
        ))}
      </div>
    </>
  );
}
