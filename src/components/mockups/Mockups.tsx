import type { ReactNode } from "react";
import {
  BarChart3, Check, ClipboardList, FileText, FolderOpen, LayoutDashboard, PenLine, Receipt, Search, SquareKanban,
  UserPlus, Users,
} from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * Product illustrations built in HTML with made-up sample data.
 * They show how Finly works without screenshots, stay sharp on every screen and are
 * hidden from screen readers (the text next to them says the same in words).
 */

export function AppWindow({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("fl-window", className)} aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-brand-purple/10 bg-brand-mist px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f0868b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#8fd19e]" />
        <span className="ml-3 text-xs font-medium text-brand-ink/50">{title}</span>
      </div>
      {children}
    </div>
  );
}

const sideNav = [
  { icon: LayoutDashboard, label: "Übersicht" },
  { icon: UserPlus, label: "Leads" },
  { icon: Users, label: "Kunden", active: true },
  { icon: ClipboardList, label: "Analysen" },
  { icon: SquareKanban, label: "Aufgaben" },
  { icon: FolderOpen, label: "Dokumente" },
  { icon: Receipt, label: "Abrechnung" },
];

const customers = [
  { initials: "FS", name: "Familie Steiner", place: "Thun", meta: "Haushalt · 4 Personen", chip: "Analyse 72 %", tone: "gold" },
  { initials: "LB", name: "Lea Baumann", place: "Aarau", meta: "Einzelperson", chip: "Mandat signiert", tone: "green" },
  { initials: "JW", name: "Jonas Wyss", place: "Luzern", meta: "Haushalt · 2 Personen", chip: "6 Policen", tone: "purple" },
  { initials: "NG", name: "Nina Graf", place: "Zug", meta: "Firmenkundin", chip: "Termin Mi.", tone: "purple" },
  { initials: "EM", name: "Elias Moser", place: "St. Gallen", meta: "Einzelperson", chip: "Offerte offen", tone: "gold" },
];

const toneClass: Record<string, string> = {
  gold: "bg-brand-gold-soft text-[#8a6410]",
  green: "bg-emerald-50 text-emerald-700",
  purple: "bg-brand-purple-soft text-brand-purple",
};

export function Avatar({ initials, className }: { initials: string; className?: string }) {
  return (
    <span
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-brand-gold to-[#e07a9c] text-[11px] font-bold text-white",
        className,
      )}
    >
      {initials}
    </span>
  );
}

/** Hero: the customer list with side navigation. */
export function CustomersMockup() {
  return (
    <AppWindow title="Finly · Kunden">
      <div className="grid grid-cols-[150px_1fr] max-sm:grid-cols-1">
        <ul className="space-y-0.5 border-r border-brand-purple/10 p-3 max-sm:hidden">
          {sideNav.map(({ icon: IconC, label, active }) => (
            <li
              key={label}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium",
                active ? "bg-brand-purple-soft text-brand-purple" : "text-brand-ink/55",
              )}
            >
              <IconC className="h-3.5 w-3.5" /> {label}
            </li>
          ))}
        </ul>
        <div className="p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">Kunden</p>
            <span className="flex items-center gap-1.5 rounded-full border border-brand-purple/10 px-3 py-1 text-[11px] text-brand-ink/40">
              <Search className="h-3 w-3" /> Suchen …
            </span>
          </div>
          <ul className="mt-3 space-y-2">
            {customers.map((c) => (
              <li key={c.name} className="flex items-center gap-3 rounded-xl border border-brand-purple/8 px-3 py-2.5">
                <Avatar initials={c.initials} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold">
                    {c.name} <span className="font-normal text-brand-ink/45">· {c.place}</span>
                  </p>
                  <p className="text-[11px] text-brand-ink/45">{c.meta}</p>
                </div>
                <span className={cn("fl-chip", toneClass[c.tone])}>{c.chip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppWindow>
  );
}

/** Small floating card: analysis progress. */
export function ProgressCard({ className }: { className?: string }) {
  return (
    <div className={cn("card-s w-60 p-4", className)} aria-hidden="true">
      <p className="text-[11px] font-semibold text-brand-ink/50">Bedarfsanalyse · Familie Steiner</p>
      <p className="mt-1 text-sm font-semibold">Vorsorge wird erfasst</p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-purple-soft">
        <div className="fl-fill h-full w-[72%] rounded-full bg-linear-to-r from-brand-gold via-[#e07a9c] to-brand-purple" />
      </div>
      <p className="mt-1.5 text-right text-[11px] font-semibold text-brand-purple">72 %</p>
    </div>
  );
}

/** Small floating card: signed mandate. */
export function SignedCard({ className }: { className?: string }) {
  return (
    <div className={cn("card-s flex w-60 items-center gap-3 p-4", className)} aria-hidden="true">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <Check className="h-4 w-4" />
      </span>
      <div>
        <p className="text-sm font-semibold">Maklermandat signiert</p>
        <p className="text-[11px] text-brand-ink/50">Lea Baumann · liegt im Dossier</p>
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

/** Analysis: guided steps with a budget chart and a coverage gap. */
export function AnalysisMockup({ steps }: { steps: string[] }) {
  return (
    <AppWindow title="Finly · Bedarfsanalyse Familie Steiner">
      <div className="grid grid-cols-[170px_1fr] max-sm:grid-cols-1">
        <ol className="space-y-1 border-r border-brand-purple/10 p-3 max-sm:hidden">
          {steps.map((step, i) => (
            <li
              key={step}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium",
                i === 1 ? "bg-brand-purple-soft text-brand-purple" : i < 1 ? "text-brand-ink/70" : "text-brand-ink/40",
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                  i < 1 ? "bg-emerald-500 text-white" : i === 1 ? "bg-brand-purple text-white" : "bg-brand-mist text-brand-ink/40",
                )}
              >
                {i < 1 ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <div className="space-y-4 p-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <BarChart3 className="h-4 w-4 text-brand-purple" /> Haushaltsbudget pro Monat
            </p>
            <span className="fl-chip bg-brand-mist text-brand-ink/50">CHF</span>
          </div>
          <ul className="space-y-2.5">
            {budget.map((row) => (
              <li key={row.label} className="grid grid-cols-[95px_1fr_48px] items-center gap-2 text-[11px]">
                <span className="text-brand-ink/60">{row.label}</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-brand-mist">
                  <span className="fl-fill block h-full rounded-full bg-linear-to-r from-brand-gold to-[#f6a272]" style={{ width: `${row.value}%` }} />
                </span>
                <span className="text-right font-semibold">{row.amount}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-xl bg-brand-mist p-3">
            <p className="text-[11px] font-semibold text-brand-ink/60">Absicherung bei Erwerbsunfähigkeit</p>
            <div className="mt-2 flex h-3 overflow-hidden rounded-full">
              <span className="fl-fill bg-brand-purple" style={{ width: "58%" }} />
              <span className="bg-[repeating-linear-gradient(135deg,#f0868b_0_4px,#f8c9cb_4px_8px)]" style={{ width: "42%" }} />
            </div>
            <div className="mt-1.5 flex justify-between text-[10px] text-brand-ink/55">
              <span>Gedeckt</span>
              <span className="font-semibold text-[#c2424a]">Lücke</span>
            </div>
          </div>
          <p className="text-[10px] text-brand-ink/35">Beispieldaten</p>
        </div>
      </div>
    </AppWindow>
  );
}

/** Mandate document with a signature. */
export function SignatureMockup() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="fl-window mx-auto max-w-sm rotate-[-2deg] p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple-soft text-brand-purple">
            <FileText className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold">Maklermandat</p>
            <p className="text-[11px] text-brand-ink/50">Auftrag und Vollmacht · 3 Seiten</p>
          </div>
        </div>
        <div className="mt-5 space-y-2">
          {[100, 92, 96, 70, 88, 60].map((w, i) => (
            <span key={i} className="block h-2 rounded-full bg-brand-mist" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-dashed border-brand-purple/25 p-3">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold text-brand-ink/45">
            <PenLine className="h-3 w-3" /> Unterschrift Kundin
          </p>
          <svg viewBox="0 0 220 60" className="mt-1 h-12 w-full text-brand-purple">
            <path
              d="M8 42 C 22 10, 34 12, 30 38 S 52 52, 60 30 S 78 8, 84 34 S 100 50, 112 28 C 120 14, 128 20, 126 34 C 124 46, 140 44, 150 30 S 176 18, 190 32 S 206 40, 214 26"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
          <Check className="h-3.5 w-3.5" /> Digital unterschrieben · im Kundendossier abgelegt
        </p>
      </div>
    </div>
  );
}

const board = [
  {
    title: "Zu erledigen",
    cards: [
      { t: "Offerte Hausrat einholen", c: "Familie Steiner", p: "Hoch", who: "NG" },
      { t: "Vorsorgeausweis anfordern", c: "Jonas Wyss", p: "Mittel", who: "EM" },
    ],
  },
  { title: "In Arbeit", cards: [{ t: "Antrag Motorfahrzeug prüfen", c: "Lea Baumann", p: "Dringend", who: "JW" }] },
  { title: "Erledigt", cards: [{ t: "Mandat ablegen", c: "Nina Graf", p: "Mittel", who: "LB" }] },
];

const prio: Record<string, string> = {
  Dringend: "bg-[#fde3e4] text-[#b3343c]",
  Hoch: "bg-brand-gold-soft text-[#8a6410]",
  Mittel: "bg-brand-purple-soft text-brand-purple",
};

/** Task board with three columns. */
export function KanbanMockup() {
  return (
    <AppWindow title="Finly · Aufgaben · Team Privatkunden">
      <div className="grid grid-cols-3 gap-3 bg-brand-mist/60 p-3 max-sm:grid-cols-1">
        {board.map((col) => (
          <div key={col.title}>
            <p className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-brand-ink/60">
              {col.title} <span className="rounded-full bg-white px-1.5">{col.cards.length}</span>
            </p>
            <ul className="space-y-2">
              {col.cards.map((card) => (
                <li key={card.t} className="rounded-xl bg-white p-3 shadow-sm">
                  <p className="text-xs font-semibold">{card.t}</p>
                  <p className="mt-0.5 text-[11px] text-brand-ink/50">{card.c}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className={cn("fl-chip", prio[card.p])}>{card.p}</span>
                    <Avatar initials={card.who} className="h-6 w-6 text-[9px]" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </AppWindow>
  );
}
