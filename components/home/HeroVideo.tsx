"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/**
 * Decorative background video layered over the hero poster image.
 * Not loaded on phones (to save mobile data), for visitors who prefer reduced
 * motion, have Data Saver on, or are on a slow connection — they keep the
 * static photograph and can open the full school film on demand.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    const slow = connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "");
    const small = window.matchMedia("(max-width: 767px)").matches;
    if (reduce || slow || small) return;

    const choice = "/videos/tpis-hero-720.mp4";
    // Wait until the page is idle so the video never competes with the poster or fonts.
    const start = () => setSrc(choice);
    const idle = window.requestIdleCallback?.(start, { timeout: 2500 });
    const timer = idle === undefined ? window.setTimeout(start, 1200) : undefined;
    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  if (!src) return null;

  return (
    <>
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setVisible(true)}
      />
      {visible && (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-navy-950/50 text-white backdrop-blur-sm transition-colors hover:bg-navy-950/70 sm:bottom-6 sm:right-6"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          <span className="sr-only">{paused ? "Play background video" : "Pause background video"}</span>
        </button>
      )}
    </>
  );
}
