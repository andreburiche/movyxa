"use client";

/* eslint-disable @next/next/no-img-element -- fotos externas (Unsplash) em site estático */
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { apps } from "@/data/apps";

/** Fatia da largura por distância do painel ativo: 0 → destaque, 1 → lateral, 2 → fina, 3 → fresta. */
const SHARE_DESKTOP = [0.52, 0.15, 0.055, 0.028, 0];
const SHARE_MOBILE = [0.8, 0.07, 0.03, 0, 0];
const GAP = 8;
const AUTOPLAY_MS = 4500;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Vitrine em cascata: o painel ativo ocupa o centro e os vizinhos encolhem em faixas.
 * Os painéis funcionam como janelas móveis sobre fotos do mesmo tamanho.
 * Arraste, use as setas (botões ou teclado) ou deixe passar sozinho.
 */
export function AppsCascade() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const capRefs = useRef<(HTMLDivElement | null)[]>([]);
  const api = useRef<{ next: () => void; prev: () => void; resume: () => void } | null>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  const n = apps.length;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0, open: 1 };
    let cur = 0;
    let tweenRaf = 0;
    let introRaf = 0;
    let autoTimer = 0;
    let hovering = false;
    let visible = false;

    const wrap = (d: number) => {
      const m = ((d % n) + n) % n;
      return m > n / 2 ? m - n : m;
    };

    const render = () => {
      const SHARE = track.clientWidth < 768 ? SHARE_MOBILE : SHARE_DESKTOP;
      const share = (a: number) => {
        if (a >= 4) return 0;
        const i = Math.floor(a);
        const t = a - i;
        return SHARE[i] + (SHARE[i + 1] - SHARE[i]) * t;
      };
      const TW = track.clientWidth;
      const items = apps
        .map((_, i) => {
          const d = wrap(i - state.pos);
          let raw = share(Math.abs(d));
          raw = raw * state.open + (Math.abs(d) < 0.5 ? 1 - state.open : 0) * (1 - Math.abs(d) * 2);
          return { i, d, raw, g: GAP * Math.min(1, raw / 0.02) };
        })
        .sort((a, b) => a.d - b.d);
      const sumRaw = items.reduce((s, it) => s + it.raw, 0) || 1;
      const sumGap = items.reduce((s, it) => s + it.g, 0) - (items.at(-1)?.g ?? 0);
      const S = (TW - sumGap) / sumRaw;
      const heroW = Math.max(SHARE[0] * S * state.open, ...items.map((it) => it.raw * S));

      let x = 0;
      for (const it of items) {
        const w = Math.max(0, it.raw * S);
        const panel = panelRefs.current[it.i];
        const img = imgRefs.current[it.i];
        const cap = capRefs.current[it.i];
        if (panel) {
          panel.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
          panel.style.width = `${w.toFixed(1)}px`;
          panel.style.visibility = w < 0.5 ? "hidden" : "visible";
          panel.style.zIndex = String(10 - Math.round(Math.abs(it.d)));
        }
        if (img) {
          img.style.width = `${heroW.toFixed(1)}px`;
          img.style.transform = `translate3d(${(-heroW / 2 + it.d * heroW * 0.08).toFixed(1)}px,0,0)`;
        }
        if (cap) {
          cap.style.opacity = String(Math.max(0, 1 - Math.abs(it.d) * 2.2));
          cap.style.width = `${Math.max(0, heroW - 48).toFixed(0)}px`;
        }
        x += w + it.g;
      }
    };

    const animate = (
      from: number,
      to: number,
      duration: number,
      ease: (t: number) => number,
      apply: (v: number) => void,
      store: "tween" | "intro",
      delay = 0,
    ) => {
      const startAt = performance.now() + delay;
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - startAt) / duration));
        apply(from + (to - from) * ease(t));
        render();
        if (t < 1) {
          const id = requestAnimationFrame(step);
          if (store === "tween") tweenRaf = id;
          else introRaf = id;
        }
      };
      const id = requestAnimationFrame(step);
      if (store === "tween") tweenRaf = id;
      else introRaf = id;
    };

    const stopAuto = () => window.clearTimeout(autoTimer);
    const restartAuto = () => {
      stopAuto();
      if (reduce || hovering || !visible || pausedRef.current) return;
      autoTimer = window.setTimeout(() => goTo(cur + 1), AUTOPLAY_MS);
    };

    const goTo = (target: number, duration = 1100) => {
      cancelAnimationFrame(tweenRaf);
      cur = Math.round(target);
      setActive(((cur % n) + n) % n);
      animate(state.pos, cur, reduce ? 1 : duration, easeInOutCubic, (v) => (state.pos = v), "tween");
      restartAuto();
    };
    api.current = { next: () => goTo(cur + 1), prev: () => goTo(cur - 1), resume: restartAuto };

    // Arraste
    let dragging = false;
    let x0 = 0;
    let p0 = 0;
    let lx = 0;
    let lt = 0;
    let vel = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      x0 = lx = e.clientX;
      p0 = state.pos;
      lt = performance.now();
      vel = 0;
      cancelAnimationFrame(tweenRaf);
      stopAuto();
      track.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      vel = (e.clientX - lx) / Math.max(1, now - lt);
      lx = e.clientX;
      lt = now;
      state.pos = p0 - (e.clientX - x0) / (track.clientWidth * 0.3);
      render();
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      goTo(Math.round(state.pos - vel * 0.9), 1000);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(cur + 1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(cur - 1);
      }
    };
    const onEnter = () => {
      hovering = true;
      stopAuto();
    };
    const onLeave = () => {
      hovering = false;
      restartAuto();
    };

    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onUp);
    track.addEventListener("pointercancel", onUp);
    track.addEventListener("keydown", onKey);
    section.addEventListener("pointerenter", onEnter);
    section.addEventListener("pointerleave", onLeave);
    section.addEventListener("focusin", onEnter);
    section.addEventListener("focusout", onLeave);
    const resizeObserver = new ResizeObserver(render);
    resizeObserver.observe(track);

    // O carrossel já nasce aberto (sem depender de animação de entrada para aparecer).
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) restartAuto();
        else stopAuto();
      },
      { threshold: 0.35 },
    );
    observer.observe(track);
    render();

    return () => {
      cancelAnimationFrame(tweenRaf);
      cancelAnimationFrame(introRaf);
      stopAuto();
      observer.disconnect();
      resizeObserver.disconnect();
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onUp);
      track.removeEventListener("pointercancel", onUp);
      track.removeEventListener("keydown", onKey);
      section.removeEventListener("pointerenter", onEnter);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("focusin", onEnter);
      section.removeEventListener("focusout", onLeave);
    };
  }, [n]);

  return (
    <section
      ref={sectionRef}
      id="aplicacoes"
      aria-labelledby="aplicacoes-title"
      className="bg-hero relative isolate overflow-hidden pb-section text-text-inverse"
    >
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Badge tone="dark">Mais aplicações</Badge>
            <h2 id="aplicacoes-title" className="text-heading mt-5 font-semibold tracking-tight text-white">
              Se o seu processo existe, <GradientText tone="dark">dá para automatizar.</GradientText>
            </h2>
          </div>
          <p className="text-lead max-w-md text-text-inverse-muted">
            Segurança, escalas, aplicativos, redes sociais, condomínios e documentos: algumas das
            soluções que já desenhamos.
          </p>
        </div>

        <div
          ref={trackRef}
          role="group"
          aria-roledescription="carrossel"
          aria-label="Aplicações desenvolvidas pela MOVYXA. Use as setas para navegar."
          tabIndex={0}
          className="cascade-track relative mt-10 h-[clamp(320px,46vw,620px)] cursor-grab touch-pan-y select-none active:cursor-grabbing lg:mt-12"
        >
          {apps.map(({ title, detail, image, alt }, index) => (
            <div
              key={title}
              ref={(el) => {
                panelRefs.current[index] = el;
              }}
              aria-hidden={index !== active}
              className="absolute top-0 left-0 h-full overflow-hidden rounded-[1.25rem] bg-surface-elevated will-change-[transform,width]"
            >
              <img
                ref={(el) => {
                  imgRefs.current[index] = el;
                }}
                src={image}
                alt={alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="pointer-events-none absolute top-0 left-1/2 h-full max-w-none object-cover will-change-transform"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_top,rgb(4_23_13/0.85),transparent_55%)]"
              />
              <div
                ref={(el) => {
                  capRefs.current[index] = el;
                }}
                className="absolute bottom-5 left-5 z-10 sm:bottom-7 sm:left-7"
              >
                <p className="font-display text-[clamp(1.25rem,2.4vw,2.25rem)] leading-tight font-semibold whitespace-nowrap text-white">
                  {title}
                </p>
                <p className="mt-1.5 max-w-md text-sm text-white/80 sm:text-base">{detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p aria-live={paused ? "polite" : "off"} className="font-display text-sm text-text-inverse-muted tabular-nums">
            <span className="text-white">{String(active + 1).padStart(2, "0")}</span> /{" "}
            {String(n).padStart(2, "0")}<span aria-hidden="true" className="mx-2 text-white/30">|</span><span className="sr-only">Aplicação atual: </span>
            {apps[active].title}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !pausedRef.current;
                pausedRef.current = next;
                setPaused(next);
                if (!next) api.current?.resume();
              }}
              aria-pressed={paused}
              aria-label={paused ? "Retomar troca automática" : "Pausar troca automática"}
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/30 text-white transition-[background-color,border-color,scale] duration-200 ease-out hover:border-white/60 hover:bg-white/10 active:scale-[0.95]"
            >
              {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
            </button>
            <button
              type="button"
              onClick={() => api.current?.prev()}
              aria-label="Aplicação anterior"
              className="inline-flex size-11 items-center justify-center rounded-full bg-lime text-surface-darker transition-[translate,scale] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.95]"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => api.current?.next()}
              aria-label="Próxima aplicação"
              className="inline-flex size-11 items-center justify-center rounded-full bg-lime text-surface-darker transition-[translate,scale] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.95]"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
