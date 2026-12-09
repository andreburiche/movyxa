import Image from "next/image";
import logo from "@/assets/brand/movyxa-logo-wordmark.webp";
import mark from "@/assets/brand/movyxa-mark.webp";
import { cn } from "@/lib/cn";

interface LogoProps {
  /** Mantido por compatibilidade: o logotipo oficial já inclui o slogan "Gestão que move". */
  showTagline?: boolean;
  className?: string;
}

/** Símbolo "M" oficial (fita verde). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src={mark}
      alt=""
      aria-hidden="true"
      className={cn("h-8 w-auto", className)}
      sizes="96px"
    />
  );
}

/** Logotipo oficial MOVYXA sem o slogan miúdo (ilegível em 40px). */
export function Logo({ className }: LogoProps) {
  return (
    <Image
      src={logo}
      alt="MOVYXA"
      priority
      sizes="240px"
      className={cn("h-7 w-auto sm:h-8", className)}
    />
  );
}
