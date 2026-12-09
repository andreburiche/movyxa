"use client";

import { useEffect, useState } from "react";

/** Distância do topo (px) a partir da qual uma seção é considerada ativa — cobre o header fixo. */
const ACTIVATION_OFFSET = 120;

/**
 * Retorna o id da última seção (na ordem do documento) cujo topo já passou do header.
 * Usa a primeira seção existente como padrão, a última no fim da página, e `null` se nenhuma existir.
 */
export function useActiveSection(ids: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current: string | null = null;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (!current || atBottom || element.getBoundingClientRect().top <= ACTIVATION_OFFSET) {
          current = id;
        }
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [ids]);

  return activeId;
}
