"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/brand/Logo";
import { cn } from "@/lib/cn";
import { createRibbon } from "./ribbonEngine";

interface RibbonFieldProps {
  variant?: "mark" | "stream";
  className?: string;
}

/**
 * Fita da marca feita de fios de luz, em 3D. Decorativa: só anima enquanto está na tela, fica
 * parada com "reduzir movimento" e vira o símbolo em imagem quando não há WebGL.
 */
export function RibbonField({ variant = "mark", className }: RibbonFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ribbon = createRibbon(canvas, { variant, reduceMotion });
    if (!ribbon) {
      const timer = window.setTimeout(() => setFailed(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) ribbon.start();
      else ribbon.stop();
    });
    observer.observe(canvas);

    const onScroll = () => {
      const progress = window.scrollY / Math.max(1, window.innerHeight * 0.85);
      ribbon.setExit(Math.min(1, Math.max(0, progress)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onLost = (event: Event) => {
      event.preventDefault();
      ribbon.stop();
      setFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("webglcontextlost", onLost);
      ribbon.destroy();
    };
  }, [variant]);

  return (
    <div aria-hidden="true" className={cn("pointer-events-none", className)}>
      <canvas ref={canvasRef} className={cn("size-full", failed && "hidden")} />
      {failed && variant === "mark" && (
        <LogoMark className="absolute top-[14%] left-1/2 h-auto w-[62%] -translate-x-1/2 lg:top-[24%] lg:left-auto lg:right-[6%] lg:w-[40%] lg:translate-x-0" />
      )}
    </div>
  );
}
