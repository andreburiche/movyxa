import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Badge } from "./Badge";

interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "split";
  className?: string;
}

/** Cabeçalho padrão de seção: badge + H2 + descrição (lado a lado no desktop quando "split"). */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      data-reveal
      className={cn(
        "flex flex-col gap-5",
        align === "split" && "lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        className,
      )}
    >
      <div className="max-w-2xl">
        {eyebrow && <Badge tone={tone}>{eyebrow}</Badge>}
        <h2
          id={id}
          className={cn(
            "text-heading mt-5 font-semibold tracking-tight",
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
