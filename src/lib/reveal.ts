import type { CSSProperties } from "react";

/** Atraso escalonado para elementos com [data-reveal]. */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}
