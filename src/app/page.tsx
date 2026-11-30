import Image from "next/image";
import { ArrowDown, Mail, MessageCircle } from "lucide-react";
import { services, site, skills, whatsappUrl } from "@/data/site";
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

function SubHeading({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-6 mt-16 first:mt-0">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{text}</p>
    </div>
  );
}

export default function Home() {
  const wa = whatsappUrl();

  return (
    <>
      {/* Topo */}
      <section id="inicio" className="page-glow relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 lg:gap-12 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs font-medium text-muted">
              <span className="size-2 rounded-full bg-whatsapp" aria-hidden="true" />
              Disponível para novos projetos
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {site.headline} <span className="text-gradient">{site.headlineHighlight}</span>
            </h1>
            <p className="mt-3 font-medium text-ink/80">
              {site.name} · {site.role}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{site.subheadline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryContactButton />
              <a href="#projetos" className={buttonStyles.ghost}>
                Ver projetos <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted" aria-label="Principais tecnologias">
              {["Laravel", "Vue.js", "Next.js", "PHP", "MySQL", "Tailwind CSS"].map((t, i) => (
                <li key={t} className="flex items-center gap-5">
                  {i > 0 && <span className="size-1 rounded-full bg-line" aria-hidden="true" />}
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-first w-28 sm:w-40 lg:order-none lg:mx-auto lg:w-full lg:max-w-sm">
            <div className="rounded-full bg-linear-to-br from-accent to-accent-2 p-1 shadow-[0_0_60px_-10px_rgb(155_107_255/0.5)]">
              <Image
                src="/carolina-grizotti.webp"
                alt="Foto de Carolina Grizotti"
                width={640}
                height={640}
                priority
                className="aspect-square w-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <Section
        id="servicos"
        eyebrow="Serviços"
        title="Como posso ajudar sua empresa"
        intro="Do sistema interno que organiza a operação ao site que apresenta seu negócio."
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.title} className="card-glow reveal rounded-2xl border border-line bg-surface p-6 shadow-card">
              <div className="mb-5 inline-flex rounded-xl bg-linear-to-br from-accent/25 to-accent-2/15 p-3 text-accent-2 ring-1 ring-line">
                <Icon name={s.icon} className="size-6" />
              </div>
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Projetos */}
      <Section
        id="projetos"
        eyebrow="Projetos"
        title="Trabalhos e experiência"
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
            <SubHeading title="Projetos freelance" text="Trabalhos entregues para clientes." />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {freelance.map((p) => (
                <ProjectCard key={p.slug} project={p} />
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

      {/* Sobre */}
      <Section id="sobre" eyebrow="Sobre" title="Quem está por trás do código" className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            {site.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="grid gap-6 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group}>
                <dt className="mb-3 text-sm font-semibold text-ink">{g.group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-muted">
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
        title="Vamos conversar sobre o seu projeto?"
        intro="Conte o que você precisa. Respondo com perguntas, uma proposta de solução e prazo."
        className="border-t border-line"
      >
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
          <ul className="flex flex-col gap-3">
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className={`${buttonStyles.whatsapp} w-full justify-start`}>
                  <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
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
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
