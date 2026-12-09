"use client";

import { useEffect, useRef } from "react";

interface Particle {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  c: string;
}

const COLORS = ["#c8f031", "#8be03c", "#2fc35a", "#1fb54a", "#d6f74a"];

/**
 * Campo de partículas atrás do slogan: os pontos se afastam do cursor e voltam como um tecido
 * (mola + amortecimento), acendendo o rastro. Antes do primeiro movimento, e sempre no toque,
 * o ponto de força passeia sozinho numa curva de Lissajous. O texto fica sempre legível.
 * Com "reduzir movimento" o campo não é animado.
 */
export function CloakReveal() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let R = 0;
    let particles: Particle[] = [];
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let hasPointer = false;
    const isTouch = window.matchMedia("(hover: none)").matches;
    let raf = 0;
    let running = false;

    const build = () => {
      const rect = host.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      R = 0.34 * Math.min(w, h);
      const step = Math.max(9, Math.min(w, h) / 22);
      particles = [];
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          particles.push({
            hx: x,
            hy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            r: 1 + Math.random() * 1.6,
            c: COLORS[Math.floor(Math.random() * COLORS.length)],
          });
        }
      }
      pointer.x = target.x = w / 2;
      pointer.y = target.y = h / 2;
    };

    const frame = (time: number) => {
      if (!hasPointer || isTouch) {
        const t = time * 0.00035;
        target.x = w / 2 + Math.sin(t * 1.3) * w * 0.32;
        target.y = h / 2 + Math.sin(t * 2.1 + 0.6) * h * 0.28;
      }
      pointer.x += (target.x - pointer.x) * 0.16;
      pointer.y += (target.y - pointer.y) * 0.16;

      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d = Math.hypot(dx, dy) || 0.0001;
        if (d < R) {
          const f = (1 - d / R) ** 2 * 3.4;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx += (p.hx - p.x) * 0.024;
        p.vy += (p.hy - p.y) * 0.024;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;

        // Pontos em repouso ficam discretos; os deslocados acendem e marcam o rastro.
        const alpha = Math.min(0.95, 0.18 + Math.hypot(p.x - p.hx, p.y - p.hy) / 45);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      hasPointer = true;
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      // Leva o ponto para longe: o manto se fecha devagar, com um leve balanço.
      target.x = -R * 2;
      target.y = -R * 2;
    };

    build();
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    const resizeObserver = new ResizeObserver(build);
    resizeObserver.observe(host);
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    visibility.observe(host);

    return () => {
      stop();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      resizeObserver.disconnect();
      visibility.disconnect();
    };
  }, []);

  return (
    <section
      aria-labelledby="manto-title"
      className="relative isolate overflow-hidden border-t border-white/10 bg-surface-darker text-text-inverse"
    >
      <div ref={hostRef} className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_50%,rgb(31_181_74/0.2),transparent_70%)]"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        />
        <div className="mx-auto flex min-h-[64svh] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center">
          <h2
            id="manto-title"
            data-thread
            className="cloak-headline font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.95] font-semibold tracking-tight text-balance"
          >
            Gestão que move.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-pretty text-white/80 sm:text-xl">
            Menos planilha e retrabalho, mais informação certa na hora certa. É isso que cada sistema
            da MOVYXA entrega para a sua equipe.
          </p>
        </div>
      </div>
    </section>
  );
}
