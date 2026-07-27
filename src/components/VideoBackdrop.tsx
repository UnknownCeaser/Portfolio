"use client";

import { useEffect, useRef, useState } from "react";

type VideoBackdropProps = {
  src: string;
  poster?: string;
};

/**
 * The video lives fixed behind the entire app and scrubs across its whole
 * duration in lockstep with total page-scroll progress (top of page = frame
 * 0, bottom of page = last frame) — not a single pinned section. Content
 * sections sit on top as translucent "paper" panels, so the video shows
 * through fully in the gaps between them and softly through the panels
 * themselves; scrolling the page is what "reveals" it.
 *
 * The clip is prefetched as a blob rather than streamed: repeated
 * programmatic seeks against a network-streamed <video> can leave a seek
 * stuck forever if the source isn't encoded with frequent keyframes. Blob
 * playback sidesteps the network entirely; the source file is also encoded
 * with a keyframe every 4 frames so any seek stays cheap regardless.
 */
export default function VideoBackdrop({ src, poster }: VideoBackdropProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let objectUrl: string | null = null;
    let cancelled = false;

    const render = () => {
      const scrollableDistance = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableDistance > 0
          ? Math.min(Math.max(window.scrollY / scrollableDistance, 0), 1)
          : 0;

      if (video.duration && Number.isFinite(video.duration) && !video.seeking) {
        // A hair of headroom so we never try to seek past the last frame.
        const time = progress * (video.duration - 0.05);
        if (Math.abs(video.currentTime - time) > 0.03) {
          video.currentTime = time;
        }
      }
    };

    const loop = () => {
      render();
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      video.pause();
      setReady(true);
      if (prefersReducedMotion) {
        render();
      } else {
        rafId = requestAnimationFrame(loop);
      }
    };

    fetch(src)
      .then((res) => res.blob())
      .then((blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        video.src = objectUrl;
        video.addEventListener("loadedmetadata", start, { once: true });
      })
      .catch(() => {
        // Fall back to letting the browser stream it directly if the
        // prefetch fails for some reason; scrubbing may be less smooth.
        if (cancelled) return;
        video.src = src;
        video.addEventListener("loadedmetadata", start, { once: true });
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  return (
    <div aria-hidden="true" id="video-backdrop">
      <video
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        muted
        playsInline
        poster={poster}
        ref={videoRef}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-surface/25 via-transparent to-surface/35" />
    </div>
  );
}
