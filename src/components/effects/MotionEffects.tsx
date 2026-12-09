"use client";

import { useEffect } from "react";

/**
 * Efeitos globais de movimento da página:
 * - barra de progresso de rolagem no topo;
 * - parallax em elementos com [data-parallax="velocidade"];
 * - contadores animados em [data-count="valor"];
 * - brilho que segue o cursor em cards com [data-spotlight];
 * - variáveis --enter/--exit em seções com [data-scene] (animações ligadas à rolagem).
 * Tudo é desligado (ou mostrado no estado final) com "reduzir movimento".
 */
export function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parallax = reduceMotion
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));

    const scenes = reduceMotion
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));

    let ticking = false;
    const update = () => {
      ticking = false;
      // Cenas: --enter vai de 0 a 1 enquanto a seção entra; --exit vai de 0 a 1 enquanto sai pelo topo.
      for (const scene of scenes) {
        const rect = scene.getBoundingClientRect();
        const enter = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / window.innerHeight));
        const exit = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
        scene.style.setProperty("--enter", enter.toFixed(3));
        scene.style.setProperty("--exit", exit.toFixed(3));
      }
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", String(max > 0 ? window.scrollY / max : 0));

      const viewportCenter = window.innerHeight / 2;
      for (const el of parallax) {
        const anchor = el.parentElement ?? el;
        const rect = anchor.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > window.innerHeight + 200) continue;
        const speed = Number(el.dataset.parallax) || 0.1;
        const offset = (rect.top + rect.height / 2 - viewportCenter) * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const onPointerMove = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>("[data-spotlight]");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });

    let counterObserver: IntersectionObserver | undefined;
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    if (!reduceMotion && "IntersectionObserver" in window) {
      counters.forEach((el) => (el.textContent = "0"));
      counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            counterObserver?.unobserve(entry.target);
            const el = entry.target as HTMLElement;
            const target = Number(el.dataset.count) || 0;
            const duration = 1800;
            const start = performance.now();
            const step = (now: number) => {
              const t = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - t, 4);
              el.textContent = String(Math.round(target * eased));
              if (t < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.6 },
      );
      counters.forEach((el) => counterObserver?.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onPointerMove);
      counterObserver?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="scroll-progress bg-brand-gradient pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]"
    />
  );
}
