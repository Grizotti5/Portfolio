"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Alterna entre claro e escuro e guarda a escolha no navegador.
 * O ícone certo aparece só via CSS (`dark:`), então não há "piscada" ao carregar.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // navegação privada ou armazenamento bloqueado: o tema vale só nesta visita
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Alternar tema claro ou escuro"
      title="Alternar tema claro ou escuro"
      className={`rounded-lg border border-line p-2 text-muted transition-colors hover:text-ink ${className}`}
    >
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
    </button>
  );
}

/** Roda antes da página aparecer, para aplicar o tema salvo ou o do sistema. */
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}})();`;
