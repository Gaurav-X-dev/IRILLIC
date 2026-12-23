"use client";

import { useEffect, useRef } from "react";

export function ProductRevealVideo({ clip }: { clip: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const syncPlayback = () => {
      if (visible && !motion.matches && !document.hidden) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.6 });
    observer.observe(video);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      className="product-reveal__screen"
      src={`/showcase/${clip}.mp4`}
      poster={`/showcase/${clip}.jpg`}
      preload="none"
      aria-hidden="true"
      muted
      loop
      playsInline
    />
  );
}
