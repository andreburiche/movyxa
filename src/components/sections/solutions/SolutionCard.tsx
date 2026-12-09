import { ArrowRight } from "lucide-react";
import type { Solution } from "@/data/solutions";

export function SolutionCard({ solution }: { solution: Solution }) {
  const { icon: Icon, title, description } = solution;

  return (
    <a
      href="#contato"
      className="card-tech group flex h-full flex-col p-5 xl:p-6"
    >
      <span className="bg-lime inline-flex size-12 items-center justify-center rounded-2xl text-surface-darker shadow-glow transition-transform duration-300 group-hover:scale-105">
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <h3 className="mt-5 text-base leading-snug font-semibold text-text-primary xl:text-[1.0625rem]">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">{description}</p>
      <span
        aria-hidden="true"
        className="mt-5 inline-flex size-9 items-center justify-center rounded-full bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
      >
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
