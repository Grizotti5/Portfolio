import { Check, Clock, FileText, Folder, Lock, Search, Usb } from "lucide-react";

/*
 * Ilustrações de interface para os sistemas corporativos, que não podem ter
 * prints reais (dados e código confidenciais). São genéricas de propósito:
 * barras no lugar de textos e nenhum dado real.
 */

function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <span className={`block h-2 rounded-full bg-white/15 ${className}`} style={{ width: w }} />;
}

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-bg/85 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-2 truncate text-[10px] font-medium text-muted">{title}</span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

const pill = {
  green: "bg-emerald-400/15 text-emerald-300",
  amber: "bg-amber-400/15 text-amber-300",
  red: "bg-rose-400/15 text-rose-300",
  cyan: "bg-accent-2/15 text-accent-2",
};

function Pill({ tone, children }: { tone: keyof typeof pill; children: React.ReactNode }) {
  return <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${pill[tone]}`}>{children}</span>;
}

function ErpMockup() {
  const rows: [string, keyof typeof pill, string][] = [
    ["62%", "green", "Pago"],
    ["48%", "cyan", "Enviado"],
    ["55%", "red", "Em atraso"],
  ];
  const bars = [40, 65, 50, 80, 58, 90, 72];
  return (
    <Window title="ERP · Painel">
      <div className="mb-3 flex gap-1 text-[9px] font-medium">
        {["Receber", "Pagar", "Chamados", "Backups"].map((t, i) => (
          <span key={t} className={`rounded-md px-2 py-1 ${i === 0 ? "bg-accent/20 text-accent" : "text-muted"}`}>
            {t}
          </span>
        ))}
      </div>
      <div className="mb-3 grid grid-cols-3 gap-2">
        {[
          ["Recebido", "bg-emerald-400/70", "78%"],
          ["A receber", "bg-accent-2/70", "52%"],
          ["Em atraso", "bg-rose-400/70", "18%"],
        ].map(([label, color, w]) => (
          <div key={label} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <span className="block text-[9px] text-muted">{label}</span>
            <span className="mt-1.5 block h-1.5 rounded-full bg-white/10">
              <span className={`block h-1.5 rounded-full ${color}`} style={{ width: w }} />
            </span>
          </div>
        ))}
      </div>
      <div className="mb-3 flex h-12 items-end gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 pb-1.5 pt-2">
        {bars.map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-sm bg-linear-to-t from-accent/60 to-accent-2/80"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <ul className="space-y-2">
        {rows.map(([w, tone, label], i) => (
          <li key={i} className="flex items-center justify-between gap-3">
            <span className="flex flex-1 items-center gap-2">
              <span className="size-4 shrink-0 rounded bg-white/10" />
              <Bar w={w} />
            </span>
            <Pill tone={tone}>{label}</Pill>
          </li>
        ))}
      </ul>
    </Window>
  );
}

function CasamentoMockup() {
  const steps = ["Cadastro", "Documentos", "Análise", "Agenda"];
  return (
    <Window title="Habilitação · Processo">
      <ol className="mb-3 flex items-center">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 flex-col items-center gap-1">
            <span className="flex w-full items-center">
              <span className={`h-px flex-1 ${i === 0 ? "bg-transparent" : i <= 2 ? "bg-accent/70" : "bg-white/15"}`} />
              <span
                className={`flex size-5 items-center justify-center rounded-full text-[9px] font-bold ${
                  i < 2 ? "bg-accent text-bg" : i === 2 ? "border border-accent text-accent" : "border border-white/20 text-muted"
                }`}
              >
                {i < 2 ? <Check className="size-3" strokeWidth={3} /> : i + 1}
              </span>
              <span className={`h-px flex-1 ${i === steps.length - 1 ? "bg-transparent" : i < 2 ? "bg-accent/70" : "bg-white/15"}`} />
            </span>
            <span className="text-[9px] text-muted">{s}</span>
          </li>
        ))}
      </ol>
      <ul className="space-y-2">
        {[
          ["58%", true],
          ["44%", true],
          ["66%", true],
          ["38%", false],
        ].map(([w, ok], i) => (
          <li key={i} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5">
            <FileText className="size-3.5 shrink-0 text-muted" aria-hidden="true" />
            <Bar w={w as string} className="flex-1" />
            {ok ? <Pill tone="green">Validado</Pill> : <Pill tone="amber">Em análise</Pill>}
          </li>
        ))}
      </ul>
    </Window>
  );
}

function PortalMockup() {
  return (
    <Window title="Central de documentação">
      <div className="grid grid-cols-[1fr_2.2fr] gap-3">
        <ul className="space-y-2 border-r border-white/10 pr-3">
          {["70%", "85%", "60%", "75%"].map((w, i) => (
            <li key={i} className={`flex items-center gap-1.5 rounded px-1 py-0.5 ${i === 0 ? "bg-accent/15" : ""}`}>
              <Folder className={`size-3 shrink-0 ${i === 0 ? "text-accent" : "text-muted"}`} aria-hidden="true" />
              <Bar w={w} />
            </li>
          ))}
        </ul>
        <div>
          <div className="mb-2 flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1">
            <Search className="size-3 text-muted" aria-hidden="true" />
            <Bar w="40%" className="bg-white/10" />
          </div>
          <ul className="space-y-2">
            {["80%", "64%", "72%"].map((w, i) => (
              <li key={i} className="flex items-center gap-2">
                <FileText className="size-3.5 shrink-0 text-accent-2" aria-hidden="true" />
                <Bar w={w} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Window>
  );
}

function DocumentoMockup() {
  const items: [string, "done" | "now" | "next"][] = [
    ["Pedido recebido", "done"],
    ["Em emissão no cartório", "now"],
    ["Disponível para download", "next"],
  ];
  return (
    <Window title="Meus pedidos · Certidão">
      <ol className="relative space-y-3 pl-5">
        <span className="absolute bottom-2 left-[7px] top-2 w-px bg-white/15" aria-hidden="true" />
        {items.map(([label, state]) => (
          <li key={label} className="relative flex items-center justify-between gap-2">
            <span
              className={`absolute -left-5 flex size-3.5 items-center justify-center rounded-full ${
                state === "done" ? "bg-emerald-400 text-bg" : state === "now" ? "bg-amber-400 text-bg" : "border border-white/25 bg-bg"
              }`}
            >
              {state === "done" && <Check className="size-2.5" strokeWidth={3} />}
              {state === "now" && <Clock className="size-2.5" strokeWidth={3} />}
            </span>
            <span className={`text-[10px] ${state === "next" ? "text-muted" : "text-ink"}`}>{label}</span>
          </li>
        ))}
      </ol>
    </Window>
  );
}

function AssinadorMockup() {
  const files: [string, string, string][] = [
    ["contrato-prestacao.pdf", "PDF + carimbo", "green"],
    ["proposta-comercial.pdf", "PDF + carimbo", "green"],
    ["nota-fiscal.xml", ".p7s", "cyan"],
  ];
  return (
    <Window title="Assinador digital">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[9px] font-medium text-emerald-300">
          <span className="size-1.5 rounded-full bg-emerald-400" /> Assinador conectado
        </span>
        <span className="flex items-center gap-1 text-[9px] text-muted">
          <Lock className="size-2.5" aria-hidden="true" /> arquivos só no seu PC
        </span>
      </div>
      <div className="mb-3 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-2">
        <span className="flex size-6 items-center justify-center rounded-md bg-accent/20 text-accent">
          <Usb className="size-3.5" aria-hidden="true" />
        </span>
        <span className="flex-1">
          <span className="block text-[10px] font-medium text-ink">Certificado A3 · token</span>
          <Bar w="55%" className="mt-1 h-1.5" />
        </span>
        <Pill tone="cyan">A1 · A3</Pill>
      </div>
      <ul className="mb-3 space-y-1.5">
        {files.map(([name, kind, tone]) => (
          <li key={name} className="flex items-center gap-2 rounded-md bg-white/[0.03] px-2 py-1.5">
            <FileText className="size-3.5 shrink-0 text-accent-2" aria-hidden="true" />
            <span className="flex-1 truncate text-[10px] text-ink">{name}</span>
            <Pill tone={tone as keyof typeof pill}>{kind}</Pill>
            <Check className="size-3 text-emerald-300" strokeWidth={3} aria-hidden="true" />
          </li>
        ))}
      </ul>
      <span className="block rounded-lg bg-linear-to-r from-accent to-accent-2 py-1.5 text-center text-[10px] font-semibold text-bg">
        Assinar 3 documentos
      </span>
    </Window>
  );
}

export const mockups: Partial<Record<string, () => React.JSX.Element>> = {
  "assinador-digital": AssinadorMockup,
  "erp-financeiro": ErpMockup,
  "habilitacao-casamento": CasamentoMockup,
  "portal-documentacao": PortalMockup,
  "documento-aqui": DocumentoMockup,
};
