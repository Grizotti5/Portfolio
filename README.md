# Carolina Grizotti — Portfólio

![Prévia do portfólio](src/app/opengraph-image.png)

Portfólio profissional de **Carolina Grizotti**, desenvolvedora full-stack focada em sistemas web sob medida, automações financeiras e sites para empresas.

**Site no ar:** [grizotti.vercel.app](https://grizotti.vercel.app)

## O que tem no site

- **Serviços:** sistemas sob medida, automação financeira, sites e landing pages, manutenção de sistemas.
- **Experiência profissional:** sistemas corporativos em produção, com páginas de estudo de caso
  ([ERP: financeiro e infraestrutura](https://grizotti.vercel.app/projetos/erp-financeiro) e
  [Habilitação de Casamento Digital](https://grizotti.vercel.app/projetos/habilitacao-casamento)).
  Nomes de empresas, código e dados reais foram omitidos por confidencialidade; as telas são ilustrações.
- **Projetos demonstrativos:** landing pages publicadas para
  [advocacia](https://grizotti-advogados.vercel.app/),
  [academia](https://viva-fit-academia.vercel.app/) e
  [nutrição](https://ana-silva-nutri.vercel.app/).
- **Contato:** WhatsApp, e-mail e formulário.

## Destaques técnicos

- **Next.js 15 (App Router) + React 19 + TypeScript**, com todas as páginas geradas de forma estática
- **Tailwind CSS 4** com tema claro e escuro (segue o sistema, com botão para alternar e sem "piscada" ao carregar)
- **Conteúdo separado do código:** textos, contatos e projetos ficam em `src/data/`
- **SEO:** metadados por página, imagem de prévia (Open Graph), sitemap e robots
- **Acessibilidade:** navegação por teclado, link "pular para o conteúdo", textos alternativos e respeito à preferência de reduzir movimento
- **Desempenho:** imagens em WebP, fontes otimizadas pelo Next.js e JavaScript mínimo no navegador
- **Formulário de contato** via [Formspree](https://formspree.io), com validação e proteção contra spam
- **Hospedagem na Vercel** (plano gratuito) com Vercel Analytics

## Estrutura

```
src/
├── app/                  # páginas (App Router)
│   ├── page.tsx          # página inicial
│   ├── projetos/[slug]/  # páginas de estudo de caso
│   ├── layout.tsx        # layout, metadados e tema
│   ├── globals.css       # cores dos temas claro/escuro e estilos globais
│   ├── sitemap.ts, robots.ts, icon.svg, opengraph-image.png
├── components/           # cabeçalho, cartões, formulário, ilustrações etc.
└── data/
    ├── site.ts           # textos, serviços, tecnologias e contatos
    └── projects.ts       # projetos e conteúdo dos estudos de caso
public/                   # foto e prints dos projetos (WebP)
scripts/                  # geração dos prints e da imagem de prévia
```

## Rodando localmente

Requer Node.js 18.18 ou superior.

```bash
npm install
npm run dev       # http://localhost:3000
```

Para gerar a versão de produção:

```bash
npm run build
npm start
```

## Atualizando o conteúdo

| O que mudar | Onde |
| --- | --- |
| Título, biografia, serviços, tecnologias, contatos | `src/data/site.ts` |
| Projetos e estudos de caso | `src/data/projects.ts` |
| Cores dos temas | `src/app/globals.css` |
| Prints das landing pages | `node scripts/capturar-prints.mjs` |
| Imagem de prévia do link | `node scripts/gerar-og.mjs` |

Cada push na branch `main` publica o site automaticamente na Vercel.

## Contato

- LinkedIn: [carolina-grizotti](https://www.linkedin.com/in/carolina-grizotti)
- GitHub: [Grizotti5](https://github.com/Grizotti5)
- Site: [grizotti.vercel.app](https://grizotti.vercel.app)

---

© Carolina Grizotti. O código pode servir de referência; textos, imagens e foto não podem ser reutilizados sem autorização.
