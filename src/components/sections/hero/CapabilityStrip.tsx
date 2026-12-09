import { solutions } from "@/data/solutions";
import { revealDelay } from "@/lib/reveal";

/** Faixa compacta de soluções exibida dentro do hero (3 colunas no mobile, 6 a partir do sm). */
export function CapabilityStrip() {
  return (
    <div>
      <h2 className="sr-only">O que desenvolvemos</h2>
      <ul className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-6 sm:gap-x-4 xl:max-w-[74%]">
        {solutions.map(({ icon: Icon, shortTitle }, index) => (
          <li
            key={shortTitle}
            data-reveal
            style={revealDelay(300 + index * 60)}
            className="flex flex-col items-start gap-2 lg:flex-row lg:items-center"
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-accent">
              <Icon aria-hidden="true" className="size-[1.125rem]" />
            </span>
            <span className="text-xs leading-tight font-medium text-text-inverse-muted">
              {shortTitle}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
