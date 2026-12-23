"use client";

/* eslint-disable @next/next/no-img-element -- miniaturas externas em site estático */
import { ArrowUpRight, Monitor, MousePointerClick, Smartphone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface StageModel {
  segment: string;
  name: string;
  feature: string;
  href: string;
  image: string;
}

type Device = "desktop" | "phone";

const DEVICE_WIDTH: Record<Device, number> = { desktop: 1440, phone: 390 };

/**
 * Palco dos modelos: o site escolhido roda de verdade dentro da página. A rolagem do portal só
 * passa para o modelo depois do clique em "Usar este site", para ninguém ficar preso nele.
 * Abaixo de 1024px o palco vira um carrossel de fotos que abre cada modelo em nova aba.
 */
export function ModelStage({ models }: { models: StageModel[] }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [device, setDevice] = useState<Device>("desktop");
  const [isNear, setIsNear] = useState(false);
  const [isUsing, setIsUsing] = useState(false);
  const [loadedKey, setLoadedKey] = useState("");
  const [size, setSize] = useState({ width: 0, height: 0 });
  const model = models[active];
  const frameKey = `${model.href}|${device}`;

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    resize.observe(frame);
    // Só carrega o modelo quando o palco está chegando na tela, e solta quando sai (vídeos param).
    const near = new IntersectionObserver(
      ([entry]) => {
        setIsNear(entry.isIntersecting);
        if (!entry.isIntersecting) setIsUsing(false);
      },
      { rootMargin: "300px 0px" },
    );
    near.observe(frame);
    return () => {
      resize.disconnect();
      near.disconnect();
    };
  }, []);

  const choose = (index: number) => {
    setActive(index);
    setIsUsing(false);
  };

  const viewWidth = device === "desktop" ? size.width : Math.min(size.width, (size.height * 390) / 780);
  const scale = viewWidth / DEVICE_WIDTH[device];
  const showFrame = isNear && size.width > 0;

  return (
    <>
      {/* Computador: palco ao vivo */}
      <div className="mt-14 hidden gap-10 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)] xl:gap-14">
        <div role="group" aria-label="Escolha o modelo" className="flex flex-col">
          {models.map(({ segment, name, href }, index) => {
            const isActive = index === active;
            return (
              <button
                key={href}
                type="button"
                aria-pressed={isActive}
                onClick={() => choose(index)}
                className={cn(
                  "relative flex-1 border-t border-white/15 py-3 pl-5 text-left transition-colors duration-200 last:border-b",
                  "before:absolute before:inset-y-3 before:left-0 before:w-1.5 before:origin-top before:rounded-full before:bg-lime before:transition-transform before:duration-300 before:ease-[var(--ease-out)]",
                  isActive ? "text-white before:scale-y-100" : "text-text-inverse-muted before:scale-y-0 hover:text-white",
                )}
              >
                <span className="block text-lg leading-tight font-semibold">{segment}</span>
                <span className="mt-0.5 block text-sm opacity-80">{name}</span>
              </button>
            );
          })}
        </div>

        <div className="min-w-0">
          <div className="mb-4 flex items-center justify-between gap-6">
            <div role="group" aria-label="Tamanho da tela" className="flex rounded-full bg-white/10 p-1">
              {([["desktop", "Computador", Monitor], ["phone", "Celular", Smartphone]] as const).map(([value, label, Icon]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={device === value}
                  onClick={() => {
                    setDevice(value);
                    setIsUsing(false);
                  }}
                  className={cn(
                    "inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-200",
                    device === value ? "bg-white text-surface-darker" : "text-white hover:bg-white/10",
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                </button>
              ))}
            </div>
            <a
              href={model.href}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-lime underline-offset-4 hover:underline"
            >
              Abrir em tela cheia
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>

          <div ref={frameRef} className="relative isolate h-[min(74vh,44rem)] overflow-hidden rounded-[1.75rem] bg-surface-dark">
            <img src={model.image} alt="" className={cn("absolute inset-0 -z-10 size-full object-cover", device === "desktop" ? "opacity-40" : "hidden")} />
            {showFrame && (
              <div
                className={cn(
                  "absolute inset-y-0 left-1/2 -translate-x-1/2 overflow-hidden bg-surface-dark transition-opacity duration-500",
                  loadedKey === frameKey ? "opacity-100" : "opacity-0",
                )}
                style={{ width: viewWidth }}
              >
                <iframe
                  key={frameKey}
                  src={model.href}
                  title={`Modelo ao vivo: ${model.name}`}
                  tabIndex={isUsing ? 0 : -1}
                  onLoad={(event) => {
                    // Mesma origem: esconde a barra de rolagem do modelo dentro do palco.
                    event.currentTarget.contentDocument?.documentElement.style.setProperty("scrollbar-width", "none");
                    setLoadedKey(frameKey);
                  }}
                  className="origin-top-left border-0"
                  style={{
                    width: DEVICE_WIDTH[device],
                    height: size.height / scale,
                    transform: `scale(${scale})`,
                  }}
                />
              </div>
            )}
            {!isUsing && (
              <button
                type="button"
                onClick={() => setIsUsing(true)}
                className="group absolute inset-0 flex items-end justify-center bg-gradient-to-t from-surface-darker/70 to-transparent to-35% pb-7"
              >
                <span className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-lime px-7 font-semibold text-surface-darker transition-[background-color,scale] duration-150 ease-[var(--ease-out)] group-hover:bg-[#b5dc22] group-active:scale-[0.97]">
                  <MousePointerClick aria-hidden="true" className="size-5" />
                  Usar este site
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Celular e tablet: carrossel com arraste nativo */}
      <ul className="-mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:hidden">
        {models.map(({ segment, name, feature, href, image }) => (
          <li key={href} className="w-[80vw] max-w-[22rem] shrink-0 snap-start">
            <a href={href} target="_blank" rel="noopener" className="relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-surface-dark p-6 text-white">
              <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_25%,rgb(3_18_11/0.94)_88%)]" />
              <span className="font-wide text-2xl leading-tight font-semibold">{segment}</span>
              <span className="mt-1 text-white/80">{name}</span>
              <span className="mt-4 inline-flex items-center justify-between gap-3 font-semibold text-lime">
                {feature}
                <ArrowUpRight aria-hidden="true" className="size-6 shrink-0" />
              </span>
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
