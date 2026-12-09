"use client";

import { ChevronDown } from "lucide-react";
import { useId, useMemo, useState } from "react";
import type { LegalSection } from "@/data/legal/shared";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/useActiveSection";

type TocItem = Pick<LegalSection, "id" | "title">;

/** Sumário fixo no desktop; recolhível abaixo de lg (só com JS — sem JS permanece aberto). */
export function LegalToc({ sections }: { sections: TocItem[] }) {
  const ids = useMemo(() => sections.map((section) => section.id), [sections]);
  const activeId = useActiveSection(ids);
  const [isOpen, setIsOpen] = useState(false);
  const listId = useId();
  const activeTitle = sections.find((section) => section.id === activeId)?.title;

  return (
    <nav
      aria-label="Nesta página"
      className="rounded-2xl border border-border bg-surface p-4 shadow-card lg:sticky lg:top-28 lg:self-start lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
    >
      <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase max-lg:[.js_&]:hidden">
        Nesta página
      </p>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
        className="hidden min-h-11 w-full items-center justify-between gap-3 text-left max-lg:[.js_&]:flex"
      >
        <span className="min-w-0">
          <span className="block text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            Nesta página
          </span>
          {activeTitle && (
            <span className="block truncate text-sm font-semibold text-text-primary">
              {activeTitle}
            </span>
          )}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-5 shrink-0 text-primary transition-transform", isOpen && "rotate-180")}
        />
      </button>
      <ol
        id={listId}
        className={cn(
          "mt-3 flex flex-col border-l border-border text-sm",
          !isOpen && "max-lg:[.js_&]:hidden",
        )}
      >
        {sections.map(({ id, title }) => {
          const isActive = id === activeId;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "-ml-px inline-flex min-h-10 items-center border-l-2 pl-4 transition-colors",
                  isActive
                    ? "border-primary font-semibold text-primary"
                    : "border-transparent text-text-secondary hover:border-primary/40 hover:text-text-primary",
                )}
              >
                {title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
