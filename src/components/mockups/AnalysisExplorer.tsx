import type { ReactNode } from "react";
import {
  ArrowDownRight, Baby, CalendarDays, CircleCheck, ClipboardCheck, ClipboardList, Cloud, CreditCard, Files, Info,
  Landmark, MessageSquareMore, Plane, PiggyBank, Plus, Armchair, ShieldCheck, House, TrendingUp, UserRound, Briefcase,
  NotebookPen, HousePlus, Scale, Car, Umbrella,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { analysisSteps } from "./FinlyUI";

/*
 * Clickable preview of the Finly needs analysis, built like the real screen in app.finpath.ch:
 * icon rail on the left, title with note button, content, "Weiter" bottom right, progress bar at the bottom.
 * The step bubbles below the window switch the screen. Pure HTML + CSS (radio inputs and :has in
 * globals.css), so it works without JavaScript. All names and numbers are made-up sample data.
 */

type StepKey =
  | "erwartungen" | "personalien" | "ziele" | "budget" | "vermoegen" | "versicherungen" | "gesundheit"
  | "erwerbsausfall" | "kinder" | "checkliste";

const screens: { key: StepKey; icon: typeof Cloud }[] = [
  { key: "erwartungen", icon: MessageSquareMore },
  { key: "personalien", icon: UserRound },
  { key: "ziele", icon: Cloud },
  { key: "budget", icon: CreditCard },
  { key: "vermoegen", icon: HousePlus },
  { key: "versicherungen", icon: Files },
  { key: "gesundheit", icon: ClipboardCheck },
  { key: "erwerbsausfall", icon: ArrowDownRight },
  { key: "kinder", icon: Baby },
  { key: "checkliste", icon: ClipboardList },
];

function Window({ index, title, badge, children }: { index: number; title: string; badge?: string; children: ReactNode }) {
  return (
    <div className="fl-window font-sans">
      <div className="flex">
        <ol className="flex w-11 shrink-0 flex-col items-center gap-1 border-r border-finly-navy/10 bg-[#f6f6f8] py-3 sm:w-12">
          <li className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-finly-lilac text-[10px] font-semibold text-finly-navy">B</li>
          {screens.map((s, i) => {
            const I = s.icon;
            return (
              <li
                key={s.key}
                className={cn(
                  "flex h-7 w-full items-center justify-center border-l-[3px]",
                  i === index ? "border-finly-navy bg-finly-lilac/80 text-finly-navy" : "border-transparent text-finly-navy/70",
                )}
              >
                <I className="h-4 w-4" strokeWidth={1.8} />
              </li>
            );
          })}
        </ol>
        <div className="flex min-w-0 flex-1 flex-col bg-white">
          <div className="flex-1 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="flex min-w-0 items-center gap-2 text-base font-semibold text-black sm:text-lg">
                <span className="truncate">{title}</span>
                {badge && <span className="shrink-0 rounded-md bg-finly-gold/40 px-2 py-0.5 text-[10px] font-medium">{badge}</span>}
              </p>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md shadow-[0_1px_4px_rgba(0,0,0,0.12)]">
                <NotebookPen className="h-3.5 w-3.5 text-finly-navy" />
              </span>
            </div>
            <div className="mt-3 min-h-[250px]">{children}</div>
            <div className="mt-3 flex justify-end">
              <span className="rounded-full bg-finly-navy px-4 py-1.5 text-[11px] font-semibold text-white">Weiter →</span>
            </div>
          </div>
          <span className="block h-1.5 bg-finly-lilac/60">
            <span className="block h-full bg-finly-navy" style={{ width: `${((index + 1) / screens.length) * 100}%` }} />
          </span>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, className }: { label: string; value?: string; className?: string }) {
  return (
    <span className={cn("relative block rounded-md border border-black/15 px-2 pt-2.5 pb-1 text-[10.5px]", className)}>
      <span className="absolute -top-1.5 left-1.5 bg-white px-0.5 text-[8.5px] text-black/45">{label}</span>
      <span className={value ? "text-black" : "text-black/30"}>{value ?? "–"}</span>
    </span>
  );
}

function Stepper({ items, active }: { items: [typeof Cloud, string][]; active: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {items.map(([I, label], i) => (
        <span key={label} className="flex min-w-0 flex-1 items-center gap-1.5 last:flex-none">
          <span
            className={cn(
              "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
              i === active ? "border-finly-navy text-finly-navy" : "border-black/25 text-black/40",
            )}
          >
            <I className="h-3 w-3" />
          </span>
          <span className={cn("truncate text-[9.5px]", i === active ? "text-black" : "text-black/50")}>{label}</span>
          {i < items.length - 1 && <span className="h-px min-w-3 flex-1 bg-black/20" />}
        </span>
      ))}
    </div>
  );
}

function Check({ label, on }: { label: string; on?: boolean }) {
  return (
    <span className="flex items-center gap-1.5 text-[10.5px] text-black/75">
      <span className={cn("h-3 w-3 rounded-[3px] border", on ? "border-finly-navy bg-finly-navy" : "border-black/30")} />
      {label}
    </span>
  );
}

function Radio({ label, on }: { label: string; on?: boolean }) {
  return (
    <span className="flex items-center gap-1.5 text-[10.5px] text-black/75">
      <span className={cn("h-3 w-3 rounded-full border-2 border-finly-gold", on && "bg-finly-gold")} />
      {label}
    </span>
  );
}

function IllustrationCard({ icon: I, label, on, row }: { icon: typeof Cloud; label: string; on?: boolean; row?: boolean }) {
  return (
    <div
      className={cn(
        "relative flex items-center gap-2 rounded-xl border px-2 py-3",
        row ? "flex-row" : "flex-col text-center",
        on ? "border-finly-gold bg-finly-gold/15" : "border-black/12 bg-white",
      )}
    >
      <span className="flex h-10 w-12 shrink-0 items-center justify-center rounded-lg bg-[#f4f5fb]">
        <I className="h-6 w-6 text-finly-navy" strokeWidth={1.3} />
      </span>
      <span className={cn("text-[10px] leading-tight font-medium", row && "uppercase tracking-wide")}>{label}</span>
      <CircleCheck className={cn("absolute top-1.5 right-1.5 h-4 w-4", on ? "text-finly-gold" : "text-black/30")} />
    </div>
  );
}

const panels: Record<StepKey, { title: string; badge?: string; body: ReactNode }> = {
  erwartungen: {
    title: "Erwartungen",
    body: (
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        <IllustrationCard icon={Plane} label="Geld für Urlaub, Hobbys etc." on />
        <IllustrationCard icon={TrendingUp} label="Höheres Einkommen" />
        <IllustrationCard icon={PiggyBank} label="Steuern optimieren" on />
        <IllustrationCard icon={Armchair} label="Für den Ruhestand vorsorgen" on />
        <IllustrationCard icon={ShieldCheck} label="Vermögen schützen" />
        <IllustrationCard icon={House} label="Wohneigentum" />
      </div>
    ),
  },
  personalien: {
    title: "Personalien",
    body: (
      <div>
        <Stepper items={[[UserRound, "Persona"], [ClipboardList, "Stammdaten"], [Briefcase, "Erwerbstätigkeit"]]} active={0} />
        <p className="mt-4 text-[11px] font-semibold">Deine persönlichen Angaben</p>
        <Field label="Bevorzugte Sprache für die Kommunikation" value="Deutsch" className="mt-2.5 sm:w-2/3" />
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <Field label="Vorname *" value="Lea" />
          <Field label="Nachname *" value="Baumann" />
          <Field label="Geburtsdatum" value="14.03.1988" className="col-span-2 sm:col-span-1" />
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          <Radio label="Männlich" />
          <Radio label="Weiblich" on />
          <Check label="Divers" />
        </div>
        <p className="mt-3 text-[11px] font-semibold">Zivilstand</p>
        <Field label="Zivilstand" value="Verheiratet" className="mt-2 w-1/2 sm:w-1/3" />
      </div>
    ),
  },
  ziele: {
    title: "Finanzielle Ziele, Wünsche und Änderungen",
    body: (
      <div className="pt-4">
        <div className="mx-auto max-w-sm">
          <span className="block h-7 bg-finly-navy [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center text-[9.5px]">
            {[
              ["1. Säule", "Staatliche Vorsorge", ["AHV", "IV", "EL"]],
              ["2. Säule", "Berufliche Vorsorge", ["BVG", "UVG"]],
              ["3. Säule", "Private Vorsorge", ["3b", "3a"]],
            ].map(([pillar, name, parts]) => (
              <div key={pillar as string} className="space-y-1.5">
                <p className="rounded bg-finly-navy py-1.5 text-white">{pillar as string}</p>
                <p className="rounded bg-[#d79b3a] py-1.5 text-white">{name as string}</p>
                <p className="flex gap-1">
                  {(parts as string[]).map((p) => (
                    <span key={p} className="flex-1 rounded bg-finly-gold/40 py-1">{p}</span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span className="h-0.5 flex-1 bg-black/15"><span className="block h-full w-1/4 bg-finly-navy" /></span>
          <span className="ml-3 text-lg leading-none text-[#3b82f6]">›</span>
        </div>
        <p className="mt-2 text-[9.5px] text-black/45">Erklärfolien für das Gespräch, danach erfasst ihr Ziele und Wünsche.</p>
      </div>
    ),
  },
  budget: {
    title: "Budget",
    body: (
      <div>
        <div className="flex items-end gap-2">
          <div className="flex min-w-0 flex-1 gap-0.5 overflow-hidden text-[8.5px] font-medium tracking-wide uppercase">
            {["Miete & Wohnen", "Notwendige Bedürfnisse", "Versicherung", "Freizeit & Hobbys", "Diverses"].map((t, i) => (
              <span
                key={t}
                className={cn("shrink-0 rounded-t px-2 py-1.5", i === 0 ? "border-b-2 border-finly-navy text-[#c98a1b]" : "bg-[#f1f1f4] text-black/50")}
              >
                {t}
              </span>
            ))}
          </div>
          <span className="shrink-0 rounded-md bg-finly-navy px-2 py-1 text-[9.5px] font-semibold text-white">Neue Position</span>
        </div>
        <div className="mt-3 rounded-xl p-3 shadow-[0_2px_12px_rgba(11,20,101,0.08)] ring-1 ring-black/5">
          <ul className="space-y-1.5 text-[10.5px]">
            {[
              ["Miete inkl. Nebenkosten", "CHF 2'150"],
              ["Strom und Internet", "CHF 140"],
              ["Hausrat und Haftpflicht", "CHF 38"],
            ].map(([a, b]) => (
              <li key={a} className="flex justify-between border-b border-black/5 pb-1.5">
                <span className="text-black/65">{a}</span>
                <span className="font-semibold">{b}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-[10.5px] font-semibold">Budgetlimite</p>
          <span className="mt-1.5 block h-3 overflow-hidden rounded-full bg-black/10">
            <span className="fl-fill block h-full w-[62%] rounded-full bg-finly-navy" />
          </span>
          <p className="mt-1 text-center text-[9.5px] text-black/50">62 % des Budgets für Wohnen eingeplant</p>
        </div>
      </div>
    ),
  },
  vermoegen: {
    title: "Vermögen & Schulden",
    body: (
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl p-3 shadow-[0_2px_12px_rgba(11,20,101,0.08)] ring-1 ring-black/5">
          <p className="flex items-center justify-between text-[11px] font-semibold">
            Vermögen <Plus className="h-3.5 w-3.5 text-finly-navy" />
          </p>
          <ul className="mt-2 space-y-1.5 text-[10.5px]">
            {[
              [Landmark, "Privatkonto", "CHF 18'400"],
              [PiggyBank, "Säule 3a", "CHF 42'900"],
              [TrendingUp, "Wertschriften", "CHF 26'000"],
            ].map(([I, a, b]) => {
              const C = I as typeof Cloud;
              return (
                <li key={a as string} className="flex items-center gap-2 rounded-lg bg-[#f4f5fb] px-2 py-1.5">
                  <C className="h-3.5 w-3.5 text-finly-navy" />
                  <span className="flex-1 text-black/70">{a as string}</span>
                  <span className="font-semibold">{b as string}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="rounded-xl p-3 shadow-[0_2px_12px_rgba(11,20,101,0.08)] ring-1 ring-black/5">
          <p className="flex items-center justify-between text-[11px] font-semibold">
            Schulden <Plus className="h-3.5 w-3.5 text-finly-navy" />
          </p>
          <ul className="mt-2 space-y-1.5 text-[10.5px]">
            <li className="flex items-center gap-2 rounded-lg bg-[#f4f5fb] px-2 py-1.5">
              <Car className="h-3.5 w-3.5 text-finly-navy" />
              <span className="flex-1 text-black/70">Leasing Auto</span>
              <span className="font-semibold">{"CHF 9'800"}</span>
            </li>
          </ul>
          <p className="mt-3 flex justify-between rounded-lg bg-finly-gold/20 px-2 py-1.5 text-[10.5px] font-semibold">
            Nettovermögen <span>{"CHF 77'500"}</span>
          </p>
        </div>
      </div>
    ),
  },
  versicherungen: {
    title: "Sach- und Vermögensversicherung",
    body: (
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <IllustrationCard icon={House} label="Hausratversicherung" on row />
        <IllustrationCard icon={Umbrella} label="Privathaftpflicht" on row />
        <IllustrationCard icon={Scale} label="Rechtsschutzversicherung" row />
        <IllustrationCard icon={Car} label="Autoversicherung" on row />
      </div>
    ),
  },
  gesundheit: {
    title: "Gesundheitsvorsorge",
    body: (
      <div>
        <Stepper items={[[ClipboardCheck, "Status"], [House, "Personalisierung"]]} active={0} />
        <p className="mt-4 text-[11px] font-semibold">Bestehende Deckung</p>
        <div className="mt-2.5 space-y-2.5 sm:w-3/4">
          <Field label="Grundversicherung KVG" value="Hausarztmodell, Franchise CHF 2'500" />
          <Field label="Zusatzversicherung VVG" value="Spital halbprivat, Alternativmedizin" />
          <div className="flex items-center gap-3">
            <Field label="seit" value="01.01.2021" className="w-28" />
            <CalendarDays className="h-4 w-4 text-finly-gold" />
          </div>
          <Check label="Prüfungswunsch" on />
        </div>
      </div>
    ),
  },
  erwerbsausfall: {
    title: "Einkommensabsicherung",
    badge: "Lea Baumann",
    body: (
      <div>
        <p className="flex items-center gap-2 rounded-lg bg-[#f1f1f4] px-2.5 py-2 text-[9.5px] text-black/70">
          <Info className="h-3.5 w-3.5 shrink-0" /> Alle Berechnungen für eine Vollinvalidität: 80 % Lohn = Erhalt des gewohnten Lebensstandards
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-[11px] font-semibold">Deckungsdaten</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <Field label="Wunschwert" value="CHF 5'800" />
              <Field label="Wert prozentual" value="80 %" />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-[10.5px] text-black/70">
              Deckungsbedarf <Radio label="kurzfristig" on /> <Radio label="langfristig" />
            </div>
            <div className="mt-3 flex items-center gap-2 text-[10.5px] text-black/70">
              Deckung
              <span className="relative h-1 flex-1 rounded-full bg-black/15">
                <span className="absolute top-1/2 left-[35%] h-3 w-3 -translate-y-1/2 rounded-full bg-finly-gold ring-2 ring-white" />
              </span>
              Preis
            </div>
          </div>
          <div>
            <p className="text-[11px] font-semibold">Bestehende Deckung</p>
            <Field label="Auswahl" value="Pensionskasse und UVG" className="mt-2.5" />
            <Field label="seit" value="01.04.2019" className="mt-2.5" />
            <div className="mt-2.5">
              <Check label="Prüfungswunsch" on />
            </div>
          </div>
        </div>
      </div>
    ),
  },
  kinder: {
    title: "Kindervorsorge",
    body: (
      <div>
        <div className="flex gap-1.5 text-[10px]">
          <span className="rounded-full bg-finly-navy px-2.5 py-1 font-semibold text-white">Mia, 4</span>
          <span className="rounded-full bg-[#f1f1f4] px-2.5 py-1 text-black/60">Noah, 1</span>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl p-3 shadow-[0_2px_12px_rgba(11,20,101,0.08)] ring-1 ring-black/5">
            <p className="text-[11px] font-semibold">Bestehende Deckung</p>
            <Field label="Krankenkasse" value="Grundversicherung + Zusatz" className="mt-2.5" />
            <div className="mt-2.5">
              <Check label="Prüfungswunsch" />
            </div>
          </div>
          <div className="rounded-xl p-3 shadow-[0_2px_12px_rgba(11,20,101,0.08)] ring-1 ring-black/5">
            <p className="text-[11px] font-semibold">Sparziel</p>
            <Field label="Sparbetrag pro Monat" value="CHF 100" className="mt-2.5" />
            <Field label="Ziel" value="Ausbildung ab 18" className="mt-2.5" />
          </div>
        </div>
      </div>
    ),
  },
  checkliste: {
    title: "Checkliste",
    body: (
      <div className="pt-2 sm:px-4">
        <p className="text-[11px] font-semibold text-[#c98a1b]">ToDo-Liste:</p>
        <ul className="mt-2 space-y-1.5 text-[10.5px]">
          {[
            ["Offerte Erwerbsausfall einholen", true],
            ["Säule 3a: Einzahlung bis Ende Jahr", false],
            ["Zahnversicherung für Mia prüfen", false],
          ].map(([t, done]) => (
            <li key={t as string} className="flex items-center gap-2 rounded-lg bg-[#f4f5fb] px-2.5 py-1.5">
              <span className={cn("h-3 w-3 rounded-[3px] border", done ? "border-finly-navy bg-finly-navy" : "border-black/30")} />
              <span className={cn("flex-1", done && "text-black/40 line-through")}>{t as string}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-lg border border-finly-gold py-1.5 text-center text-[10.5px]">Aufgabe hinzufügen</p>
        <p className="mt-2 text-[9.5px] text-black/45">Die Punkte landen als Aufgaben im Kundendossier.</p>
      </div>
    ),
  },
};

/**
 * The analysis window plus clickable step bubbles. `start` is the screen shown first.
 * `id` keeps several explorers on one page apart.
 */
export function AnalysisExplorer({ start = "versicherungen", id = "as" }: { start?: StepKey; id?: string }) {
  return (
    <div className="fl-explorer">
      {screens.map((s, i) => (
        <input
          key={s.key}
          type="radio"
          name={`${id}-step`}
          id={`${id}-${s.key}`}
          defaultChecked={s.key === start}
          className="sr-only"
          data-step={s.key}
          aria-label={`Vorschau Schritt ${i + 1}: ${analysisSteps[i]}`}
        />
      ))}
      <div aria-hidden="true">
        {screens.map((s, i) => (
          <div key={s.key} data-panel={s.key}>
            <Window index={i} title={panels[s.key].title} badge={panels[s.key].badge}>
              {panels[s.key].body}
            </Window>
          </div>
        ))}
      </div>
      <p className="mt-4 mb-2 text-xs font-medium text-brand-ink/50">Klick auf einen Schritt für eine andere Vorschau:</p>
      <ol className="flex flex-wrap gap-1.5">
        {screens.map((s, i) => (
          <li key={s.key}>
            <label
              htmlFor={`${id}-${s.key}`}
              data-chip={s.key}
              className="block cursor-pointer rounded-full bg-finly-navy px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-finly-navy/80"
            >
              {i + 1}. {analysisSteps[i]}
            </label>
          </li>
        ))}
      </ol>
    </div>
  );
}
