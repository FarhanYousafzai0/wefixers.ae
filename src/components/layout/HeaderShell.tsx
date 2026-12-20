"use client";

import { type ReactNode, useEffect, useState } from "react";

/** Switches to the compact, elevated header once the page has scrolled. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-gray-200 py-2.5"
          : "bg-white/90 backdrop-blur-sm border-gray-100 py-3.5"
      }`}
    >
      {children}
    </header>
  );
}
