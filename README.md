# Portfólio — Carolina Grizotti

Next.js 15 + Tailwind CSS 4, 100% estático, hospedado na Vercel (plano Hobby, gratuito).

## Editar conteúdo

Todo o texto fica em dois arquivos:

- `src/data/site.ts`: título, subtítulo, biografia, serviços, tecnologias e **contatos**.
  WhatsApp e e-mail vazios (`""`) ficam escondidos no site; ao preencher, aparecem
  automaticamente (botão "Falar no WhatsApp" no topo, contato e rodapé).
- `src/data/projects.ts`: projetos, na ordem em que aparecem. Projetos com
  `caseStudy: true` ganham página em `/projetos/<slug>`.

Imagens ficam em `public/` (WebP). Para atualizar os prints das landing pages:
`node scripts/capturar-prints.mjs`. Para refazer a imagem de prévia do link:
`node scripts/gerar-og.mjs`.
