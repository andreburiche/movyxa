import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "split";
  className?: string;
}

/**
 * Cabeçalho padrão de seção: H2 + descrição (lado a lado no desktop quando "split").
 * Sem rótulo acima do título (regra impeccable): o título fala por si. `eyebrow` é aceito
 * só por compatibilidade e não é exibido.
 */
export function SectionHeading({
  id,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "split" && "lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        className,
      )}
    >
      <div className="max-w-[20ch] text-heading">
        <h2
          id={id}
          className={cn(
            "text-heading font-semibold tracking-[-0.035em]",
            isDark ? "text-text-inverse" : "text-text-primary",
          )}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            "text-lead max-w-md",
            isDark ? "text-text-inverse-muted" : "text-text-secondary",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
