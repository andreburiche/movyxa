"use client";

import { Menu, X } from "lucide-react";
import { useCallback, useRef } from "react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SmartLink } from "@/components/ui/SmartLink";
import { mainNav } from "@/data/site";

/** Drawer mobile baseado em <dialog> nativo: foco preso, Esc fecha e o foco retorna ao gatilho. */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const open = useCallback(() => {
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    document.body.style.overflow = "";
    dialogRef.current?.close();
  }, []);

  const handleClose = useCallback(() => {
    document.body.style.overflow = "";
    triggerRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDialogElement>) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close();
    },
    [close],
  );

  const handleBackdropClick = useCallback(
    (event: React.MouseEvent<HTMLDialogElement>) => {
      if (event.target === dialogRef.current) close();
    },
    [close],
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        aria-label="Abrir menu"
        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu principal"
        onClose={handleClose}
        onKeyDown={handleKeyDown}
        onClick={handleBackdropClick}
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-surface-dark p-0 text-text-inverse backdrop:bg-surface-darker/70 backdrop:backdrop-blur-sm open:animate-[drawer-in_0.3s_ease-out]"
      >
        <div className="flex h-full flex-col px-6 pt-5 pb-8">
          <div className="flex items-center justify-between">
            <Logo showTagline={false} />
            <button
              type="button"
              onClick={close}
              aria-label="Fechar menu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <nav aria-label="Principal (mobile)" className="mt-10 flex-1">
            <ul className="flex flex-col gap-1">
              {mainNav.map((item) => (
                <li key={item.label}>
                  <SmartLink
                    href={item.href}
                    onClick={close}
                    className="flex min-h-12 items-center rounded-xl px-4 font-display text-lg font-medium text-text-inverse transition-colors hover:bg-white/5"
                  >
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <ButtonLink href="/#contato" withArrow onClick={close} className="w-full">
            Solicitar orçamento
          </ButtonLink>
        </div>
      </dialog>
    </>
  );
}
