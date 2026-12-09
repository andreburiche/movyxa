"use client";

import { useEffect, useState } from "react";

/** Palavra do título que troca em ciclo com transição suave (parada com "reduzir movimento"). */
export function RotatingWord({ words, interval = 2600 }: { words: readonly string[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((value) => (value + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <span key={index} className="anim-word inline-block whitespace-nowrap">
        <span className="text-gradient-dark">
          {words[index]}
        </span>
      </span>
    </span>
  );
}
