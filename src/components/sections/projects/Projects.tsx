import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { revealDelay } from "@/lib/reveal";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-title"
      className="py-section bg-hero relative isolate overflow-hidden"
    >
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
      <Container>
        <SectionHeading
          id="projetos-title"
          tone="dark"
          eyebrow="Nossos projetos"
          align="split"
          title={
            <>
              Tecnologia aplicada a <GradientText tone="dark">realidades diferentes.</GradientText>
            </>
          }
          description="Conheça algumas das soluções desenvolvidas para transformar processos, conectar pessoas e facilitar o dia a dia."
        />

        <ul id="produtos" className="mt-10 grid scroll-mt-28 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 xl:grid-cols-4">
          {projects.map((project, index) => (
            <li key={project.slug} data-reveal style={revealDelay(index * 90)}>
              <ProjectCard project={project} />
            </li>
          ))}
          <li data-reveal style={revealDelay(projects.length * 90)} className="sm:col-span-2">
            <div className="flex h-full flex-col justify-between gap-6 rounded-[1.25rem] border border-lime/30 bg-lime/[0.06] p-6 sm:p-8">
              <div>
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-lime text-surface-darker">
                  <Plus aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">E muito mais</h3>
                <p className="mt-2 max-w-md text-text-inverse-muted">
                  Agendamentos, protocolos, ouvidoria, cadastros, relatórios, integrações e
                  aplicativos. Se a sua rotina tem um processo, a gente transforma em sistema.
                </p>
              </div>
              <SmartLink
                href="#contato"
                className="group inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-lime px-5 text-sm font-semibold text-surface-darker transition-colors hover:bg-[#b5dc22]"
              >
                Contar o que eu preciso
                <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </SmartLink>
            </div>
          </li>
        </ul>

        <div className="mt-16 border-t border-white/10 pt-12 lg:mt-20">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Produtos criados pela MOVYXA
            </h3>
            <p className="max-w-md text-text-inverse-muted">
              Soluções próprias apresentadas no nosso Instagram. Toque em uma delas para ver o post.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {products.map(({ name, category, description, icon: Icon, href }, index) => (
              <li key={name} data-reveal style={revealDelay(index * 60)}>
                <SmartLink
                  href={href}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-lime/40 hover:bg-white/[0.06]"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lime">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-text-inverse-muted">{category}</span>
                    <span className="mt-0.5 block font-display text-lg font-semibold text-white">{name}</span>
                    <span className="mt-1.5 block text-sm text-text-inverse-muted">{description}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-white/40 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                  />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
