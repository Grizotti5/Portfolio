import { Fragment } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Code2, Mail, MessageCircle, Sparkles } from "lucide-react";
import { services, site, skills, whatsappUrl, workflow } from "@/data/site";
import { projects } from "@/data/projects";
import { Section } from "@/components/Section";
import { Icon, GithubIcon, LinkedinIcon } from "@/components/Icons";
import { FeaturedProjectCard, ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { buttonStyles, PrimaryContactButton } from "@/components/Buttons";

const featured = projects.filter((p) => p.category === "profissional" && p.caseStudy);
const otherProfessional = projects.filter((p) => p.category === "profissional" && !p.caseStudy);
const freelance = projects.filter((p) => p.category === "freelance");
const demos = projects.filter((p) => p.category === "demo");

const stack = ["Laravel", "Vue.js", "Next.js", "PHP", "MySQL", "Tailwind CSS", "JavaScript", "Docker", "Git", "WordPress"];

/** Números tirados dos próprios dados do portfólio (sem nada inventado). */
const stats = [
  { value: String(projects.filter((p) => p.category !== "demo").length), label: "sistemas em produção em empresas e parceiros" },
  { value: String(demos.length), label: "sites demonstrativos no ar" },
  { value: "Full-stack", label: "do banco de dados à interface" },
];

function SubHeading({ title, text }: { title: string; text: string }) {
  return (
    <div className="reveal mb-6 mt-20 flex flex-col justify-between gap-2 border-t border-line pt-8 first:mt-0 first:border-t-0 first:pt-0 sm:flex-row sm:items-end">
      <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{title}</h3>
      <p className="max-w-md text-sm text-muted sm:text-right">{text}</p>
    </div>
  );
}

function Headline() {
  const words = site.headline.split(" ");
  return (
    <h1
      className="split font-display text-[clamp(2.75rem,7.4vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
      aria-label={`${site.headline} ${site.headlineHighlight}`}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ animationDelay: `${0.1 + i * 0.07}s` }}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
      <span className="w" aria-hidden="true">
        <span className="serif-i text-gradient pr-2" style={{ animationDelay: `${0.1 + words.length * 0.07}s` }}>
          {site.headlineHighlight}
        </span>
      </span>
    </h1>
  );
}

export default function Home() {
  const wa = whatsappUrl();
  const marquee = [...stack, ...stack];

  return (
    <>
      {/* Topo */}
      <section id="inicio" className="relative overflow-hidden pt-32 sm:pt-40">
        <div className="aurora" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div>
            <p className="reveal mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-3 pr-4 text-xs font-medium text-muted backdrop-blur">
              <span className="live size-2 rounded-full bg-whatsapp" aria-hidden="true" />
              Disponível para novos projetos
            </p>
            <Headline />
            <p className="reveal mt-6 font-mono text-sm text-ink/80">
              {site.name} · {site.role}
            </p>
            <p className="reveal mt-5 max-w-xl text-lg leading-relaxed text-muted">{site.subheadline}</p>
            <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row">
              <PrimaryContactButton />
              <a href="#projetos" className={buttonStyles.ghost}>
                Ver projetos <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="reveal relative mx-auto w-full max-w-[20rem] lg:mr-0 lg:max-w-[23rem]">
            {/* brilho suave e cartão em gradiente inclinado, atrás da foto */}
            <div className="absolute -inset-10 rounded-full bg-linear-to-br from-accent/35 to-accent-2/30 blur-3xl" aria-hidden="true" />
            <div
              className="absolute inset-0 rotate-[4deg] rounded-[2rem] bg-linear-to-br from-accent to-accent-2 opacity-60"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-linear-to-b from-accent/40 to-accent-2/40 shadow-[0_30px_60px_-30px_var(--glow-1)] ring-1 ring-white/40">
              <Image
                src="/carolina-grizotti.webp"
                alt="Foto de Carolina Grizotti"
                width={640}
                height={640}
                priority
                sizes="(min-width: 1024px) 368px, 320px"
                className="size-full object-cover object-[50%_35%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/70 via-black/25 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="serif-i text-3xl leading-none">Carolina Grizotti</p>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">Laravel · Vue.js · Next.js</p>
              </div>
            </div>
            <div className="float absolute -left-6 top-[62%] flex items-center gap-2.5 rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-card backdrop-blur sm:-left-12">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
                <Code2 className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm leading-tight">
                <strong className="block font-semibold">Sistemas sob medida</strong>
                <span className="text-muted">do banco à interface</span>
              </span>
            </div>
            <div className="float-2 absolute -right-3 top-[14%] flex items-center gap-2.5 rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-card backdrop-blur sm:-right-8">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent-2/15 text-accent-2">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm leading-tight">
                <strong className="block font-semibold">Boletos e conciliação</strong>
                <span className="text-muted">automação financeira</span>
              </span>
            </div>
          </div>
        </div>

        {/* Números */}
        <div className="relative mx-auto mt-16 max-w-6xl px-4 sm:mt-20 sm:px-6">
          <dl className="reveal grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="bg-surface/80 px-6 py-6 backdrop-blur">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-semibold tracking-[-0.04em]">{s.value}</span>
                  <span className="mt-1 block text-sm text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Faixa de tecnologias */}
        <div className="marquee mt-14 overflow-hidden border-y border-line py-6" aria-label="Principais tecnologias">
          <ul className="marquee-track flex w-max items-center gap-12 whitespace-nowrap">
            {marquee.map((t, i) => (
              <li
                key={`${t}-${i}`}
                aria-hidden={i >= stack.length}
                className={`text-2xl tracking-[-0.03em] sm:text-3xl ${i % 2 ? "serif-i text-muted" : "font-display font-semibold text-ink/85"}`}
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Serviços */}
      <Section
        id="servicos"
        eyebrow="Serviços"
        title="Como posso ajudar"
        accent="sua empresa"
        intro="Do sistema interno que organiza a operação ao site que apresenta seu negócio."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li
              key={s.title}
              className={`spot reveal flex min-h-60 flex-col rounded-3xl border border-line bg-surface p-7 shadow-card ${
                i === 0 || i === 3 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="inline-flex rounded-2xl bg-linear-to-br from-accent/25 to-accent-2/15 p-3 text-accent-2 ring-1 ring-line">
                  <Icon name={s.icon} className="size-6" />
                </div>
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className={`mt-auto pt-10 font-display font-semibold tracking-[-0.02em] ${i === 0 ? "text-3xl" : "text-xl"}`}>
                {s.title}
              </h3>
              <p className={`mt-2 leading-relaxed text-muted ${i === 0 ? "max-w-md text-base" : "text-sm"}`}>{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Projetos */}
      <Section
        id="projetos"
        eyebrow="Projetos"
        title="Trabalhos e"
        accent="experiência"
        intro="Sistemas em produção e projetos demonstrativos. Nos sistemas corporativos, nomes de empresas e dados reais foram omitidos."
        className="border-t border-line"
      >
        <SubHeading title="Experiência profissional" text="Sistemas em que atuei dentro de empresas, usados no dia a dia de operações reais." />
        <div className="flex flex-col gap-6">
          {featured.map((p) => (
            <FeaturedProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {otherProfessional.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        {freelance.length > 0 && (
          <>
            <SubHeading title="Projetos para parceiros" text="Produtos completos entregues para clientes e parceiros, em uso real." />
            <div className="flex flex-col gap-6">
              {freelance.map((p) => (
                <FeaturedProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </>
        )}

        <SubHeading
          title="Projetos demonstrativos"
          text="Modelos de sites que mostram o que posso fazer para o seu segmento. Todos estão no ar para você navegar."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {demos.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      {/* Como eu trabalho */}
      <Section
        id="processo"
        eyebrow="Processo"
        title="Como eu"
        accent="trabalho"
        intro="Um caminho simples e transparente, do primeiro contato ao sistema funcionando."
        className="border-t border-line"
      >
        <ol className="reveal relative grid gap-10 md:grid-cols-4 md:gap-6">
          <li className="absolute left-0 right-0 top-[7px] hidden h-px list-none bg-line md:block" aria-hidden="true">
            <div className="progress-line h-px bg-linear-to-r from-accent to-accent-2" />
          </li>
          {workflow.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="relative block size-[15px] rounded-full border-2 border-bg bg-linear-to-br from-accent to-accent-2 ring-4 ring-accent/15" />
              <p className="mt-6 font-mono text-xs text-accent-2">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Sobre */}
      <Section id="sobre" eyebrow="Sobre" title="Quem está por trás" accent="do código" className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
          <div className="reveal space-y-5 text-lg leading-relaxed text-muted">
            {site.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="reveal grid gap-6 rounded-3xl border border-line bg-surface p-7 shadow-card sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group}>
                <dt className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-accent-2">{g.group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="rounded-lg border border-line bg-bg/50 px-2.5 py-1 text-sm text-ink/85">
                        {s}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Contato */}
      <Section
        id="contato"
        eyebrow="Contato"
        title="Vamos conversar sobre"
        accent="o seu projeto?"
        intro="Conte o que você precisa. Respondo com perguntas, uma proposta de solução e prazo."
        className="border-t border-line"
      >
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
          <ul className="reveal flex flex-col gap-3">
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className={`${buttonStyles.whatsapp} w-full justify-between`}>
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                  </span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            )}
            {site.contact.email && (
              <li>
                <a href={`mailto:${site.contact.email}`} className={`${buttonStyles.ghost} w-full justify-start`}>
                  <Mail className="size-4" aria-hidden="true" /> {site.contact.email}
                </a>
              </li>
            )}
            <li>
              <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" className={`${buttonStyles.ghost} w-full justify-start`}>
                <LinkedinIcon className="size-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={site.contact.github} target="_blank" rel="noopener noreferrer" className={`${buttonStyles.ghost} w-full justify-start`}>
                <GithubIcon className="size-4" /> GitHub
              </a>
            </li>
          </ul>
          <div className="reveal">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
