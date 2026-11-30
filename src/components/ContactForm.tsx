"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { site } from "@/data/site";
import { buttonStyles } from "./Buttons";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-ink placeholder:text-muted/60 transition-colors focus:border-accent-2 focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    setStatus("sending");
    try {
      const res = await fetch(site.contact.formspree, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-2xl border border-line bg-surface p-8">
        <CheckCircle2 className="size-8 text-whatsapp" aria-hidden="true" />
        <p className="font-display text-xl font-semibold">Mensagem enviada!</p>
        <p className="text-muted">Obrigada pelo contato. Retorno pelo e-mail informado o quanto antes.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-2 text-sm font-semibold text-accent-2 hover:underline">
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Nome
          <input name="nome" type="text" required autoComplete="name" className={field} placeholder="Seu nome" />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          E-mail
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="voce@empresa.com" />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm font-medium">
        Mensagem
        <textarea
          name="mensagem"
          required
          minLength={10}
          rows={5}
          className={`${field} resize-y`}
          placeholder="Conte um pouco sobre o projeto: o que precisa, prazo e se já existe algum sistema."
        />
      </label>
      {/* Campo isca contra spam: o Formspree descarta envios que o preenchem */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <button type="submit" disabled={status === "sending"} className={`${buttonStyles.primary} mt-2 disabled:opacity-70`}>
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Enviando…
          </>
        ) : (
          "Enviar mensagem"
        )}
      </button>

      <p role="alert" className="min-h-5 text-sm text-red-600 dark:text-red-400">
        {status === "error" && "Não foi possível enviar agora. Tente de novo ou use um dos contatos ao lado."}
      </p>
    </form>
  );
}
