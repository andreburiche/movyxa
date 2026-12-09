import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Container global: fundo da seção é full-width, conteúdo limitado a 1400px. */
export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10", className)}
      {...props}
    />
  );
}
