import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
        </p>
        <div className="flex items-center gap-4">
          {site.contact.email && (
            <a href={`mailto:${site.contact.email}`} className="hover:text-ink">
              {site.contact.email}
            </a>
          )}
          <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-ink">
            <LinkedinIcon className="size-5" />
          </a>
          <a href={site.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-ink">
            <GithubIcon className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
