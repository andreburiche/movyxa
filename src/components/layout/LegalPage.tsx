import { CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import type { LegalDocument } from "@/data/legal/shared";
import { siteConfig } from "@/data/site";
import { LegalText } from "./LegalText";
import { LegalToc } from "./LegalToc";
import { SiteShell } from "./SiteShell";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" });

function formatDate(isoDate: string) {
  return dateFormatter.format(new Date(isoDate));
}

export function LegalPage({ document }: { document: LegalDocument }) {
  const { title, summary, updatedAt, sections } = document;

  return (
    <SiteShell>
      <section className="bg-hero relative isolate overflow-hidden pt-32 pb-14 text-text-inverse lg:pt-36">
        <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
        <Container className="max-w-5xl">
          <Badge tone="dark">Transparência e LGPD</Badge>
          <h1 className="text-heading mt-5 font-semibold tracking-tight text-white">{title}</h1>
          <p className="text-lead mt-4 max-w-3xl text-text-inverse-muted">{summary}</p>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-text-inverse-muted">
            <CalendarDays aria-hidden="true" className="size-4 text-accent" />
            Última atualização: <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
          </p>
        </Container>
      </section>

      <Container className="grid max-w-5xl gap-10 py-14 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14 lg:py-20">
        <LegalToc sections={sections.map(({ id, title }) => ({ id, title }))} />

        <article className="min-w-0">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="border-b border-border py-8 first:pt-0 last:border-0"
            >
              <h2
                id={`${section.id}-title`}
                className="flex items-baseline gap-3 text-title font-semibold text-text-primary"
              >
                <span aria-hidden="true" className="font-display text-sm text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>
              <div className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-text-secondary">
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>
                    <LegalText text={paragraph} />
                  </p>
                ))}
                {section.items && (
                  <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
                    {section.items.map((item) => (
                      <li key={item}>
                        <LegalText text={item} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <div className="card-tech mt-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-text-secondary">
              Ficou com alguma dúvida sobre este documento?
            </p>
            <ButtonLink href={siteConfig.contact.href} size="md" withArrow>
              {siteConfig.contact.label}
            </ButtonLink>
          </div>
        </article>
      </Container>
    </SiteShell>
  );
}
