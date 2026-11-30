import Link from "next/link";
import { buttonStyles } from "@/components/Buttons";

export default function NotFound() {
  return (
    <section className="page-glow flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="font-display text-6xl font-bold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">Página não encontrada</h1>
      <p className="mt-2 text-muted">O endereço pode ter mudado.</p>
      <Link href="/" className={`${buttonStyles.ghost} mt-8`}>
        Voltar ao início
      </Link>
    </section>
  );
}
