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
        "flex items-center gap-2.5 text-sm font-semibold",
        tone === "dark" ? "text-accent" : "text-primary",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-px w-6", tone === "dark" ? "bg-accent" : "bg-primary")}
      />
      {children}
    </p>
  );
}
