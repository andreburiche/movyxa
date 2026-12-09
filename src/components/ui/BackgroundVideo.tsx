"use client";

import { useEffect, useRef } from "react";
import type { VideoMedia } from "@/data/media";
import { cn } from "@/lib/cn";

interface BackgroundVideoProps {
  video: VideoMedia;
  className?: string;
}

/**
 * Vídeo decorativo de fundo: mudo, em loop, 1080p no desktop e 720p no celular.
 * Só toca quando está visível na tela e respeita "reduzir movimento" (fica no pôster).
 */
export function BackgroundVideo({ video, className }: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    if (!("IntersectionObserver" in window)) {
      el.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      tabIndex={-1}
      muted
      loop
      playsInline
      preload="metadata"
      poster={video.poster}
      className={cn("pointer-events-none h-full w-full object-cover", className)}
    >
      <source src={video.desktop} type="video/mp4" media="(min-width: 1024px)" />
      <source src={video.mobile} type="video/mp4" />
    </video>
  );
}
