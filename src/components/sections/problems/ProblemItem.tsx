import type { CSSProperties } from "react";
import type { Problem } from "@/data/problems";
import { revealDelay } from "@/lib/reveal";

interface ProblemItemProps {
  problem: Problem;
  index: number;
}

/** Card de pergunta: vidro claro; no hover o ícone é preenchido com a cor da pergunta. */
export function ProblemItem({ problem, index }: ProblemItemProps) {
  const { icon: Icon, question, color } = problem;

  return (
    <li
      data-reveal
      style={{ ...revealDelay(index * 70), "--problem-color": color } as CSSProperties}
      className="group flex items-center gap-3 rounded-xl border border-white bg-white/75 px-3.5 py-3 shadow-card ring-1 ring-primary/5 backdrop-blur-sm transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-card-hover"
    >
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--problem-color)_10%,transparent)] text-[var(--problem-color)] transition-colors duration-300 group-hover:bg-[var(--problem-color)] group-hover:text-white">
        <Icon aria-hidden="true" className="size-[1.125rem]" />
      </span>
      <span className="text-[0.8125rem] leading-snug font-medium text-text-primary">{question}</span>
    </li>
  );
}
