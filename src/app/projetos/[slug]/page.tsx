import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies, type Project } from "@/data/projects";
import { Icon } from "@/components/Icons";
import { mockups } from "@/components/Mockups";
import { PrimaryContactButton } from "@/components/Buttons";
import { Metrics } from "@/components/ProjectCard";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = caseStudies.find((c) => c.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projetos/${p.slug}` },
    openGraph: {
      title: p.title,
      description: p.summary,
      url: `/projetos/${p.slug}`,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    },
  };
}

type SolutionItem = NonNullable<Project["solution"]>[number];

/** Agrupa os itens de "O que foi feito" pelo campo `group`, mantendo a ordem. */
function groupSolution(items: SolutionItem[]): [string, SolutionItem[]][] {
  const groups = new Map<string, SolutionItem[]>();
  for (const item of items) {
    const key = item.group ?? "";
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return [...groups.entries()];
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <h2 className="mb-4 font-display text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();
  const p = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const Mockup = mockups[p.slug];

  return (
    <article className="page-glow pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link href="/#projetos" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden="true" /> Voltar aos projetos
        </Link>

        <header className="mt-8 pb-10">
          <div className="mb-5 inline-flex rounded-xl bg-accent/15 p-3 text-accent">
            <Icon name={p.icon} className="size-7" />
          </div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-accent-2">{p.kicker}</p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{p.summary}</p>
          {p.partner && (
            <a
              href={p.partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-2 hover:underline"
            >
              Desenvolvido para {p.partner.name} <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          )}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias">
            {p.techs.map((t) => (
              <li key={t} className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-muted">
                {t}
              </li>
            ))}
          </ul>
          {Mockup && (
            <div className="relative mt-10 flex items-center justify-center overflow-hidden rounded-2xl border border-line bg-linear-to-br from-accent/45 via-surface-2 to-accent-2/40 px-6 dark:from-accent/30 dark:to-accent-2/20 py-10 sm:py-14">
              <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="theme-dark relative w-full max-w-md" aria-hidden="true">
                <Mockup />
              </div>
              <span className="absolute bottom-2 right-3 rounded bg-surface/80 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-muted">Ilustração</span>
            </div>
          )}
        </header>

        {p.context && (
          <Block title="Contexto">
            <p className="leading-relaxed text-muted">{p.context}</p>
          </Block>
        )}

        {p.problem && (
          <Block title="O problema">
            <p className="leading-relaxed text-muted">{p.problem}</p>
          </Block>
        )}

        {p.solution && (
          <Block title="O que foi feito">
            <div className="space-y-8">
              {groupSolution(p.solution).map(([group, items]) => (
                <div key={group || "itens"}>
                  {group && (
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent-2">{group}</h3>
                  )}
                  <div className={`grid gap-4 ${items.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
                    {items.map((s) => (
                      <div key={s.title} className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                        <h4 className="font-display font-semibold">{s.title}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {p.role && (
              <p className="mt-6 leading-relaxed text-muted">
                <strong className="text-ink">Minha atuação:</strong> {p.role}
              </p>
            )}
          </Block>
        )}

        {Boolean(p.result || p.metrics?.length) && (
          <Block title="Resultado">
            <Metrics metrics={p.metrics} size="lg" />
            {p.result && <p className={`leading-relaxed text-muted ${p.metrics?.length ? "mt-6" : ""}`}>{p.result}</p>}
          </Block>
        )}

        {p.category === "profissional" && (
          <p className="border-t border-line pt-8 text-sm text-muted">
            Sistema corporativo: nome da empresa, código e dados reais foram omitidos por confidencialidade.
          </p>
        )}

        <div className="mt-12 flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-xl font-semibold">Precisa de algo parecido?</p>
            <p className="mt-1 text-muted">Me conte sobre o seu processo e eu proponho uma solução.</p>
          </div>
          <PrimaryContactButton className="shrink-0" />
        </div>

        {next.slug !== p.slug && (
          <Link
            href={`/projetos/${next.slug}`}
            className="mt-8 flex items-center justify-between rounded-2xl border border-line p-6 transition-colors hover:border-muted/40"
          >
            <span>
              <span className="block text-sm text-muted">Próximo estudo de caso</span>
              <span className="font-display text-lg font-semibold">{next.title}</span>
            </span>
            <ArrowRight className="size-5 text-accent-2" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
