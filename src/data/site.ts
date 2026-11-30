/**
 * Dados gerais do site. Para atualizar contatos ou textos, edite só este arquivo.
 *
 * Campos vazios ("") são escondidos automaticamente no site, então nada
 * aparece quebrado enquanto a informação não for preenchida.
 */
export const site = {
  name: "Carolina Grizotti",
  url: "https://grizotti.vercel.app",
  title: "Carolina Grizotti | Desenvolvedora Full-Stack",
  description:
    "Sistemas web sob medida, automações financeiras e sites profissionais para empresas. Laravel, Vue.js, Next.js e Tailwind CSS.",

  role: "Desenvolvedora Full-Stack",
  /** O título do topo é headline + headlineHighlight (este em destaque colorido). */
  headline: "Sistemas web",
  headlineHighlight: "e automações para empresas",
  subheadline:
    "Crio sistemas sob medida, painéis administrativos e integrações, como boletos e conciliação bancária, que tiram trabalho manual da sua operação. Também faço sites profissionais rápidos e responsivos.",

  bio: [
    "Sou desenvolvedora full-stack e trabalho com sistemas que rodam no dia a dia de empresas: módulos financeiros com geração de boletos, remessa e retorno bancário, plataformas de gestão e portais para clientes.",
    "Gosto de entender o processo antes de escrever código. Meu foco é entregar sistemas que reduzem trabalho manual, são fáceis de usar e podem crescer junto com o negócio.",
  ],

  contact: {
    /** Somente números, com DDI e DDD. Ex.: "5511999999999" */
    whatsapp: "5514996906687",
    /** Como o número aparece escrito no site. */
    whatsappDisplay: "(14) 99690-6687",
    whatsappMessage:
      "Olá, Carolina! Vi seu portfólio e gostaria de conversar sobre um projeto.",
    email: "carolinagrizotti5@gmail.com",
    /** Endpoint do Formspree (plano gratuito) que já era usado no site anterior. */
    formspree: "https://formspree.io/f/mzzkeqzg",
    linkedin: "https://www.linkedin.com/in/carolina-grizotti",
    github: "https://github.com/Grizotti5",
  },
} as const;

export function whatsappUrl() {
  const { whatsapp, whatsappMessage } = site.contact;
  if (!whatsapp) return "";
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
}

export const services = [
  {
    icon: "layout",
    title: "Sistemas web sob medida",
    text: "Plataformas de gestão, painéis administrativos e portais para clientes, feitos para o seu processo. Laravel e Vue.js.",
  },
  {
    icon: "banknote",
    title: "Automação financeira",
    text: "Boletos, remessa e retorno bancário, envio automático de cobranças e conciliação de pagamentos.",
  },
  {
    icon: "globe",
    title: "Sites e landing pages",
    text: "Sites institucionais rápidos, responsivos e prontos para aparecer no Google. Next.js ou WordPress.",
  },
  {
    icon: "wrench",
    title: "Manutenção e melhorias",
    text: "Correções, novas funcionalidades e ajustes de regras de negócio em sistemas que já estão no ar.",
  },
] as const;

export const skills = [
  { group: "Back-end", items: ["PHP", "Laravel"] },
  { group: "Front-end", items: ["JavaScript", "Vue.js", "Next.js", "Tailwind CSS", "Bootstrap"] },
  { group: "Banco de dados", items: ["MySQL"] },
  { group: "Ferramentas", items: ["Git", "Docker", "WordPress", "Vercel"] },
] as const;
