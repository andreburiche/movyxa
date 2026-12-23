import { ArrowRight } from "lucide-react";
import { PhoneMockup } from "@/components/mockups/PhoneMockup";
import { ProjectMockup } from "@/components/mockups/ProjectMockup";
import { SmartLink } from "@/components/ui/SmartLink";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const { name, category, description, icon: Icon, accent, mockup, href } = project;
  const linkLabel = href ? "Ver projeto" : "Quero algo assim";

  return (
    <article className="card-tech-dark group flex h-full flex-col p-5">
      <header className="flex items-start gap-3">
        <span
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-white"
          style={{ background: accent, boxShadow: `0 10px 30px -10px ${accent}` }}
        >
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-sm text-text-inverse-muted">
            {category}
          </p>
          <h3 className="text-lg leading-tight font-semibold text-white">{name}</h3>
        </div>
      </header>

      <p className="mt-3 text-sm leading-relaxed text-text-inverse-muted">{description}</p>

      <div
        className="relative mt-5 hidden flex-1 rounded-2xl px-3 pt-4 pb-6 transition-transform duration-300 ease-out group-hover:scale-[1.02] sm:block"
        style={{ background: `radial-gradient(120% 90% at 50% 0%, ${accent}40, transparent 70%)` }}
      >
        <div className="w-[88%]">
          <ProjectMockup variant={mockup} accent={accent} />
        </div>
        <PhoneMockup className="absolute right-2 bottom-1 w-[22%]" />
      </div>

      <SmartLink
        href={href ?? "#contato"}
        aria-label={`${linkLabel}: ${name}`}
        className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
      >
        {linkLabel}
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
      </SmartLink>
    </article>
  );
}
