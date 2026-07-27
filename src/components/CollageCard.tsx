"use client";

import { useRef } from "react";

type CollageCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Resting tilt angle in degrees; straightens out on hover. */
  rotation: number;
};

/**
 * The little tilted photo/sketch cards in the hero collage: they straighten
 * and lift on hover, and drift slightly toward the cursor while hovered.
 */
export default function CollageCard({ children, className, rotation }: CollageCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const moveX = (x - rect.width / 2) / 10;
    const moveY = (y - rect.height / 2) / 10;
    card.style.translate = `${moveX}px ${moveY}px`;
  };

  const handleMouseLeave = () => {
    const card = ref.current;
    if (!card) return;
    card.style.translate = "0px 0px";
  };

  return (
    <div
      className={`collage-card ${className ?? ""}`}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      ref={ref}
      style={{ "--rotation": `${rotation}deg` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
