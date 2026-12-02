/**
 * Projetos do portfólio. A ordem aqui é a ordem em que aparecem no site.
 *
 * - category "profissional": sistemas feitos no emprego (sem nome da empresa,
 *   sem código e sem dados reais).
 * - category "freelance": trabalhos reais para clientes e parceiros. A seção
 *   só aparece no site quando houver pelo menos um projeto desta categoria.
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
  icon: "banknote" | "rings" | "book" | "stamp" | "gem" | "scale" | "dumbbell" | "apple" | "signature";
  image?: string;
  liveUrl?: string;
  /** Cliente ou parceiro que pode ser citado, com link para o site dele. */
  partner?: { name: string; url: string };
  techs: string[];
  caseStudy?: boolean;
  /** Conteúdo da página de caso. */
  context?: string;
  problem?: string;
  /** `group` opcional separa os itens em blocos (ex.: "Financeiro", "Infraestrutura"). */
  solution?: { group?: string; title: string; text: string }[];
  role?: string;
  result?: string;
  /**
   * Números de resultado, mostrados em destaque no cartão e na página de caso.
   * Ex.: { value: "+1.200", label: "boletos gerados por mês" }. Vazio = não aparece.
   */
  metrics?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "erp-financeiro",
    category: "profissional",
    title: "ERP corporativo: financeiro e infraestrutura",
    kicker: "Gestão empresarial",
    summary:
      "Plataforma de gestão que integra os setores da empresa. No financeiro: contas a receber com boletos, remessa e conciliação bancária, e contas a pagar com filtros e gráficos. Na infraestrutura: chamados, ordens de serviço, viagens técnicas e acompanhamento dos backups dos clientes.",
    icon: "banknote",
    techs: ["Laravel", "Vue.js", "PHP", "MySQL", "Tailwind CSS"],
    caseStudy: true,
    context:
      "Empresa de tecnologia que atende clientes com mensalidades, suporte técnico e ordens de serviço. A plataforma de gestão reúne os setores da empresa em um único sistema, começando pelo financeiro e pela infraestrutura.",
    problem:
      "Cobranças, pagamentos e atendimentos técnicos eram controlados de forma manual e em ferramentas separadas: boletos gerados um a um, pagamentos conferidos no extrato, contas a pagar sem visão consolidada e chamados, visitas técnicas e backups acompanhados de forma dispersa.",
    solution: [
      {
        group: "Financeiro",
        title: "Contas a receber",
        text: "Cobranças de mensalidades, chamados e ordens de serviço, com geração de boletos, arquivos de remessa no padrão do banco e envio automático para o e-mail do cliente.",
      },
      {
        group: "Financeiro",
        title: "Conciliação bancária",
        text: "Leitura dos arquivos de retorno, identificação automática dos pagamentos e baixa das cobranças. Baixa manual e reenvio de boletos para os casos especiais.",
      },
      {
        group: "Financeiro",
        title: "Contas a pagar",
        text: "Cadastro das contas da empresa, filtros por situação de pagamento e por data, e gráficos para acompanhar os compromissos de forma rápida.",
      },
      {
        group: "Infraestrutura",
        title: "Chamados e ordens de serviço",
        text: "Abertura, acompanhamento e encerramento dos chamados e das ordens de serviço de cada cliente.",
      },
      {
        group: "Infraestrutura",
        title: "Viagens técnicas",
        text: "Controle das viagens da equipe técnica para atendimento presencial aos clientes.",
      },
      {
        group: "Infraestrutura",
        title: "Backups dos clientes",
        text: "Painel para acompanhar a situação dos backups de cada cliente e agir rápido quando algo falha.",
      },
    ],
    role: "Desenvolvimento full-stack dos módulos financeiro e de infraestrutura: regras de negócio, integrações bancárias, automações, painéis e telas administrativas, sobre uma base em Laravel e Vue.js pronta para receber novos setores.",
    result:
      "Cobrança, pagamentos e atendimento técnico passaram a ser controlados no mesmo sistema, com menos trabalho manual, menos risco de erro e uma visão rápida da situação financeira e dos clientes.",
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
    slug: "assinador-digital",
    category: "freelance",
    title: "Assinador Digital A1 e A3",
    kicker: "Assinatura digital",
    summary:
      "Sistema de assinatura digital com certificados A1 e A3. O usuário instala o assinador no computador e, pela página web, assina vários documentos de uma vez: PDFs com carimbo ou qualquer arquivo com o .p7s. Os documentos nunca saem do computador. Inclui painel administrativo com clientes ativos, assinaturas realizadas e valor a cobrar.",
    icon: "signature",
    partner: { name: "Cloud2M", url: "https://cloud2m.com.br/" },
    techs: ["Node.js", "Express", "React", "MySQL", "JavaScript", "PKCS#11"],
    caseStudy: true,
    context:
      "Projeto desenvolvido para a Cloud2M, parceira que oferece assinatura digital aos seus clientes com marca própria. O produto precisava funcionar com certificados A1 (arquivo) e A3 (token ou cartão) e dar à Cloud2M controle sobre o uso de cada cliente.",
    problem:
      "Assinar com certificado digital costuma depender de programas pesados, um documento por vez, e muitas soluções online exigem enviar o arquivo para um servidor. A Cloud2M precisava de algo simples para o cliente final, seguro para os documentos e com dados de uso para a cobrança.",
    solution: [
      {
        group: "Assinador no computador",
        title: "Instalador para Windows",
        text: "O assinador roda como serviço do Windows e é atualizado por cima, sem perder os certificados. O instalador é gerado automaticamente a cada nova versão.",
      },
      {
        group: "Assinador no computador",
        title: "Certificados A1 e A3",
        text: "Leitura de tokens e cartões A3 pelo padrão PKCS#11 e importação de certificados A1 (.pfx), guardados só no computador. A senha é pedida a cada assinatura.",
      },
      {
        group: "Assinador no computador",
        title: "PDF assinado e arquivo .p7s",
        text: "PDFs assinados no padrão PAdES, com carimbo opcional na página. XML, Word, imagens e outros arquivos recebem a assinatura no arquivo .p7s.",
      },
      {
        group: "Página de assinatura",
        title: "Detecção do assinador",
        text: "A página identifica se o assinador está instalado e funcionando. Se não estiver, oferece o download do instalador e continua sozinha assim que ele responde.",
      },
      {
        group: "Página de assinatura",
        title: "Vários documentos de uma vez",
        text: "O usuário escolhe o certificado, arrasta os documentos e assina todos juntos, escolhendo o tipo de carimbo e a pasta onde salvar.",
      },
      {
        group: "Página de assinatura",
        title: "Documentos sempre no computador",
        text: "A página conversa direto com o assinador instalado na máquina. O conteúdo dos documentos nunca é enviado para a internet.",
      },
      {
        group: "Painel administrativo",
        title: "Clientes e licenças",
        text: "Cadastro de clientes, chaves de instalação e vínculo de cada assinador ao cadastro do cliente.",
      },
      {
        group: "Painel administrativo",
        title: "Assinaturas realizadas",
        text: "Clientes ativos e quantidade de assinaturas por cliente e por máquina, com gráficos de uso.",
      },
      {
        group: "Painel administrativo",
        title: "Valor a cobrar",
        text: "Cálculo automático do valor a cobrar de cada cliente a partir das assinaturas registradas.",
      },
    ],
    role: "Desenvolvimento completo do produto: assinador local, página de assinatura, API central, painel administrativo, instalador para Windows e publicação.",
    result:
      "A Cloud2M passou a oferecer assinatura digital A1 e A3 com marca própria. O cliente assina vários documentos em poucos cliques sem enviar arquivos para a internet, e a Cloud2M acompanha o uso e a cobrança de cada cliente pelo painel.",
  },
  {
    slug: "grizotti-advogados",
    category: "demo",
    title: "Grizotti Advogados",
    kicker: "Advocacia",
    summary:
      "Site para escritório de advocacia com triagem interativa que indica a área e o sócio responsável, áreas de atuação em mosaico e formulário que segue direto para o WhatsApp. Textos alinhados às regras de publicidade da OAB.",
    icon: "scale",
    image: "/projetos/grizotti-advogados.webp",
    liveUrl: "https://grizotti-advogados.vercel.app/",
    techs: ["HTML", "Tailwind CSS", "JavaScript"],
  },
  {
    slug: "vivafit",
    category: "demo",
    title: "Academia VivaFit",
    kicker: "Academia",
    summary:
      "Site para academia com visual esportivo, grade de aulas por dia da semana, planos com alternância mensal/anual, depoimentos em carrossel e inscrição que chega pronta no WhatsApp.",
    icon: "dumbbell",
    image: "/projetos/vivafit.webp",
    liveUrl: "https://viva-fit-academia.vercel.app/",
    techs: ["HTML", "Tailwind CSS", "JavaScript"],
  },
  {
    slug: "ana-silva-nutri",
    category: "demo",
    title: "Ana Silva Nutricionista",
    kicker: "Nutrição",
    summary:
      "Site para nutricionista com destaques no estilo stories, conversa animada de WhatsApp, planos de acompanhamento e agendamento que já envia a mensagem com o serviço escolhido.",
    icon: "apple",
    image: "/projetos/ana-silva-nutri.webp",
    liveUrl: "https://ana-silva-nutri.vercel.app/",
    techs: ["HTML", "Tailwind CSS", "JavaScript"],
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);
