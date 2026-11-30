/**
 * Projetos do portfólio. A ordem aqui é a ordem em que aparecem no site.
 *
 * - category "profissional": sistemas feitos no emprego (sem nome da empresa,
 *   sem código e sem dados reais).
 * - category "freelance": trabalhos reais para clientes. A seção só aparece
 *   no site quando houver pelo menos um projeto desta categoria.
 * - category "demo": projetos demonstrativos (recebem o selo "Demonstração").
 *
 * Projetos com `caseStudy: true` ganham página própria em /projetos/<slug>.
 */
export type Project = {
  slug: string;
  category: "profissional" | "freelance" | "demo";
  title: string;
  /** Uma linha curta mostrada acima do título. */
  kicker: string;
  /** Resumo do cartão (até ~60 palavras). */
  summary: string;
  /** Ícone mostrado quando não há imagem. */
  icon: "banknote" | "rings" | "book" | "stamp" | "gem" | "scale" | "dumbbell" | "apple";
  image?: string;
  liveUrl?: string;
  techs: string[];
  caseStudy?: boolean;
  /** Conteúdo da página de caso. */
  context?: string;
  problem?: string;
  solution?: { title: string; text: string }[];
  role?: string;
  result?: string;
};

export const projects: Project[] = [
  {
    slug: "erp-financeiro",
    category: "profissional",
    title: "Módulo financeiro de ERP corporativo",
    kicker: "Automação financeira",
    summary:
      "Módulo financeiro de uma plataforma de gestão empresarial: cobranças de mensalidades e serviços, geração de boletos, remessa bancária, envio automático de cobranças por e-mail e conciliação por arquivos de retorno.",
    icon: "banknote",
    techs: ["Laravel", "Vue.js", "PHP", "MySQL", "Tailwind CSS"],
    caseStudy: true,
    context:
      "Empresa de tecnologia que atende clientes com mensalidades, chamados técnicos e ordens de serviço. A plataforma de gestão integra os setores da empresa em um único sistema, e o financeiro foi um dos primeiros módulos.",
    problem:
      "A cobrança era feita de forma manual: gerar boletos um a um, enviar para cada cliente, conferir no extrato quem pagou e dar baixa. O processo tomava tempo da equipe e abria espaço para erros e cobranças esquecidas.",
    solution: [
      {
        title: "Gestão de cobranças",
        text: "Cadastro e controle de mensalidades, custos de chamados técnicos, ordens de serviço e demais cobranças de cada cliente.",
      },
      {
        title: "Boletos e remessa bancária",
        text: "Geração de boletos e dos arquivos de remessa no padrão do banco, com envio automático da cobrança para o e-mail do cliente.",
      },
      {
        title: "Conciliação por arquivo de retorno",
        text: "Leitura dos arquivos de retorno do banco, identificação automática dos pagamentos e baixa das cobranças. Baixa manual e reenvio de boletos para os casos especiais.",
      },
      {
        title: "Arquitetura para crescer",
        text: "Base em Laravel e Vue.js preparada para receber novos módulos e setores da empresa dentro da mesma plataforma.",
      },
    ],
    role: "Desenvolvimento full-stack do módulo financeiro: modelagem das regras de negócio, integrações bancárias, automações e telas administrativas.",
    result:
      "O ciclo de cobrança, da emissão do boleto à baixa do pagamento, passou a rodar dentro do sistema, com menos trabalho manual e menos risco de erro na conferência.",
  },
  {
    slug: "habilitacao-casamento",
    category: "profissional",
    title: "Habilitação de Casamento Digital",
    kicker: "Plataforma para cartórios",
    summary:
      "Plataforma que digitaliza a habilitação para casamento civil, conectando noivos, cartórios e a administração em um só ambiente: envio de documentos, análise pela serventia, agendas e acompanhamento do processo.",
    icon: "rings",
    techs: ["PHP", "JavaScript", "MySQL", "Bootstrap", "Tailwind CSS"],
    caseStudy: true,
    context:
      "Plataforma usada por cartórios de registro civil para receber e processar pedidos de habilitação para casamento, atendendo várias serventias ao mesmo tempo.",
    problem:
      "A habilitação exige muitos documentos e dados de noivos e testemunhas. Feito no balcão e no papel, o processo era lento, gerava erros de cadastro e idas e vindas ao cartório.",
    solution: [
      {
        title: "Portal dos pretendentes",
        text: "Cadastro dos noivos, testemunhas e padrinhos, envio de documentos digitais e acompanhamento do andamento do processo.",
      },
      {
        title: "Painel da serventia",
        text: "Ambiente do cartório para análise documental, validação das informações, gestão de agendas e controle das habilitações.",
      },
      {
        title: "Painel administrativo",
        text: "Gestão de vários cartórios, configurações da plataforma, monitoramento da operação e administração dos clientes.",
      },
    ],
    role: "Desenvolvimento full-stack das funcionalidades da plataforma, do portal dos pretendentes aos painéis administrativos.",
    result:
      "Etapas que eram manuais passaram a ser digitais: menos erros de cadastro, conferência de documentos mais rápida e uma experiência moderna para os noivos e para as equipes dos cartórios.",
  },
  {
    slug: "portal-documentacao",
    category: "profissional",
    title: "Portal de Documentação e Comunicados",
    kicker: "Portal corporativo",
    summary:
      "Plataforma que centraliza manuais, tutoriais e comunicados para clientes e usuários dos sistemas, com painel administrativo para publicar e organizar o conteúdo. Ajuda a reduzir chamados de suporte por dúvidas operacionais.",
    icon: "book",
    techs: ["PHP", "JavaScript", "MySQL", "Bootstrap"],
  },
  {
    slug: "documento-aqui",
    category: "profissional",
    title: "Documento Aqui",
    kicker: "Manutenção e melhorias",
    summary:
      "Plataforma para pedido, acompanhamento e entrega de certidões e documentos oficiais. Atuei na manutenção evolutiva: novas funcionalidades, correções, melhorias de interface e ajustes às regras de negócio.",
    icon: "stamp",
    techs: ["Next.js", "JavaScript", "Docker", "MySQL"],
  },
  {
    slug: "grizotti-advogados",
    category: "demo",
    title: "Escritório de advocacia",
    kicker: "Landing page",
    summary:
      "Landing page institucional para escritório de advocacia, com foco em credibilidade, atendimento direto pelo WhatsApp e agendamento de consultas.",
    icon: "scale",
    image: "/projetos/grizotti-advogados.webp",
    liveUrl: "https://grizotti-advogados.vercel.app/",
    techs: ["Next.js", "Tailwind CSS"],
  },
  {
    slug: "vivafit",
    category: "demo",
    title: "Academia VivaFit",
    kicker: "Landing page",
    summary:
      "Landing page para academia com planos comparativos, galeria do espaço e formulário de matrícula ligado ao plano escolhido.",
    icon: "dumbbell",
    image: "/projetos/vivafit.webp",
    liveUrl: "https://viva-fit-academia.vercel.app/",
    techs: ["Next.js", "Tailwind CSS"],
  },
  {
    slug: "ana-silva-nutri",
    category: "demo",
    title: "Nutricionista",
    kicker: "Landing page",
    summary:
      "Landing page para nutricionista com serviços, planos de acompanhamento e agendamento de consulta pelo serviço escolhido.",
    icon: "apple",
    image: "/projetos/ana-silva-nutri.webp",
    liveUrl: "https://ana-silva-nutri.vercel.app/",
    techs: ["Next.js", "Tailwind CSS"],
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);
