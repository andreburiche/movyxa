import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { isExternalHref } from "@/lib/cn";

type SmartLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

/** Usa next/link para rotas internas e abre links externos em nova aba com segurança. */
export function SmartLink({ href, children, ...props }: SmartLinkProps) {
  if (isExternalHref(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    );
  }

  // Páginas estáticas em /public (ex.: modelos de site): link comum, sem o roteador do Next, em nova aba.
  if (/\.html(#|$)/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener" {...props}>
        {children}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}
