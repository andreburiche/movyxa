import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { SmartLink } from "./SmartLink";

type Variant = "primary" | "outline-dark" | "outline-light";
type Size = "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-lime text-surface-darker hover:bg-[#b5dc22]",
  "outline-dark":
    "border border-white/30 bg-white/5 text-text-inverse hover:border-white/60 hover:bg-white/10",
  "outline-light":
    "border border-border bg-surface text-text-primary hover:border-primary/40 hover:text-primary",
};

const sizeClasses: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-13 px-7 text-base",
};

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  variant?: Variant;
  size?: Size;
  /** `true` = seta simples; `"circle"` = seta dentro de um círculo claro. */
  withArrow?: boolean | "circle";
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "lg",
  withArrow = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <SmartLink
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,border-color,color,box-shadow,scale] duration-150 ease-[var(--ease-out)] active:scale-[0.97]",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
      {withArrow === "circle" ? (
        <span
          aria-hidden="true"
          className="-mr-3 inline-flex size-8 items-center justify-center rounded-full bg-white text-surface-darker transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
        >
          <ArrowRight className="size-4" />
        </span>
      ) : (
        withArrow && (
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
          />
        )
      )}
    </SmartLink>
  );
}
