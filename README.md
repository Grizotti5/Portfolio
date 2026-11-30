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

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # confere se compila antes de publicar
```

## Publicar na Vercel (sem custo)

1. Suba esta pasta para o repositório do GitHub ligado ao projeto `grizotti` na Vercel
   (substituindo o `index.html` antigo, que está guardado em `legacy/` e fica fora do Git).
2. A Vercel detecta Next.js sozinha; não precisa configurar nada.
3. Em **Analytics** no painel do projeto, clique em *Enable* (Web Analytics é gratuito no Hobby).

Custos: tudo é gerado estático, as imagens são servidas sem a otimização da Vercel
(`images.unoptimized`) e o formulário usa o plano gratuito do Formspree (50 envios/mês).
