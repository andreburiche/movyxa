"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { mainNav } from "@/data/site";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/useActiveSection";
import { MobileMenu } from "./MobileMenu";

const SCROLL_THRESHOLD = 16;

const sectionIdOf = (href: string) => (href.startsWith("/#") ? href.slice(2) : null);
const SECTION_IDS = mainNav.map((item) => sectionIdOf(item.href)).filter((id): id is string => !!id);

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        isScrolled
          ? "border-white/10 bg-surface-darker/85 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-18 items-center justify-between gap-3 lg:h-20">
        <SmartLink href="/" aria-label="MOVYXA — página inicial" className="shrink-0">
          <Logo />
        </SmartLink>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center xl:gap-1">
            {mainNav.map((item) => {
              const isActive = activeId !== null && sectionIdOf(item.href) === activeId;
              return (
                <li key={item.label}>
                  <SmartLink
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex px-2.5 py-2 text-sm font-medium transition-colors duration-150 hover:text-white xl:px-3.5",
                      "after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-lime after:transition-transform after:duration-200 after:ease-[var(--ease-out)] xl:after:inset-x-3.5",
                      isActive ? "text-white after:scale-x-100" : "text-text-inverse-muted",
                    )}
                  >
                    {item.label}
                  </SmartLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href="/#contato" size="md">
              Solicitar orçamento
            </ButtonLink>
          </div>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
