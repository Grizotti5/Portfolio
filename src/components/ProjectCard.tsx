import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Icon } from "./Icons";
import { mockups } from "./Mockups";

function Cover({ project, large }: { project: Project; large?: boolean }) {
  if (project.image) {
    const host = project.liveUrl ? new URL(project.liveUrl).host : "";
    return (
      <div className="bg-linear-to-br from-accent/25 via-surface-2 to-accent-2/20 px-5 pt-5">
        <div className="overflow-hidden rounded-t-xl border border-b-0 border-line bg-surface shadow-[0_-10px_40px_-20px_rgb(0_0_0/0.35)] transition-transform duration-500 group-hover:-translate-y-1.5">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
            <span className="size-2 rounded-full bg-[#ff5f57]" />
            <span className="size-2 rounded-full bg-[#febc2e]" />
            <span className="size-2 rounded-full bg-[#28c840]" />
            {host && (
              <span className="ml-2 truncate rounded-md bg-bg/70 px-2 py-0.5 font-mono text-[10px] text-muted">{host}</span>
            )}
          </div>
          <Image
            src={project.image}
            alt={`Página inicial do projeto ${project.title}`}
            width={1200}
            height={750}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }
  const Mockup = mockups[project.slug];
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden bg-linear-to-br from-accent/45 via-surface-2 to-accent-2/40 dark:from-accent/30 dark:to-accent-2/20 ${
        Mockup ? (large ? "min-h-64 p-6 sm:p-10 lg:h-full" : "min-h-52 p-6 sm:px-10") : large ? "h-44 sm:h-56 lg:h-full lg:min-h-72" : "h-36"
      }`}
    >
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.10),transparent_55%)]" />
      {Mockup ? (
        <>
          <div
            className="theme-dark relative w-full max-w-sm transition-transform duration-500 group-hover:-translate-y-1"
            aria-hidden="true"
          >
            <Mockup />
          </div>
          <span className="absolute bottom-2 right-3 rounded bg-surface/80 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-muted">Ilustração</span>
        </>
      ) : (
        <Icon name={project.icon} className={`${large ? "size-16" : "size-12"} relative text-ink/85`} strokeWidth={1.5} />
      )}
    </div>
  );
}

function Techs({ techs }: { techs: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
      {techs.map((t) => (
        <li key={t} className="rounded-md border border-line bg-bg/40 px-2.5 py-1 text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Metrics({ metrics, size = "sm" }: { metrics?: Project["metrics"]; size?: "sm" | "lg" }) {
  if (!metrics?.length) return null;
  return (
    <dl className={`grid gap-3 ${size === "lg" ? "sm:grid-cols-3" : "mt-5 grid-cols-2 sm:grid-cols-3"}`}>
      {metrics.map((m) => (
        <div
          key={m.label}
          className={`rounded-xl border border-line bg-bg/50 ${size === "lg" ? "p-5 shadow-card" : "px-3 py-2"}`}
        >
          <dt className="sr-only">{m.label}</dt>
          <dd>
            <span className={`block font-display font-bold text-gradient ${size === "lg" ? "text-3xl" : "text-xl"}`}>
              {m.value}
            </span>
            <span className={`block text-muted ${size === "lg" ? "mt-1 text-sm" : "text-xs"}`}>{m.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Actions({ project }: { project: Project }) {
  if (!project.caseStudy && !project.liveUrl && !project.partner) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
      {project.caseStudy && (
        <Link href={`/projetos/${project.slug}`} className="inline-flex items-center gap-1.5 text-accent-2 hover:underline">
          Ver estudo de caso <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-accent-2 hover:underline"
        >
          Ver site ao vivo <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      )}
      {project.partner && (
        <a
          href={project.partner.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-muted hover:text-ink hover:underline"
        >
          Parceiro: {project.partner.name} <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      )}
    </div>
  );
}

const card =
  "spot reveal group overflow-hidden rounded-3xl border border-line bg-surface shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_var(--glow-1)]";

/** Cartão grande, usado nos projetos principais. */
export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className={`${card} grid lg:grid-cols-[2fr_3fr]`}>
      <Cover project={project} large />
      <div className="p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent-2">{project.kicker}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
        <Metrics metrics={project.metrics} />
        <Techs techs={project.techs} />
        <Actions project={project} />
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`${card} flex flex-col`}>
      <Cover project={project} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent-2">{project.kicker}</p>
          {project.category === "demo" && (
            <span className="rounded-full border border-line bg-bg/60 px-2.5 py-0.5 text-[11px] font-medium text-muted">
              Demonstração
            </span>
          )}
        </div>
        <h3 className="mt-2 font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-auto">
          <Techs techs={project.techs} />
          <Actions project={project} />
        </div>
      </div>
    </article>
  );
}
