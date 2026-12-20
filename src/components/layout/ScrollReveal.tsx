"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const FRAMES: Keyframe[] = [
  { opacity: 0, transform: "translateY(22px)" },
  { opacity: 1, transform: "none" },
];

/**
 * Fades `.reveal` elements in as they scroll into view. Only elements below the
 * fold are touched, and only once this script runs, so content is never hidden
 * from visitors without JavaScript. Uses the Web Animations API to leave the
 * DOM that React hydrates unchanged.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pending = new Map<Element, Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          const animation = pending.get(target);
          if (!isIntersecting || !animation) continue;
          observer.unobserve(target);
          pending.delete(target);
          animation.onfinish = () => animation.cancel();
          animation.play();
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    for (const element of document.querySelectorAll("main .reveal")) {
      const { top, height } = element.getBoundingClientRect();
      if (height === 0 || top < window.innerHeight) continue;
      const row = element.parentElement ? [...element.parentElement.children].indexOf(element) : 0;
      const animation = element.animate(FRAMES, {
        duration: 550,
        delay: (row % 4) * 80,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      });
      animation.pause();
      pending.set(element, animation);
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      pending.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}
