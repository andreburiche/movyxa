import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface GradientTextProps {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}

export function GradientText({ children, tone = "light", className }: GradientTextProps) {
  return (
    <span className={cn(tone === "dark" ? "text-gradient-dark" : "text-gradient-light", className)}>
      {children}
    </span>
  );
}
