/* eslint-disable @next/next/no-img-element -- logos estáticos de parceiros */
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { cn } from "@/lib/cn";
import { partners, type Partner } from "@/data/partners";

/** Uma lista de logos. A faixa repete a lista duas vezes para o letreiro rodar sem emenda. */
function LogoList({ copy }: { copy?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16" aria-hidden={copy || undefined}>
      {partners.map((partner) => (
        <li key={partner.name} className="flex shrink-0 items-center">
          <PartnerMark partner={partner} focusable={!copy} />
        </li>
      ))}
    </ul>
  );
}

function PartnerMark({ partner, focusable }: { partner: Partner; focusable: boolean }) {
  const { name, logo, square, compact, href } = partner;
  const mark = logo ? (
    <img
      src={logo}
      alt={focusable ? name : ""}
      className={cn(
        "w-auto max-w-none object-contain opacity-75 brightness-0 invert transition-opacity duration-200 hover:opacity-100",
        square ? "h-12" : compact ? "h-6" : "h-9",
      )}
    />
  ) : (
    <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight text-white/75">{name}</span>
  );
  if (!href) return mark;
  return (
    <SmartLink href={href} aria-label={name} tabIndex={focusable ? undefined : -1}>
      {mark}
    </SmartLink>
  );
}

/** Faixa de clientes e parceiros: sempre em uma linha, rolando devagar (para ao passar o mouse). */
export function Partners() {
  if (partners.length === 0) return null;

  return (
    <section aria-labelledby="parceiros-title" className="border-t border-white/15 bg-surface-darker py-8">
      <Container className="flex flex-col items-center gap-5 lg:flex-row lg:gap-10">
        <h2 id="parceiros-title" className="shrink-0 whitespace-nowrap text-sm font-semibold text-white/70">
          Quem confia na MOVYXA
        </h2>
        <div className="partners-marquee w-full min-w-0 flex-1">
          <div className="partners-track">
            <LogoList />
            <LogoList copy />
          </div>
        </div>
      </Container>
    </section>
  );
}
