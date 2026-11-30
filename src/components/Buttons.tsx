import type { ReactNode } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all";

export const buttonStyles = {
  primary: `${base} bg-linear-to-r from-accent to-accent-2 text-on-accent hover:brightness-110`,
  whatsapp: `${base} bg-whatsapp text-[#05230f] hover:brightness-110`,
  ghost: `${base} border border-line bg-surface/60 text-ink hover:border-muted/60 hover:bg-surface`,
};

export function ExternalLink({
  href,
  className,
  children,
  label,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}
    </a>
  );
}

/** Botão principal de contato: WhatsApp se configurado; senão, leva ao formulário. */
export function PrimaryContactButton({ className = "" }: { className?: string }) {
  const wa = whatsappUrl();
  if (wa) {
    return (
      <ExternalLink href={wa} className={`${buttonStyles.whatsapp} ${className}`}>
        <MessageCircle className="size-4" aria-hidden="true" /> Falar no WhatsApp
      </ExternalLink>
    );
  }
  return (
    <a href="/#contato" className={`${buttonStyles.primary} ${className}`}>
      <Mail className="size-4" aria-hidden="true" /> Pedir um orçamento
    </a>
  );
}

export function EmailLink({ className = "" }: { className?: string }) {
  if (!site.contact.email) return null;
  return (
    <a href={`mailto:${site.contact.email}`} className={`${buttonStyles.ghost} ${className}`}>
      <Mail className="size-4" aria-hidden="true" /> {site.contact.email}
    </a>
  );
}
