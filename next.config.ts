import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // As imagens já são WebP otimizadas no repositório; servi-las direto
    // evita consumir a cota de otimização de imagens do plano gratuito da Vercel.
    unoptimized: true,
  },
};

export default nextConfig;
