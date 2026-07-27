"use client";

import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in seconds; e.g. index * 0.1 for cascading siblings. */
  delay?: number;
};

/**
 * Fades + rises its children into place the first time they scroll into
 * view. The [data-reveal] CSS in globals.css handles the actual transition
 * (and neutralizes it under prefers-reduced-motion); this component only
 * has to flip the "is-visible" class at the right time.
 */
export default function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  return (
    <div
      className={className}
      data-reveal=""
      ref={ref}
      style={{ "--reveal-delay": `${delay}s` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
