import Image from "next/image";
import heroArt from "@/assets/images/hero-art.webp";

/**
 * Arte principal do hero (notebook, smartphone e cards). As bordas recebem máscara de
 * fade para se fundirem ao fundo; a imagem avança até a borda do container (compensando o padding).
 * É o maior elemento acima da dobra (LCP), por isso carrega com prioridade.
 */
export function HeroArt() {
  return (
    <div className="relative -mx-4 sm:-mx-6 lg:mr-[-2rem] lg:ml-0 xl:mr-[-2.5rem]">
      <div
        aria-hidden="true"
        className="absolute inset-[10%] -z-10 rounded-full bg-[radial-gradient(circle,rgb(31_181_74/0.45),rgb(11_93_44/0.2)_45%,transparent_70%)] blur-3xl"
      />
      <Image
        src={heroArt}
        alt="Notebook e smartphone exibindo painéis de sistemas MOVYXA, com destaques para dados em tempo real, segurança e estabilidade e processos mais eficientes."
        sizes="(min-width: 1024px) 58vw, 100vw"
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        className="h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_85%,transparent),linear-gradient(to_right,transparent,#000_10%,#000_94%,transparent)] [mask-composite:intersect]"
      />
    </div>
  );
}
