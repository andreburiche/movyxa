import { Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GradientText } from "@/components/ui/GradientText";

/** Banner verde-claro ao final da seção: coluna no mobile, linha quando o container tem ≥ 36rem. */
export function ProblemCta() {
  return (
    <div
      data-reveal
      className="mt-5 flex flex-col gap-4 rounded-2xl border border-primary/15 bg-[linear-gradient(90deg,#e5f4d6_0%,#f1f8ec_60%,#e2f1d3_100%)] p-4 shadow-card @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-6 @xl:py-3.5"
    >
      <div className="flex items-center gap-3">
        <span className="bg-lime inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-surface-darker shadow-glow">
          <Sparkles aria-hidden="true" className="size-5" />
        </span>
        <p className="text-sm leading-snug text-text-secondary">
          Você não precisa saber qual tecnologia usar.
          <strong className="block font-display font-semibold text-text-primary">
            Conte o problema. Nós pensamos <GradientText>na solução.</GradientText>
          </strong>
        </p>
      </div>
      <ButtonLink href="#contato" size="md" withArrow className="w-full shrink-0 @md:w-auto">
        Quero conversar sobre meu projeto
      </ButtonLink>
    </div>
  );
}
