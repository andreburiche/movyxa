import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface BadgeProps {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}

export function Badge({ children, tone = "light", className }: BadgeProps) {
  return (
    <p
      data-thread
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold",
        tone === "dark"
          ? "border-white/15 bg-white/5 text-accent"
          : "border-primary/20 bg-primary-soft text-primary",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", tone === "dark" ? "bg-accent" : "bg-primary")}
      />
      {children}
    </p>
  );
}
