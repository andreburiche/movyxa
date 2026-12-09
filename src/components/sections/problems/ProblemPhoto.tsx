import Image from "next/image";
import photo from "@/assets/images/problem-professional.webp";

/**
 * Mobile/tablet: card arredondado abaixo do conteúdo; a legenda fica no fluxo para a foto
 * crescer junto com o texto (zoom / espaçamento ampliado) em vez de cortá-lo.
 * Desktop: ocupa a lateral direita da seção (full-bleed), posicionado em relação à <section>.
 * No desktop a borda esquerda da foto é mascarada (fade), revelando o fundo lilás da seção
 * em vez de sobrepor uma camada branca.
 */
export function ProblemPhoto() {
  return (
    <figure className="relative mt-8 flex min-h-56 flex-col justify-end overflow-hidden rounded-[1.75rem] bg-surface-darker shadow-card sm:min-h-80 md:min-h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:block lg:min-h-0 lg:w-[42%] lg:rounded-none lg:bg-transparent lg:shadow-none">
      <Image
        src={photo}
        alt="Profissional sorridente trabalhando com um notebook em um escritório moderno."
        fill
        sizes="(min-width: 1024px) 42vw, 100vw"
        placeholder="blur"
        className="object-cover object-[72%_center] lg:[mask-image:linear-gradient(to_right,transparent_0%,rgb(0_0_0/0.35)_12%,#000_32%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-surface-darker/80 via-transparent to-transparent lg:hidden"
      />
      <figcaption className="relative mx-6 mt-8 mb-6 max-w-[16rem] -rotate-6 font-script text-3xl leading-[0.95] text-white [text-shadow:0_2px_18px_rgb(4_23_13/0.95)] sm:text-4xl lg:absolute lg:top-[10%] lg:right-[6%] lg:m-0 lg:max-w-[8rem] lg:text-right xl:text-[2.4rem]">
        Mais soluções para pessoas e projetos reais.
      </figcaption>
    </figure>
  );
}
