// Gera os prints dos projetos com link ao vivo e a foto de perfil em WebP.
// Uso: node scripts/capturar-prints.mjs  (só precisa rodar quando um site mudar)
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const sites = {
  "grizotti-advogados": "https://grizotti-advogados.vercel.app/",
  vivafit: "https://viva-fit-academia.vercel.app/",
  "ana-silva-nutri": "https://ana-silva-nutri.vercel.app/",
};

await mkdir("public/projetos", { recursive: true });

for (const [slug, url] of Object.entries(sites)) {
  const api = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&waitFor=1500&viewport.width=1440&viewport.height=900`;
  const info = await fetch(api).then((r) => r.json());
  const shotUrl = info?.data?.screenshot?.url;
  if (!shotUrl) {
    console.error(`Falhou: ${slug}`, info?.message ?? info);
    continue;
  }
  const png = Buffer.from(await fetch(shotUrl).then((r) => r.arrayBuffer()));
  const out = `public/projetos/${slug}.webp`;
  await sharp(png).resize(1200).webp({ quality: 78 }).toFile(out);
  console.log(`OK: ${out}`);
}

// Opcional: para trocar a foto de perfil, passe o caminho da nova imagem.
// Ex.: node scripts/capturar-prints.mjs minha-foto.png
const photo = process.argv[2];
if (photo) {
  await sharp(photo).resize(640, 640, { fit: "cover" }).webp({ quality: 82 }).toFile("public/carolina-grizotti.webp");
  console.log("OK: public/carolina-grizotti.webp");
}
