"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Efeitos globais leves (não renderiza nada):
 * - luz que segue o mouse nos elementos `.spot` (variáveis --x/--y);
 * - entrada ao rolar para elementos `.reveal` (classe `is-visible`).
 *   Os elementos só ficam ocultos quando o <html> tem a classe `js-reveal`,
 *   adicionada por script no <head>; sem JavaScript, tudo aparece normalmente.
 */
export function Spotlight() {
  const pathname = usePathname();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(".spot") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Refaz a observação a cada troca de página (navegação do Next sem recarregar)
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
