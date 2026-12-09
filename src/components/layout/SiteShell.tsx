import type { ReactNode } from "react";
import { FloatingCta } from "@/components/effects/FloatingCta";
import { MotionEffects } from "@/components/effects/MotionEffects";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="focus-ring-dark fixed top-3 left-3 z-[80] -translate-y-24 rounded-full bg-white px-5 py-3 text-sm font-semibold text-text-primary shadow-card transition-transform focus-visible:translate-y-0"
      >
        Pular para o conteúdo principal
      </a>
      <MotionEffects />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <FloatingCta />
      <RevealObserver />
    </>
  );
}
