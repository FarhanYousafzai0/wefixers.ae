"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const FRAMES: Keyframe[] = [
  { opacity: 0, transform: "translateY(22px)" },
  { opacity: 1, transform: "none" },
];

/**
 * Fades `.reveal` elements in as they scroll into view. Elements already on
 * screen are left alone, and nothing is hidden until this script runs, so
 * content is never lost without JavaScript. The Web Animations API keeps the
 * DOM that React hydrates unchanged, and the observer reports positions
 * without forcing a layout.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = new Map<Element, Animation>();

    const hide = (element: Element) => {
      const position = Array.prototype.indexOf.call(element.parentElement?.children ?? [], element);
      const animation = element.animate(FRAMES, {
        duration: 550,
        delay: (position % 4) * 80,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      });
      animation.pause();
      waiting.set(element, animation);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) {
            if (!waiting.has(target)) hide(target);
            continue;
          }
          observer.unobserve(target);
          const animation = waiting.get(target);
          if (!animation) continue;
          waiting.delete(target);
          animation.onfinish = () => animation.cancel();
          animation.play();
        }
      },
      // Start just before an element appears on screen, never after.
      { rootMargin: "0px 0px 4% 0px" },
    );

    document.querySelectorAll("main .reveal").forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      waiting.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}
