import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { segments } from "@/data/segments";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/cn";

interface MarqueeItem {
  icon: LucideIcon;
  label: string;
}

function MarqueeRow({
  items,
  reverse = false,
  duration,
  outline = false,
}: {
  items: MarqueeItem[];
  reverse?: boolean;
  duration: string;
  outline?: boolean;
}) {
  // Garante largura suficiente para o loop contínuo em telas largas.
  const base = items.length < 8 ? [...items, ...items] : items;
  const track = [...base, ...base];

  return (
    <div className="marquee">
      <ul
        className="marquee-track"
        data-direction={reverse ? "reverse" : undefined}
        style={{ "--marquee-duration": duration } as CSSProperties}
      >
        {track.map(({ icon: Icon, label }, index) => (
          <li
            key={`${label}-${index}`}
            aria-hidden={index >= items.length ? true : undefined}
            className={cn(
              "flex shrink-0 items-center gap-3 px-6 font-display font-semibold whitespace-nowrap sm:px-8",
              outline
                ? "text-2xl text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.4)] sm:text-4xl"
                : "text-lg text-white/85 sm:text-xl",
            )}
          >
            <Icon
              aria-hidden="true"
              className={cn("shrink-0", outline ? "size-6 text-primary sm:size-8" : "size-5 text-accent")}
            />
            {label}
            <span aria-hidden="true" className="ml-6 text-primary sm:ml-8">
              ✦
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Faixas em movimento contínuo com as frentes de atuação e os setores atendidos. */
export function TechMarquee() {
  return (
    <section
      aria-label="O que fazemos e para quem"
      className="relative overflow-hidden border-y border-white/10 bg-surface-darker py-7 sm:py-9"
    >
      <h2 className="sr-only">O que fazemos e para quem</h2>
      <MarqueeRow
        items={solutions.map(({ icon, title }) => ({ icon, label: title }))}
        duration="55s"
      />
      <div className="mt-5 sm:mt-6">
        <MarqueeRow items={segments.map(({ icon, label }) => ({ icon, label }))} reverse outline duration="45s" />
      </div>
    </section>
  );
}
