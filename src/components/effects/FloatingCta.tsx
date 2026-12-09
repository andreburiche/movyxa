"use client";

import { useEffect, useState } from "react";
import { SocialIcon } from "@/components/brand/SocialIcon";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

/** Botão flutuante de contato: aparece depois que o visitante rola além do topo. */
export function FloatingCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const nearEnd =
        window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 520;
      setIsVisible(pastHero && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={siteConfig.contact.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar a MOVYXA no WhatsApp (abre em nova aba)"
      tabIndex={isVisible ? 0 : -1}
      className={cn(
        "focus-ring-dark group fixed right-4 bottom-4 z-40 inline-flex size-12 items-center justify-center rounded-full bg-lime text-surface-darker shadow-[0_14px_32px_-12px_rgb(0_0_0/0.6)] ring-1 ring-black/10 transition-[opacity,transform,scale] active:scale-[0.95] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-6 sm:bottom-6",
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <SocialIcon network="whatsapp" className="size-5 transition-transform duration-300 group-hover:rotate-12" />
    </a>
  );
}
