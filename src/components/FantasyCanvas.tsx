"use client";

import { useEffect, useRef } from "react";

type Mote = {
  x: number;
  y: number;
  r: number;
  speed: number;
  sway: number;
  swaySpeed: number;
  swayAmp: number;
  depth: number;
  color: { r: number; g: number; b: number };
  alpha: number;
};

type Orb = Mote & { glow: number };

// Warm palette pulled straight from the site's own design tokens (globals.css)
// so the motes always match the theme.
const PALETTE = [
  { r: 249, g: 200, b: 70 }, // primary-container (gold)
  { r: 204, g: 235, b: 199 }, // secondary-container (meadow green)
  { r: 145, g: 216, b: 245 }, // tertiary-container (sky blue)
];

const randomColor = () => PALETTE[(Math.random() * PALETTE.length) | 0];

/**
 * Ghibli-style ambient background: soft glowing dust that rises gently and
 * gets stirred into a "breeze" by scroll velocity, like walking through a
 * meadow kicks up pollen. Fixed behind all page content (see #fantasy-canvas
 * in globals.css); sections with opaque backgrounds naturally occlude it.
 */
export default function FantasyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let motes: Mote[] = [];
    let orbs: Orb[] = [];
    let wind = 0;
    let lastScrollY = window.pageYOffset;
    let rafId = 0;

    const makeMote = (): Mote => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.2,
      speed: 0.12 + Math.random() * 0.22,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.0006 + Math.random() * 0.001,
      swayAmp: 8 + Math.random() * 18,
      depth: 0.3 + Math.random() * 0.7,
      color: randomColor(),
      alpha: 0.25 + Math.random() * 0.35,
    });

    const makeOrb = (): Orb => ({
      ...makeMote(),
      r: 4 + Math.random() * 3,
      speed: 0.05 + Math.random() * 0.06,
      swaySpeed: 0.0003 + Math.random() * 0.0004,
      swayAmp: 30 + Math.random() * 40,
      depth: 0.8 + Math.random() * 0.4,
      alpha: 0.35 + Math.random() * 0.25,
      glow: 10 + Math.random() * 8,
    });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = width + "px";
      canvas!.style.height = height + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function populate() {
      const moteCount = width < 640 ? 18 : width < 1024 ? 32 : 46;
      const orbCount = width < 768 ? 2 : 4;
      motes = Array.from({ length: moteCount }, makeMote);
      orbs = Array.from({ length: orbCount }, makeOrb);
    }

    function drawMote(m: Mote, t: number) {
      const swayX = Math.sin(t * m.swaySpeed + m.sway) * m.swayAmp;
      const px = m.x + swayX + wind * m.depth * 6;
      ctx!.beginPath();
      ctx!.fillStyle = `rgba(${m.color.r}, ${m.color.g}, ${m.color.b}, ${m.alpha})`;
      ctx!.arc(px, m.y, m.r, 0, Math.PI * 2);
      ctx!.fill();
    }

    function drawOrb(o: Orb, t: number) {
      const swayX = Math.sin(t * o.swaySpeed + o.sway) * o.swayAmp;
      const px = o.x + swayX + wind * o.depth * 10;
      ctx!.save();
      ctx!.shadowColor = `rgba(${o.color.r}, ${o.color.g}, ${o.color.b}, ${o.alpha})`;
      ctx!.shadowBlur = o.glow;
      ctx!.fillStyle = `rgba(${o.color.r}, ${o.color.g}, ${o.color.b}, ${o.alpha})`;
      ctx!.beginPath();
      ctx!.arc(px, o.y, o.r, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.restore();
    }

    function renderStaticFrame() {
      ctx!.clearRect(0, 0, width, height);
      motes.forEach((m) => drawMote(m, 0));
      orbs.forEach((o) => drawOrb(o, 0));
    }

    function tick(t: number) {
      ctx!.clearRect(0, 0, width, height);
      wind *= 0.94; // the breeze settles back to calm each frame

      motes.forEach((m) => {
        m.y -= m.speed * (1 + Math.abs(wind) * 0.02);
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        drawMote(m, t);
      });

      orbs.forEach((o) => {
        o.y -= o.speed;
        if (o.y < -20) {
          o.y = height + 20;
          o.x = Math.random() * width;
        }
        drawOrb(o, t);
      });

      rafId = requestAnimationFrame(tick);
    }

    function handleScroll() {
      const scrollY = window.pageYOffset;
      const delta = scrollY - lastScrollY;
      wind = Math.max(-40, Math.min(40, wind + delta * 0.15));
      lastScrollY = scrollY;
    }

    resize();
    populate();

    if (prefersReducedMotion) {
      renderStaticFrame();
    } else {
      rafId = requestAnimationFrame(tick);
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    const handleResize = () => {
      resize();
      populate();
      if (prefersReducedMotion) renderStaticFrame();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas aria-hidden="true" id="fantasy-canvas" ref={canvasRef} role="presentation" />;
}
