"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const OVERSCROLL_THRESHOLD = 140;
const FADE_MS = 450;

type ScrollHandoffProps = {
  href: string;
  children: React.ReactNode;
};

/**
 * Wraps the final beat of the homepage trailer. Once the page is scrolled
 * all the way to the bottom, continuing to scroll/swipe down "pulls" the
 * user through into the next page, rather than just stopping dead — a
 * scroll-jack, in effect, so it needs an escape hatch: the wrapped content
 * still needs a real, clickable link to the same destination for anyone
 * whose input device doesn't produce overscroll events (or who'd rather
 * just click), and for keyboard/screen-reader users entirely.
 */
export default function ScrollHandoff({ href, children }: ScrollHandoffProps) {
  const router = useRouter();
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let overscroll = 0;
    let triggered = false;
    let touchStartY: number | null = null;

    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

    const trigger = () => {
      if (triggered) return;
      triggered = true;
      if (prefersReducedMotion) {
        router.push(href);
        return;
      }
      setTransitioning(true);
      window.setTimeout(() => router.push(href), FADE_MS);
    };

    const onWheel = (e: WheelEvent) => {
      if (triggered) return;
      if (atBottom() && e.deltaY > 0) {
        overscroll += e.deltaY;
        if (overscroll > OVERSCROLL_THRESHOLD) trigger();
      } else if (e.deltaY < 0) {
        overscroll = 0;
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (triggered || touchStartY === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY;
      const delta = touchStartY - currentY; // positive = swiping up (scrolling down)
      if (atBottom() && delta > 70) trigger();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [href, router]);

  return (
    <>
      {children}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[60] bg-surface transition-opacity ${
          transitioning ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDuration: `${FADE_MS}ms` }}
      />
    </>
  );
}
