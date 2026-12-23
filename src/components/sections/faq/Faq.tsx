import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { faq } from "@/data/faq";
import { whatsappLink } from "@/data/site";

/** Perguntas frequentes: tira objeções antes do contato. Acordeão nativo (<details>). */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-surface py-section">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="faq-title" className="text-heading font-semibold tracking-[-0.035em] text-text-primary">
            Dúvidas de quem está começando.
          </h2>
          <p className="text-lead mt-5 max-w-sm text-text-secondary">
            Não achou a sua?{" "}
            <SmartLink
              href={whatsappLink("Olá, MOVYXA! Tenho uma dúvida.")}
              className="font-semibold text-primary underline underline-offset-4"
            >
              Pergunte no WhatsApp
            </SmartLink>
            .
          </p>
        </div>

        <div>
          {faq.map(({ question, answer }, index) => (
            <details key={question} name="faq" className="faq-item group border-b border-text-primary/15 first:border-t" open={index === 0}>
              <summary className="font-wide flex min-h-18 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg leading-snug font-semibold tracking-[-0.02em] text-text-primary transition-colors duration-150 hover:text-primary sm:text-xl [&::-webkit-details-marker]:hidden">
                {question}
                <Plus aria-hidden="true" className="size-6 shrink-0 text-primary transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-45" />
              </summary>
              <p className="faq-body max-w-[62ch] pb-7 text-[1.0625rem] leading-relaxed text-text-secondary">{answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
