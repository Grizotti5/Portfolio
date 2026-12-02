import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  accent,
  intro,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  /** Final do título, mostrado em serifa itálica colorida. */
  accent?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal mb-12 max-w-3xl">
          {eyebrow && (
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent-2">{eyebrow}</p>
          )}
          <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            {title}
            {accent && (
              <>
                {" "}
                <span className="serif-i text-gradient pr-1">{accent}</span>
              </>
            )}
          </h2>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
