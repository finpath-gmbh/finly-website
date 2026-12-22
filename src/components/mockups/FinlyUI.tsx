import type { ReactNode } from "react";
import {
  Armchair, BarChart3, Bell, Briefcase, Car, Check, CheckCircle2, ClipboardList, FileText, FolderOpen,
  House, LayoutDashboard, ListChecks, MessageSquare, Phone, PiggyBank, Plane, Plus, QrCode, Receipt, Search,
  ShieldCheck, SquarePen, TrendingUp, UserRound, Users, UsersRound,
} from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * Product views in the look of the real Finly app (navy, lilac, gold, Poppins),
 * rebuilt in HTML with made-up sample data. No real customer data is shown.
 * Each view is hidden from screen readers; the text next to it explains the same in words.
 */

const appNav = [
  { icon: LayoutDashboard, label: "Dashboard", key: "dashboard" },
  { icon: ListChecks, label: "Aufgaben", key: "aufgaben" },
  { icon: SquarePen, label: "Pages", key: "pages" },
  { icon: ClipboardList, label: "Analysen", key: "analysen" },
  { icon: Users, label: "Kunden", key: "kunden" },
  { icon: UserRound, label: "Leads", key: "leads" },
  { icon: MessageSquare, label: "Beratungen", key: "beratungen" },
  { icon: Briefcase, label: "Verwaltung", key: "verwaltung" },
  { icon: BarChart3, label: "Reporting", key: "reporting" },
  { icon: Receipt, label: "Einnahmen", key: "einnahmen" },
  { icon: UsersRound, label: "Teams", key: "teams" },
];

/** The Finly side navigation on its own, e.g. for the AI demo. */
export function FinlySideNav({ active, compact = false }: { active: string; compact?: boolean }) {
  return (
    <ul className={cn("shrink-0 space-y-0.5 border-r border-finly-navy/10 bg-white py-3 max-sm:hidden", compact ? "w-11" : "w-36")}>
      {appNav.map(({ icon: IconC, label, key }) => (
        <li
          key={key}
          className={cn(
            "flex items-center gap-2.5 border-l-[3px] py-1.5 pl-3 text-[11px] font-medium",
            key === active ? "border-finly-navy bg-finly-lilac/70 text-finly-navy" : "border-transparent text-finly-navy/70",
          )}
        >
          <IconC className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          {!compact && label}
        </li>
      ))}
    </ul>
  );
}

/** Browser-like frame with the Finly side navigation. */
export function FinlyApp({
  active,
  title,
  children,
  compactNav = false,
  className,
}: {
  active: string;
  title: string;
  children: ReactNode;
  compactNav?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("fl-window font-sans", className)} aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-finly-navy/10 bg-[#f4f5fb] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f0868b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#8fd19e]" />
        <span className="ml-3 rounded-md bg-white px-3 py-0.5 text-[11px] text-finly-navy/50">app.finpath.ch</span>
      </div>
      <div className="flex">
        <ul className={cn("shrink-0 space-y-0.5 border-r border-finly-navy/10 py-3 max-sm:hidden", compactNav ? "w-12" : "w-40")}>
          {appNav.map(({ icon: IconC, label, key }) => (
            <li
              key={key}
              className={cn(
                "flex items-center gap-2.5 border-l-[3px] py-1.5 pl-3 text-[11px] font-medium",
                key === active ? "border-finly-navy bg-finly-lilac/70 text-finly-navy" : "border-transparent text-finly-navy/70",
              )}
            >
              <IconC className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              {!compactNav && label}
            </li>
          ))}
        </ul>
        <div className="min-w-0 flex-1 bg-white p-4 sm:p-5">
          <p className="text-lg font-semibold text-black">{title}</p>
          <div className="mt-3">{children}</div>
        </div>
      </div>
    </div>
  );
}

const tagTone: Record<string, string> = {
  backlog: "bg-[#e7e7ea] text-[#55566a]",
  arbeit: "bg-[#fdeccb] text-[#9a6a07]",
  erledigt: "bg-[#d5f3e3] text-[#1f7a4c]",
  lila: "bg-[#ecd2fb] text-[#7a2aa8]",
  mint: "bg-[#c9f4ec] text-[#13715f]",
  rot: "bg-[#fbd5d5] text-[#a12a2a]",
  navy: "bg-finly-lilac text-finly-navy",
};

export function Tag({ tone, children }: { tone: keyof typeof tagTone | string; children: ReactNode }) {
  return <span className={cn("rounded px-1.5 py-0.5 text-[9px] font-semibold tracking-wide uppercase", tagTone[tone])}>{children}</span>;
}

function NavyButton({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded px-3 py-1.5 text-[11px] font-semibold",
        light ? "bg-finly-lilac text-finly-navy" : "bg-finly-navy text-white",
      )}
    >
      {children}
    </span>
  );
}

function Card({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl bg-white p-3.5 shadow-[0_2px_12px_rgba(11,20,101,0.08)]", className)}>
      {title && <p className="mb-2 border-b border-black/10 pb-1.5 text-[13px] font-semibold text-black">{title}</p>}
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- */

/** Dashboard: date, quick actions and own tasks. */
export function DashboardView() {
  const tasks = [
    { t: "Offerte Hausrat besprechen", tags: [["arbeit", "In Bearbeitung"], ["lila", "Kunde"]] },
    { t: "Vorsorgeausweis einholen", tags: [["backlog", "Backlog"], ["mint", "Vorsorge"]] },
    { t: "Mandat nachfassen", tags: [["backlog", "Backlog"], ["rot", "Hoch"]] },
  ];
  return (
    <FinlyApp active="dashboard" title="Hallo Lena">
      <div className="grid gap-3 sm:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <p className="flex items-baseline gap-2 text-black">
            <span className="text-4xl font-bold">19.</span>
            <span className="text-xs font-semibold leading-tight">2026<br />Dezember</span>
          </p>
          <div className="mt-3 space-y-1.5 border-t border-black/10 pt-3">
            <NavyButton><ClipboardList className="h-3.5 w-3.5" /> Analyse starten</NavyButton>
            <div><NavyButton light><Plus className="h-3.5 w-3.5" /> Lead erstellen</NavyButton></div>
          </div>
        </Card>
        <Card title="Meine Aufgaben">
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li key={task.t} className="flex items-center gap-2 border-b border-black/5 pb-2 text-[11px] last:border-0">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-black/40" />
                <span className="min-w-0 flex-1 truncate">{task.t}</span>
                <span className="flex gap-1 max-sm:hidden">
                  {task.tags.map(([tone, label]) => (
                    <Tag key={label} tone={tone}>{label}</Tag>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </FinlyApp>
  );
}

const expectations = [
  { icon: Plane, label: "Geld für Reisen und Hobbys", on: true },
  { icon: TrendingUp, label: "Höheres Einkommen", on: false },
  { icon: PiggyBank, label: "Steuern optimieren", on: false },
  { icon: Armchair, label: "Für den Ruhestand vorsorgen", on: true },
  { icon: ShieldCheck, label: "Einkommen absichern", on: true },
  { icon: House, label: "Wohneigentum erwerben", on: false },
];

export const analysisSteps = [
  "Erwartungen", "Personalien", "Ziele & Wünsche", "Budget", "Vermögen & Schulden", "Versicherungen", "Gesundheitsvorsorge",
  "Erwerbsausfall", "Kindervorsorge", "Checkliste",
];

/** First step of the analysis: the client picks what matters to them. */
export function ExpectationsView() {
  return (
    <div className="fl-window font-sans" aria-hidden="true">
      <div className="flex">
        <ol className="w-44 shrink-0 space-y-0.5 border-r border-finly-navy/10 py-3 max-sm:hidden">
          {analysisSteps.slice(0, 9).map((step, i) => (
            <li
              key={step}
              className={cn(
                "border-l-[3px] py-1.5 pl-3 text-[11px] font-medium",
                i === 0 ? "border-finly-navy bg-finly-lilac/70 text-finly-navy" : "border-transparent text-finly-navy/65",
              )}
            >
              {step}
            </li>
          ))}
          <li className="pl-4 text-[11px] text-finly-navy/40">+ 1 weiterer Schritt</li>
        </ol>
        <div className="min-w-0 flex-1 bg-white p-4 sm:p-5">
          <p className="text-lg font-semibold text-black">Erwartungen</p>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {expectations.map(({ icon: IconC, label, on }) => (
              <div
                key={label}
                className={cn(
                  "relative flex flex-col items-center gap-2 rounded-lg border px-2 pt-5 pb-3 text-center",
                  on ? "border-finly-gold bg-finly-gold text-black" : "border-black/10 bg-white text-black",
                )}
              >
                <span className={cn("absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full border", on ? "border-black/60" : "border-black/30")}>
                  <Check className="h-2.5 w-2.5" />
                </span>
                <IconC className="h-7 w-7" strokeWidth={1.4} />
                <span className="text-[10.5px] leading-tight font-medium">{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <span className="rounded-full bg-finly-navy px-4 py-1.5 text-[11px] font-semibold text-white">Weiter →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const budget = [
  { label: "Wohnen", value: 92, amount: "2’300" },
  { label: "Lebenshaltung", value: 64, amount: "1’600" },
  { label: "Versicherungen", value: 38, amount: "950" },
  { label: "Mobilität", value: 26, amount: "650" },
  { label: "Sparen", value: 30, amount: "750" },
];

/** Budget step with chart and coverage gap. */
export function BudgetView() {
  return (
    <FinlyApp active="analysen" title="Budget">
      <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
        <Card title="Ausgaben pro Monat (CHF)">
          <ul className="space-y-2">
            {budget.map((row) => (
              <li key={row.label} className="grid grid-cols-[82px_1fr_38px] items-center gap-2 text-[10.5px]">
                <span className="text-black/60">{row.label}</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-finly-lilac/50">
                  <span className="fl-fill block h-full rounded-full bg-finly-navy" style={{ width: `${row.value}%` }} />
                </span>
                <span className="text-right font-semibold">{row.amount}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Erwerbsausfall">
          <div className="mt-1 flex h-24 items-end gap-3 px-2">
            <div className="flex flex-1 flex-col items-center gap-1">
              <span className="fl-fill w-full rounded-t bg-finly-navy" style={{ height: "88px" }} />
              <span className="text-[9px] text-black/55">Bedarf</span>
            </div>
            <div className="flex flex-1 flex-col items-center gap-1">
              <span className="relative w-full overflow-hidden rounded-t" style={{ height: "88px" }}>
                <span className="absolute inset-x-0 bottom-0 bg-finly-gold" style={{ height: "58%" }} />
                <span className="absolute inset-x-0 top-0 bg-[repeating-linear-gradient(135deg,#f0868b_0_4px,#f8c9cb_4px_8px)]" style={{ height: "42%" }} />
              </span>
              <span className="text-[9px] text-black/55">Gedeckt</span>
            </div>
          </div>
          <p className="mt-2 text-center text-[10px] font-semibold text-[#c2424a]">Lücke 42 %</p>
        </Card>
      </div>
    </FinlyApp>
  );
}

/** Customer file: tabs and sections. */
export function DossierView() {
  const tabs = ["Übersicht", "Aufgaben", "Produkte", "Zahlen", "Ziele", "Dokumente", "Analysen"];
  const sections = ["Kunde", "KVG & VVG", "Wohnsitz", "Fahrzeuge", "Investieren", "Kindervorsorge", "Ausbildung & Arbeit", "Mandate"];
  return (
    <div className="fl-window font-sans" aria-hidden="true">
      <div className="flex gap-4 overflow-hidden bg-finly-navy px-4 py-2.5 text-[11px] font-semibold whitespace-nowrap text-white/60">
        {tabs.map((tab, i) => (
          <span key={tab} className={i === 0 ? "text-white underline underline-offset-[9px]" : ""}>{tab}</span>
        ))}
      </div>
      <div className="flex">
        <ul className="w-40 shrink-0 space-y-0.5 border-r border-finly-navy/10 py-3 max-sm:hidden">
          {sections.map((s, i) => (
            <li
              key={s}
              className={cn(
                "border-l-[3px] py-1.5 pl-3 text-[11px] font-medium",
                i === 0 ? "border-finly-navy bg-finly-lilac/70 text-finly-navy" : "border-transparent text-finly-navy/65",
              )}
            >
              {s}
            </li>
          ))}
        </ul>
        <div className="min-w-0 flex-1 space-y-3 bg-[#f7f7fb] p-4">
          <Card title="Kundenprofil">
            <dl className="grid grid-cols-3 gap-x-3 gap-y-2 text-[10.5px]">
              {[
                ["Vorname", "Lea"], ["Nachname", "Baumann"], ["Zivilstand", "verheiratet"],
                ["Wohnort", "Aarau"], ["Sprache", "Deutsch"], ["Kinder", "2"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-black/45">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card title="Potenzial">
              <p className="text-[10.5px] text-black/60">Säule 3a · Hausrat · Rechtsschutz</p>
              <div className="mt-2 h-2 rounded-full bg-finly-lilac/60">
                <div className="fl-fill h-full w-2/3 rounded-full bg-finly-gold" />
              </div>
            </Card>
            <Card title="Interaktion planen">
              <div className="flex items-center justify-between text-[10.5px]">
                <span className="rounded border border-black/15 px-2 py-1">Anruf</span>
                <NavyButton light>Speichern</NavyButton>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Leads on the phone, with call button. */
export function LeadsPhoneView() {
  const leads = [
    { n: "Marco Keller", s: "Empfehlung", st: ["navy", "Neu"] },
    { n: "Sara Imhof", s: "Website", st: ["arbeit", "Kontaktiert"] },
    { n: "Tim Brunner", s: "Event", st: ["erledigt", "Termin"] },
    { n: "Nora Huber", s: "Empfehlung", st: ["backlog", "Später"] },
  ];
  return (
    <div className="mx-auto w-64 rounded-[2.2rem] border-[7px] border-[#1d1b2a] bg-white p-3 font-sans shadow-2xl" aria-hidden="true">
      <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#1d1b2a]" />
      <div className="flex items-center justify-between px-1">
        <p className="text-base font-semibold">Leads</p>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-finly-navy text-white"><Plus className="h-4 w-4" /></span>
      </div>
      <span className="mt-2 flex items-center gap-1.5 rounded-lg bg-[#f4f5fb] px-2.5 py-1.5 text-[10px] text-black/40">
        <Search className="h-3 w-3" /> Suchen
      </span>
      <ul className="mt-2 divide-y divide-black/5">
        {leads.map((l) => (
          <li key={l.n} className="flex items-center gap-2 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold">{l.n}</p>
              <p className="text-[9.5px] text-black/45">Quelle: {l.s}</p>
            </div>
            <Tag tone={l.st[0]}>{l.st[1]}</Tag>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white"><Phone className="h-3.5 w-3.5" /></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Appointments with reminder channel. */
export function ConsultationsView() {
  const rows = [
    ["Familie Steiner", "Mo 09:00", "Analyse offen", "E-Mail"],
    ["Jonas Wyss", "Di 14:30", "Analyse fertig", "SMS"],
    ["Nina Graf", "Mi 10:00", "Erstgespräch", "E-Mail"],
    ["Elias Moser", "Do 17:15", "Analyse offen", "SMS"],
  ];
  return (
    <FinlyApp active="beratungen" title="Beratungen">
      <Table head={["Kunde", "Geplant um", "Analysestatus", "Erinnerung"]} rows={rows.map(([a, b, c, d]) => [
        a, b, <Tag key="s" tone={c === "Analyse fertig" ? "erledigt" : c === "Erstgespräch" ? "navy" : "arbeit"}>{c}</Tag>,
        <span key="r" className="inline-flex items-center gap-1 text-black/60"><Bell className="h-3 w-3" />{d}</span>,
      ])} />
    </FinlyApp>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-black/10">
      <table className="w-full text-left text-[10.5px]">
        <thead className="bg-[#f4f5fb] text-black/55">
          <tr>{head.map((h) => <th key={h} className="px-2.5 py-2 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-black/5">
              {r.map((c, j) => <td key={j} className={cn("px-2.5 py-2", j === 0 && "font-semibold")}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Policies with expiry and cancellation right. */
export function PoliciesView() {
  const rows = [
    ["Motorfahrzeug", "Versicherer A", "31.12.2027", "Ja", "1’142"],
    ["Hausrat", "Versicherer B", "30.06.2028", "Ja", "386"],
    ["Rechtsschutz", "Versicherer C", "31.03.2027", "Nein", "290"],
    ["Säule 3a", "Versicherer A", "01.01.2054", "–", "6’000"],
  ];
  return (
    <FinlyApp active="verwaltung" title="Policen">
      <Table
        head={["Sparte", "Anbieter", "Ablauf", "Kündbar", "Prämie/Jahr"]}
        rows={rows.map(([a, b, c, d, e]) => [a, b, c, <Tag key="k" tone={d === "Ja" ? "erledigt" : "backlog"}>{d}</Tag>, e])}
      />
      <p className="mt-2 flex items-center gap-1.5 text-[10px] font-medium text-finly-navy">
        <Bell className="h-3 w-3" /> Aufgabe «Rechtsschutz kündigen?» automatisch erstellt
      </p>
    </FinlyApp>
  );
}

/** Tender: one request, several offers. */
export function TenderView() {
  const offers = [
    { n: "Versicherer A", p: "1’086", sb: "500", best: false },
    { n: "Versicherer B", p: "1’012", sb: "500", best: true },
    { n: "Versicherer C", p: "1’140", sb: "300", best: false },
  ];
  return (
    <FinlyApp active="verwaltung" title="Ausschreibung Motorfahrzeug">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-[10.5px]">
        <Car className="h-4 w-4 text-finly-navy" />
        <span className="font-semibold">Lea Baumann · Kompaktwagen · Teilkasko</span>
        <Tag tone="arbeit">3 Offerten erhalten</Tag>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {offers.map((o) => (
          <div key={o.n} className={cn("rounded-lg border p-2.5 text-[10.5px]", o.best ? "border-finly-gold bg-finly-gold/15" : "border-black/10")}>
            <p className="font-semibold">{o.n}</p>
            <p className="mt-1.5 text-base font-bold">{o.p}</p>
            <p className="text-black/50">CHF / Jahr · SB {o.sb}</p>
            {o.best && <p className="mt-1.5 font-semibold text-finly-navy">→ Antrag erstellen</p>}
          </div>
        ))}
      </div>
    </FinlyApp>
  );
}

/** Task board in Finly look. */
export function KanbanView() {
  const cols = [
    { t: "Backlog", c: [["Vorsorgeausweis einholen", "mint", "Vorsorge"], ["Steuerunterlagen anfordern", "backlog", "Admin"]] },
    { t: "In Bearbeitung", c: [["Antrag Hausrat prüfen", "arbeit", "Antrag"]] },
    { t: "Erledigt", c: [["Mandat ablegen", "erledigt", "Mandat"]] },
  ];
  return (
    <FinlyApp active="aufgaben" title="Aufgaben" compactNav>
      <div className="mb-3 flex gap-3 text-[10.5px] font-medium">
        <span className="border-b-2 border-finly-navy pb-1 text-finly-navy">Alle Aufgaben</span>
        <span className="text-black/50">Persönlich</span>
        <span className="text-black/50">Team</span>
        <span className="ml-auto rounded bg-finly-navy px-2 py-0.5 text-white">Kanban</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {cols.map((col) => (
          <div key={col.t} className="rounded-lg bg-[#f4f5fb] p-2">
            <p className="mb-1.5 text-[10px] font-semibold text-black/55">{col.t}</p>
            <ul className="space-y-1.5">
              {col.c.map(([t, tone, tag]) => (
                <li key={t} className="rounded-md bg-white p-2 shadow-sm">
                  <p className="text-[10.5px] font-medium leading-snug">{t}</p>
                  <div className="mt-1.5"><Tag tone={tone}>{tag}</Tag></div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </FinlyApp>
  );
}

/** Documents and templates. */
export function DocumentsView() {
  const folders = ["Policen", "Anträge", "Steuern", "Identität"];
  const files = [["Maklermandat_signiert.pdf", "Mandat"], ["Police_Hausrat.pdf", "Police"], ["Lohnausweis_2026.pdf", "Steuern"]];
  return (
    <FinlyApp active="kunden" title="Dokumente · Lea Baumann" compactNav>
      <div className="grid grid-cols-4 gap-2">
        {folders.map((f) => (
          <div key={f} className="flex flex-col items-center gap-1 rounded-lg bg-[#f4f5fb] py-2.5 text-[10px] font-medium">
            <FolderOpen className="h-5 w-5 text-finly-gold" /> {f}
          </div>
        ))}
      </div>
      <ul className="mt-3 divide-y divide-black/5 text-[10.5px]">
        {files.map(([f, tag]) => (
          <li key={f} className="flex items-center gap-2 py-2">
            <FileText className="h-4 w-4 text-finly-navy" />
            <span className="min-w-0 flex-1 truncate">{f}</span>
            <Tag tone="navy">{tag}</Tag>
          </li>
        ))}
      </ul>
      <div className="mt-2"><NavyButton><Plus className="h-3.5 w-3.5" /> Aus Vorlage erstellen</NavyButton></div>
    </FinlyApp>
  );
}

/** Income: monthly chart and QR invoices. */
export function RevenueView() {
  const months = [38, 52, 45, 60, 48, 72, 66, 58, 80, 74, 62, 90];
  return (
    <FinlyApp active="einnahmen" title="Einnahmen" compactNav>
      <Card title="Einnahmen pro Monat (Beispiel)">
        <div className="flex h-24 items-end gap-1">
          {months.map((m, i) => (
            <span key={i} className={cn("fl-fill flex-1 rounded-t", i === 11 ? "bg-finly-gold" : "bg-finly-navy/80")} style={{ height: `${m}%` }} />
          ))}
        </div>
      </Card>
      <ul className="mt-3 space-y-1.5 text-[10.5px]">
        {[["Honorar Beratung Familie Steiner", "bezahlt", "erledigt"], ["Honorar Steuererklärung J. Wyss", "offen", "arbeit"]].map(([t, s, tone]) => (
          <li key={t} className="flex items-center gap-2 rounded-lg border border-black/10 px-2.5 py-2">
            <QrCode className="h-4 w-4 text-finly-navy" />
            <span className="min-w-0 flex-1 truncate">{t}</span>
            <Tag tone={tone}>{s}</Tag>
          </li>
        ))}
      </ul>
    </FinlyApp>
  );
}

/** Teams with sub-teams and roles. */
export function TeamsView() {
  return (
    <FinlyApp active="teams" title="Teamübersicht" compactNav>
      <div className="flex flex-col items-center gap-3 py-1 text-[10.5px]">
        <span className="rounded-lg bg-finly-navy px-3 py-1.5 font-semibold text-white">Musterberatung GmbH</span>
        <span className="h-3 w-px bg-black/20" />
        <div className="grid w-full grid-cols-3 gap-2">
          {[["Privatkunden", "4 Mitglieder"], ["KMU", "2 Mitglieder"], ["Innendienst", "2 Mitglieder"]].map(([t, m]) => (
            <div key={t} className="rounded-lg border border-black/10 p-2 text-center">
              <p className="font-semibold">{t}</p>
              <p className="text-black/50">{m}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-1.5">
          <Tag tone="navy">Inhaber</Tag><Tag tone="lila">Admin</Tag><Tag tone="mint">Berater</Tag><Tag tone="backlog">Backoffice</Tag>
        </div>
      </div>
    </FinlyApp>
  );
}

/** Internal knowledge pages. */
export function PagesView() {
  return (
    <FinlyApp active="pages" title="Pages" compactNav>
      <div className="grid grid-cols-[110px_1fr] gap-3 text-[10.5px]">
        <ul className="space-y-1 text-black/60">
          <li className="rounded bg-finly-lilac/70 px-2 py-1 font-medium text-finly-navy">Ablauf Neukunde</li>
          <li className="px-2 py-1">Checkliste Mandat</li>
          <li className="px-2 py-1">Vorlagen E-Mail</li>
          <li className="px-2 py-1">Team-Regeln</li>
        </ul>
        <div>
          <p className="text-sm font-semibold">Ablauf Neukunde</p>
          <ol className="mt-2 space-y-1.5">
            {["Erstgespräch 15 Min. per Video", "Analyse starten und Termin setzen", "Mandat digital unterschreiben", "Ausschreibung und Offerten"].map((s, i) => (
              <li key={s} className="flex gap-2"><span className="font-bold text-finly-gold">{i + 1}.</span>{s}</li>
            ))}
          </ol>
        </div>
      </div>
    </FinlyApp>
  );
}

const signaturePath =
  "M8 42 C 22 10, 34 12, 30 38 S 52 52, 60 30 S 78 8, 84 34 S 100 50, 112 28 C 120 14, 128 20, 126 34 C 124 46, 140 44, 150 30 S 176 18, 190 32 S 206 40, 214 26";

/** Mandate with digital signature. The signature writes itself in a loop (CSS only, see .fl-sign in globals.css). */
export function MandateView() {
  return (
    <div className="fl-window mx-auto max-w-sm rotate-[-2deg] p-6 font-sans" aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-finly-lilac text-finly-navy">
          <FileText className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold">Maklermandat</p>
          <p className="text-[11px] text-black/50">Auftrag und Vollmacht · Mandatsprivilegien</p>
        </div>
      </div>
      <ul className="mt-4 space-y-1.5 text-[10.5px]">
        {[["Versicherer A", true], ["Versicherer B", true], ["Versicherer C", false]].map(([n, on]) => (
          <li key={n as string} className="flex items-center justify-between rounded-md bg-[#f4f5fb] px-2.5 py-1.5">
            {n}
            <Tag tone={on ? "erledigt" : "backlog"}>{on ? "Einwilligung" : "Offen"}</Tag>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-xl border border-dashed border-finly-navy/30 p-3">
        <p className="text-[10px] font-semibold text-black/45">Unterschrift Kundin</p>
        <svg viewBox="0 0 220 60" className="mt-1 h-11 w-full overflow-visible text-finly-navy">
          <path className="fl-sign-line" d={signaturePath} pathLength={1} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Pen, drawn with its tip at 0/0 so it follows the line */}
          <g className="fl-sign-pen" style={{ offsetPath: `path("${signaturePath}")` }}>
            <path d="M0 0 L3 -8 L15 -20 L20 -15 L8 -3 Z" fill="#fff" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M0 0 L3 -8 L8 -3 Z" fill="currentColor" />
          </g>
        </svg>
      </div>
      <p className="fl-sign-done mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
        <Check className="h-3.5 w-3.5" /> Signiert · im Kundendossier abgelegt
      </p>
    </div>
  );
}

/** Analysis step list as a progress strip. */
export function StepsStrip() {
  return (
    <ol className="flex flex-wrap gap-1.5" aria-hidden="true">
      {analysisSteps.map((s, i) => (
        <li
          key={s}
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-medium",
            i < 4 ? "bg-finly-navy text-white" : i === 4 ? "bg-finly-gold text-black" : "bg-white text-finly-navy/70 ring-1 ring-finly-navy/15",
          )}
        >
          {i + 1}. {s}
        </li>
      ))}
    </ol>
  );
}

/** Commission and courtage per policy, split per adviser and role. */
export function CommissionView() {
  const shares = [
    ["Berater", "Lena Meier", 45, "540"],
    ["Teamleiter", "Marco Keller", 10, "120"],
    ["Tippgeber", "Sara Imhof", 5, "60"],
    ["Büro", "Pool", 40, "480"],
  ] as const;
  return (
    <FinlyApp active="einnahmen" title="Courtage · Police Hausrat" compactNav>
      <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
        <Card title="Vergütung">
          <dl className="space-y-1.5 text-[10.5px]">
            <div className="flex justify-between"><dt className="text-black/55">Art</dt><dd className="font-semibold">Abschluss + Bestand</dd></div>
            <div className="flex justify-between"><dt className="text-black/55">Rhythmus</dt><dd className="font-semibold">jährlich</dd></div>
            <div className="flex justify-between"><dt className="text-black/55">Erwartet</dt><dd className="font-semibold">CHF 1’200</dd></div>
            <div className="flex justify-between"><dt className="text-black/55">Nächste Abrechnung</dt><dd className="font-semibold">31.03.2027</dd></div>
          </dl>
          <p className="mt-2.5 flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" /> Courtage 2026 erhalten
          </p>
        </Card>
        <Card title="Aufteilung (Beispiel)">
          <ul className="space-y-2">
            {shares.map(([role, name, pct, chf]) => (
              <li key={role} className="grid grid-cols-[1fr_70px_44px] items-center gap-2 text-[10.5px]">
                <span>
                  <span className="font-semibold">{role}</span> <span className="text-black/50">· {name}</span>
                </span>
                <span className="h-2 overflow-hidden rounded-full bg-finly-lilac/50">
                  <span className="fl-fill block h-full rounded-full bg-finly-navy" style={{ width: `${pct * 2}%` }} />
                </span>
                <span className="text-right font-semibold">{chf}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </FinlyApp>
  );
}

/** Reporting with figures by line of business. The FINMA report itself is in development. */
export function ReportingView() {
  const rows = [
    ["Krankenversicherung", 46, "128"],
    ["Sach & Haftpflicht", 30, "84"],
    ["Leben & Vorsorge", 18, "51"],
    ["Motorfahrzeug", 12, "33"],
  ] as const;
  return (
    <FinlyApp active="reporting" title="Reporting 2026" compactNav>
      <div className="mb-3 flex flex-wrap gap-2 text-[10px]">
        <Tag tone="navy">Policen</Tag>
        <Tag tone="backlog">Courtagen</Tag>
        <Tag tone="backlog">Berater</Tag>
      </div>
      <div className="grid gap-3 sm:grid-cols-[1.3fr_0.7fr]">
        <Card title="Policen nach Sparte">
          <ul className="space-y-2">
            {rows.map(([label, value, n]) => (
              <li key={label} className="grid grid-cols-[110px_1fr_30px] items-center gap-2 text-[10.5px]">
                <span className="text-black/60">{label}</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-finly-lilac/50">
                  <span className="fl-fill block h-full rounded-full bg-finly-navy" style={{ width: `${value * 2}%` }} />
                </span>
                <span className="text-right font-semibold">{n}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Kennzahlen">
          <p className="text-[10px] text-black/55">Kunden mit Mandat</p>
          <p className="text-lg font-bold">212</p>
          <p className="mt-1 text-[10px] text-black/55">Policen total</p>
          <p className="text-lg font-bold">296</p>
          <p className="mt-2 text-[9px] text-black/40">Beispieldaten</p>
        </Card>
      </div>
    </FinlyApp>
  );
}

/** Advisely: interactive consultation instead of a PDF report. Sample data, own layout. */
export function AdviselyView() {
  const bars = [
    ["Heute", 62, 38],
    ["Variante A", 78, 22],
    ["Variante B", 91, 9],
  ] as const;
  return (
    <div className="fl-window font-sans" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-finly-navy/10 bg-[#f4f5fb] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f0868b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#8fd19e]" />
        <span className="ml-3 rounded-md bg-white px-3 py-0.5 text-[11px] text-finly-navy/50">Advisely · Beratung Familie Steiner</span>
      </div>
      <div className="grid gap-3 bg-white p-4 sm:grid-cols-[0.9fr_1.1fr] sm:p-5">
        <div className="space-y-2">
          {["Vorsorge", "Steuern", "Versicherungen", "Vergleich", "Empfehlung"].map((t, i) => (
            <p
              key={t}
              className={cn(
                "rounded-lg px-3 py-2 text-[11px] font-semibold",
                i === 3 ? "bg-finly-navy text-white" : "bg-finly-lilac/50 text-finly-navy/80",
              )}
            >
              {i + 1}. {t}
            </p>
          ))}
          <p className="pt-1 text-[9px] text-black/40">Beispieldaten</p>
        </div>
        <Card title="Vergleich: Deckung im Erwerbsausfall">
          <ul className="space-y-2.5">
            {bars.map(([label, covered, gap]) => (
              <li key={label} className="text-[10.5px]">
                <div className="mb-1 flex justify-between">
                  <span className="font-medium text-black/70">{label}</span>
                  <span className="font-semibold text-finly-navy">{covered} %</span>
                </div>
                <span className="flex h-3 overflow-hidden rounded-full">
                  <span className="fl-fill block h-full bg-finly-navy" style={{ width: `${covered}%` }} />
                  <span className="block h-full bg-[repeating-linear-gradient(135deg,#f0868b_0_4px,#f8c9cb_4px_8px)]" style={{ width: `${gap}%` }} />
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between rounded-lg bg-finly-gold/15 px-3 py-2 text-[10.5px]">
            <span className="font-semibold text-black">Empfehlung: Variante B</span>
            <Tag tone="erledigt">Live im Gespräch</Tag>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function PeerlyView() {
  return (
    <div className="fl-window font-sans" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-finly-navy/10 bg-[#f4f5fb] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f0868b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#8fd19e]" />
        <span className="ml-3 rounded-md bg-white px-3 py-0.5 text-[11px] text-finly-navy/50">Peerly · Empfehlungen</span>
      </div>
      <div className="grid gap-3 bg-white p-4 sm:grid-cols-[0.8fr_1.2fr] sm:p-5">
        <div className="rounded-2xl bg-finly-navy p-4 text-white">
          <p className="text-[10px] tracking-wide text-white/60 uppercase">Link von Anna M.</p>
          <p className="mt-1 text-sm font-semibold">Anna empfiehlt dir ihre Beraterin</p>
          <div className="mt-3 space-y-2">
            {["Wie läuft eine Beratung ab?", "Was kostet mich das?", "Wer ist meine Beraterin?"].map((t, i) => (
              <p key={t} className="flex items-center gap-2 rounded-lg bg-white/10 px-2.5 py-2 text-[10.5px]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-finly-gold text-[8px] text-finly-navy">▶</span>
                <span className="min-w-0 flex-1">{t}</span>
                <span className="text-white/50">{i + 1}:{i === 1 ? "10" : "30"}</span>
              </p>
            ))}
          </div>
        </div>
        <Card title="Dein persönlicher Link">
          <p className="truncate rounded-lg bg-finly-lilac/40 px-2.5 py-2 text-[10.5px] text-finly-navy">Empfehlungslink von Anna M.</p>
          <p className="fl-pulse mt-3 rounded-full bg-finly-navy py-2 text-center text-[10.5px] font-semibold text-white">Mit einem Klick teilen</p>
          <p className="mt-3 text-[10.5px] leading-relaxed text-black/60">Wer den Link öffnet, sieht die Erklärvideos zu deiner Beratung.</p>
          <p className="pt-2 text-[9px] text-black/40">Beispieldaten</p>
        </Card>
      </div>
    </div>
  );
}

export const views = {
  dashboard: DashboardView,
  expectations: ExpectationsView,
  budget: BudgetView,
  dossier: DossierView,
  leads: LeadsPhoneView,
  consultations: ConsultationsView,
  policies: PoliciesView,
  tender: TenderView,
  kanban: KanbanView,
  documents: DocumentsView,
  revenue: RevenueView,
  teams: TeamsView,
  pages: PagesView,
  mandate: MandateView,
  commission: CommissionView,
  reporting: ReportingView,
  advisely: AdviselyView,
  peerly: PeerlyView,
};

export type ViewName = keyof typeof views;

export function View({ name }: { name: ViewName }) {
  const Component = views[name];
  return <Component />;
}

