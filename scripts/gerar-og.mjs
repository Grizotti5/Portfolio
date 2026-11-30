// Gera src/app/opengraph-image.png (prévia do link no WhatsApp, 99freelas, LinkedIn).
// Uso: node scripts/gerar-og.mjs
import sharp from "sharp";

const W = 1200;
const H = 630;

const photo = await sharp("public/carolina-grizotti.webp")
  .resize(360, 360)
  .composite([
    {
      input: Buffer.from(`<svg width="360" height="360"><circle cx="180" cy="180" r="180" fill="#fff"/></svg>`),
      blend: "dest-in",
    },
  ])
  .png()
  .toBuffer();

const svg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="10%" cy="0%" r="70%">
      <stop offset="0" stop-color="#9b6bff" stop-opacity=".35"/>
      <stop offset="1" stop-color="#9b6bff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="100%" cy="100%" r="60%">
      <stop offset="0" stop-color="#22d3ee" stop-opacity=".22"/>
      <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="t" x1="0" x2="1">
      <stop offset="0" stop-color="#9b6bff"/>
      <stop offset="1" stop-color="#22d3ee"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="#070a13"/>
  <rect width="100%" height="100%" fill="url(#g1)"/>
  <rect width="100%" height="100%" fill="url(#g2)"/>
  <circle cx="930" cy="315" r="188" fill="url(#t)"/>
  <g font-family="Segoe UI, Arial, Helvetica, sans-serif">
    <text x="80" y="200" font-size="30" fill="#22d3ee" font-weight="600" letter-spacing="4">CAROLINA GRIZOTTI</text>
    <text x="80" y="285" font-size="64" fill="#eef1f8" font-weight="700">Sistemas web</text>
    <text x="80" y="365" font-size="64" fill="url(#t)" font-weight="700">e automações</text>
    <text x="80" y="445" font-size="64" fill="url(#t)" font-weight="700">para empresas</text>
    <text x="80" y="525" font-size="28" fill="#a3acc4">Desenvolvedora Full-Stack · Laravel · Vue.js · Next.js</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: photo, left: 930 - 180, top: 315 - 180 }])
  .png({ compressionLevel: 9 })
  .toFile("src/app/opengraph-image.png");

console.log("OK: src/app/opengraph-image.png");
