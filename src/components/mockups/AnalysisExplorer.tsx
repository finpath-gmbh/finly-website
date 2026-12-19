import type { CSSProperties, ReactNode } from "react";
import {
  ArrowDownRight, Baby, CalendarDays, CircleCheck, ClipboardCheck, ClipboardList, Cloud, CreditCard, Files, Info,
  Landmark, MessageSquareMore, Plane, PiggyBank, Plus, Armchair, ShieldCheck, House, TrendingUp, UserRound, Briefcase,
  NotebookPen, HousePlus, Scale, Car, Umbrella, MousePointer2, Play,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { analysisSteps } from "./FinlyUI";

/*
 * Clickable preview of the Finly needs analysis, built like the real screen in app.finpath.ch:
 * icon rail on the left, title with note button, content, "Weiter" bottom right, progress bar at the bottom.
 * By default it plays like a screen recording: each step is filled in field by field, then "Weiter"
 * is clicked and the next step follows. The step bubbles below stop the recording and show one step.
 * Pure HTML + CSS (radio inputs, :has and the fl-n10 sequence in globals.css), no JavaScript.
 * All names and numbers are made-up sample data.
 */

/** Marks an element that gets "typed in" during the recording; f is its order within the step. */
function fill(f?: number) {
  return f === undefined ? {} : { "data-fill": "", style: { "--f": f } as CSSProperties };
}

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

function Window({
  index, title, badge, children, progress, nextId,
}: { index: number; title: string; badge?: string; children: ReactNode; progress: number; nextId: string }) {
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
              <label
                htmlFor={nextId}
                className="relative cursor-pointer rounded-full bg-finly-navy px-4 py-1.5 text-[11px] font-semibold text-white hover:bg-finly-navy/85"
              >
                Weiter →
                <MousePointer2 data-next="" className="absolute top-3 left-1/2 h-5 w-5 fill-white text-black opacity-0" />
              </label>
            </div>
          </div>
          <span className="block h-1.5 bg-finly-lilac/60">
            <span className="block h-full bg-finly-navy" style={{ width: `${progress * 100}%` }} />
          </span>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, className, f }: { label: string; value?: string; className?: string; f?: number }) {
  return (
    <span className={cn("relative block rounded-md border border-black/15 px-2 pt-2.5 pb-1 text-[10.5px]", className)}>
      <span className="absolute -top-1.5 left-1.5 bg-white px-0.5 text-[8.5px] text-black/45">{label}</span>
      <span {...fill(f)} className={cn("block truncate", value ? "text-black" : "text-black/30")}>{value ?? "–"}</span>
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

function Check({ label, on, f }: { label: string; on?: boolean; f?: number }) {
  return (
    <span className="flex items-center gap-1.5 text-[10.5px] text-black/75">
      <span className="relative h-3 w-3 rounded-[3px] border border-black/30">
        {on && <span {...fill(f)} className="absolute -inset-px rounded-[3px] bg-finly-navy" />}
      </span>
      {label}
    </span>
  );
}

function Radio({ label, on, f }: { label: string; on?: boolean; f?: number }) {
  return (
    <span className="flex items-center gap-1.5 text-[10.5px] text-black/75">
      <span className="relative h-3 w-3 rounded-full border-2 border-finly-gold">
        {on && <span {...fill(f)} className="absolute inset-0 rounded-full bg-finly-gold" />}
      </span>
      {label}
    </span>
  );
}

function IllustrationCard({
  icon: I, label, on, row, f,
}: { icon: typeof Cloud; label: string; on?: boolean; row?: boolean; f?: number }) {
  return (
    <div
      className={cn(
        "relative flex items-center gap-2 rounded-xl border border-black/12 bg-white px-2 py-3",
        row ? "flex-row" : "flex-col text-center",
      )}
    >
      {on && <span {...fill(f)} className="absolute -inset-px rounded-xl border border-finly-gold bg-finly-gold/15" />}
      <span className="relative flex h-10 w-12 shrink-0 items-center justify-center rounded-lg bg-[#f4f5fb]">
        <I className="h-6 w-6 text-finly-navy" strokeWidth={1.3} />
      </span>
      <span className={cn("relative text-[10px] leading-tight font-medium", row && "uppercase tracking-wide")}>{label}</span>
      <CircleCheck className="absolute top-1.5 right-1.5 h-4 w-4 text-black/30" />
      {on && (
        <span {...fill(f)} className="absolute top-1.5 right-1.5">
          <CircleCheck className="h-4 w-4 text-finly-gold" />
        </span>
      )}
    </div>
  );
}

const panels: Record<StepKey, { title: string; badge?: string; body: ReactNode }> = {
  erwartungen: {
    title: "Erwartungen",
    body: (
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        <IllustrationCard icon={Plane} label="Geld für Urlaub, Hobbys etc." on f={0} />
        <IllustrationCard icon={TrendingUp} label="Höheres Einkommen" />
        <IllustrationCard icon={PiggyBank} label="Steuern optimieren" on f={1} />
        <IllustrationCard icon={Armchair} label="Für den Ruhestand vorsorgen" on f={2} />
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
        <Field label="Bevorzugte Sprache für die Kommunikation" value="Deutsch" f={0} className="mt-2.5 sm:w-2/3" />
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <Field label="Vorname *" value="Lea" f={1} />
          <Field label="Nachname *" value="Baumann" f={2} />
          <Field label="Geburtsdatum" value="14.03.1988" f={3} className="col-span-2 sm:col-span-1" />
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          <Radio label="Männlich" />
          <Radio label="Weiblich" on f={4} />
          <Check label="Divers" />
        </div>
        <p className="mt-3 text-[11px] font-semibold">Zivilstand</p>
        <Field label="Zivilstand" value="Verheiratet" f={5} className="mt-2 w-1/2 sm:w-1/3" />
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
            ].map(([pillar, name, parts], k) => (
              <div key={pillar as string} {...fill(k)} className="space-y-1.5">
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
          <span className="h-0.5 flex-1 bg-black/15"><span {...fill(3)} className="block h-full w-1/4 bg-finly-navy" /></span>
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
            ].map(([a, b], k) => (
              <li key={a} {...fill(k)} className="flex justify-between border-b border-black/5 pb-1.5">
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
            ].map(([I, a, b], k) => {
              const C = I as typeof Cloud;
              return (
                <li key={a as string} {...fill(k)} className="flex items-center gap-2 rounded-lg bg-[#f4f5fb] px-2 py-1.5">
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
            <li {...fill(3)} className="flex items-center gap-2 rounded-lg bg-[#f4f5fb] px-2 py-1.5">
              <Car className="h-3.5 w-3.5 text-finly-navy" />
              <span className="flex-1 text-black/70">Leasing Auto</span>
              <span className="font-semibold">{"CHF 9'800"}</span>
            </li>
          </ul>
          <p {...fill(4)} className="mt-3 flex justify-between rounded-lg bg-finly-gold/20 px-2 py-1.5 text-[10.5px] font-semibold">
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
        <IllustrationCard icon={House} label="Hausratversicherung" on row f={0} />
        <IllustrationCard icon={Umbrella} label="Privathaftpflicht" on row f={1} />
        <IllustrationCard icon={Scale} label="Rechtsschutzversicherung" row />
        <IllustrationCard icon={Car} label="Autoversicherung" on row f={2} />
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
          <Field label="Grundversicherung KVG" value={"Hausarztmodell, Franchise CHF 2'500"} f={0} />
          <Field label="Zusatzversicherung VVG" value="Spital halbprivat, Alternativmedizin" f={1} />
          <div className="flex items-center gap-3">
            <Field label="seit" value="01.01.2021" f={2} className="w-28" />
            <CalendarDays className="h-4 w-4 text-finly-gold" />
          </div>
          <Check label="Prüfungswunsch" on f={3} />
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
              <Field label="Wunschwert" value="CHF 5'200" f={0} />
              <Field label="Wert prozentual" value="80 %" f={1} />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-[10.5px] text-black/70">
              Deckungsbedarf <Radio label="kurzfristig" on f={2} /> <Radio label="langfristig" />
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
            <Field label="Auswahl" value="Pensionskasse und UVG" f={3} className="mt-2.5" />
            <Field label="seit" value="01.04.2019" f={4} className="mt-2.5" />
            <div className="mt-2.5">
              <Check label="Prüfungswunsch" on f={5} />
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
            <Field label="Krankenkasse" value="Grundversicherung + Zusatz" f={0} className="mt-2.5" />
            <div className="mt-2.5">
              <Check label="Prüfungswunsch" />
            </div>
          </div>
          <div className="rounded-xl p-3 shadow-[0_2px_12px_rgba(11,20,101,0.08)] ring-1 ring-black/5">
            <p className="text-[11px] font-semibold">Sparziel</p>
            <Field label="Sparbetrag pro Monat" value="CHF 100" f={1} className="mt-2.5" />
            <Field label="Ziel" value="Ausbildung ab 18" f={2} className="mt-2.5" />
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
          ].map(([t, done], k) => (
            <li key={t as string} {...fill(k)} className="flex items-center gap-2 rounded-lg bg-[#f4f5fb] px-2.5 py-1.5">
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

/** Further pages of a step (the real tool has sub-pages, e.g. Personalien: Persona, Stammdaten, Erwerbstätigkeit). */
const subPages: Partial<Record<StepKey, { key: string; title: string; body: ReactNode }[]>> = {
  personalien: [
    {
      key: "stammdaten",
      title: "Personalien",
      body: (
        <div>
          <Stepper items={[[UserRound, "Persona"], [ClipboardList, "Stammdaten"], [Briefcase, "Erwerbstätigkeit"]]} active={1} />
          <p className="mt-4 text-[11px] font-semibold">Adresse und Kontakt</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Field label="Strasse und Nr." value="Musterweg 5" f={0} className="col-span-2" />
            <Field label="PLZ und Ort" value="8000 Zürich" f={1} className="col-span-2 sm:col-span-1" />
            <Field label="Nationalität" value="Schweiz" f={2} />
            <Field label="Telefon" value="079 000 00 00" f={3} />
            <Field label="E-Mail" value="lea@beispiel.ch" f={4} className="col-span-2 sm:col-span-1" />
          </div>
          <p className="mt-3 text-[11px] font-semibold">Wohnsituation</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Radio label="Miete" on f={5} />
            <Radio label="Eigentum" />
          </div>
        </div>
      ),
    },
    {
      key: "erwerb",
      title: "Personalien",
      body: (
        <div>
          <Stepper items={[[UserRound, "Persona"], [ClipboardList, "Stammdaten"], [Briefcase, "Erwerbstätigkeit"]]} active={2} />
          <p className="mt-4 text-[11px] font-semibold">Erwerbstätigkeit</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Radio label="Angestellt" on f={0} />
            <Radio label="Selbstständig" />
            <Radio label="Nicht erwerbstätig" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Field label="Beruf" value="Pflegefachfrau" f={1} />
            <Field label="Arbeitgeber" value="Spital Beispiel AG" f={2} />
            <Field label="Pensum" value="80 %" f={3} />
            <Field label="Bruttolohn pro Jahr" value="CHF 78'000" f={4} />
          </div>
          <div className="mt-3">
            <Check label="Pensionskasse vorhanden" on f={5} />
          </div>
        </div>
      ),
    },
  ],
  ziele: [
    {
      key: "erfassen",
      title: "Finanzielle Ziele, Wünsche und Änderungen",
      body: (
        <div>
          <p className="text-[11px] font-semibold">Deine Ziele</p>
          <ul className="mt-2 space-y-1.5 text-[10.5px]">
            {[
              [House, "Eigenheim", "CHF 120'000", "2032"],
              [Armchair, "Pension mit 65", "CHF 5'200 / Mt.", "2053"],
              [Plane, "Weltreise", "CHF 15'000", "2028"],
            ].map(([I, a, b, c], k) => {
              const C = I as typeof Cloud;
              return (
                <li key={a as string} {...fill(k)} className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-2 rounded-lg bg-[#f4f5fb] px-2 py-1.5">
                  <C className="h-3.5 w-3.5 text-finly-navy" />
                  <span className="text-black/70">{a as string}</span>
                  <span className="font-semibold">{b as string}</span>
                  <span className="w-9 text-right text-black/50">{c as string}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 rounded-lg border border-finly-gold py-1.5 text-center text-[10.5px]">Ziel hinzufügen</p>
          <div className="mt-3">
            <Check label="Änderungen in den nächsten 5 Jahren: Familienzuwachs" on f={3} />
          </div>
        </div>
      ),
    },
  ],
  gesundheit: [
    {
      key: "personalisierung",
      title: "Gesundheitsvorsorge",
      body: (
        <div>
          <Stepper items={[[ClipboardCheck, "Status"], [House, "Personalisierung"]]} active={1} />
          <p className="mt-4 text-[11px] font-semibold">Deine Wünsche</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-[10.5px] text-black/70">
            Franchise <Radio label="CHF 300" /> <Radio label="CHF 1'500" /> <Radio label="CHF 2'500" on f={0} />
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[10.5px] text-black/70">
            Modell <Radio label="Hausarzt" on f={1} /> <Radio label="Telmed" /> <Radio label="Standard" />
          </div>
          <p className="mt-3 text-[11px] font-semibold">Zusatzleistungen</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Check label="Zahnbehandlung" on f={2} />
            <Check label="Brillen und Linsen" on f={3} />
            <Check label="Spital halbprivat" on f={4} />
            <Check label="Alternativmedizin" />
          </div>
          <div className="mt-3 flex items-center gap-2 text-[10.5px] text-black/70">
            Deckung
            <span className="relative h-1 flex-1 rounded-full bg-black/15">
              <span {...fill(5)} className="absolute top-1/2 left-[55%] h-3 w-3 -translate-y-1/2 rounded-full bg-finly-gold ring-2 ring-white" />
            </span>
            Preis
          </div>
        </div>
      ),
    },
  ],
};

/** All pages in the order "Weiter" goes through them. */
const pages = screens.flatMap((s, step) => [
  { key: s.key as string, step, group: s.key, title: panels[s.key].title, badge: panels[s.key].badge, body: panels[s.key].body },
  ...(subPages[s.key] ?? []).map((p) => ({ ...p, key: `${s.key}-${p.key}`, step, group: s.key, badge: undefined as string | undefined })),
]);

/**
 * The analysis window plus clickable step bubbles. By default ("auto") it plays through all pages;
 * a step bubble or "Weiter" stops the recording and shows one page. `id` keeps several explorers apart.
 */
export function AnalysisExplorer({ id = "as" }: { id?: string }) {
  return (
    <div className="fl-explorer fl-n14">
      <input
        type="radio"
        name={`${id}-step`}
        id={`${id}-auto`}
        defaultChecked
        className="sr-only"
        data-step="auto"
        aria-label="Vorschau als Ablauf abspielen"
      />
      {pages.map((p, i) => (
        <input
          key={p.key}
          type="radio"
          name={`${id}-step`}
          id={`${id}-${p.key}`}
          className="sr-only"
          data-page={p.key}
          data-group={p.group}
          aria-label={`Vorschau Seite ${i + 1}: ${analysisSteps[p.step]}`}
        />
      ))}
      <div aria-hidden="true" data-panels="" className="grid grid-cols-[minmax(0,1fr)]">
        {pages.map((p, i) => (
          <div key={p.key} data-panel={p.key} className="[grid-area:1/1]" style={{ "--i": i } as CSSProperties}>
            <Window
              index={p.step}
              title={p.title}
              badge={p.badge}
              progress={(i + 1) / pages.length}
              nextId={`${id}-${pages[(i + 1) % pages.length].key}`}
            >
              {p.body}
            </Window>
          </div>
        ))}
      </div>
      <p className="mt-3 rounded-lg bg-brand-gold-soft px-3 py-2 text-xs text-brand-ink/70">
        Vereinfachte Ansicht mit Beispieldaten. Die Bedarfsanalyse in Finly erfasst über 400 Datenpunkte pro Kunde.
      </p>
      <p className="mt-3 mb-2 text-xs font-medium text-brand-ink/50">
        Die Vorschau läuft als Ablauf durch alle Schritte. Klick auf einen Schritt oder auf «Weiter», um selbst zu blättern:
      </p>
      <ol className="flex flex-wrap gap-1.5">
        <li>
          <label
            htmlFor={`${id}-auto`}
            data-chip="auto"
            className="flex cursor-pointer items-center gap-1 rounded-full bg-finly-navy px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-finly-navy/80"
          >
            <Play className="h-3 w-3" /> Ablauf abspielen
          </label>
        </li>
        {screens.map((s, i) => (
          <li key={s.key}>
            <label
              htmlFor={`${id}-${s.key}`}
              data-chip={s.key}
              className="relative block cursor-pointer rounded-full bg-finly-navy px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-finly-navy/80"
            >
              {i + 1}. {analysisSteps[i]}
              {pages.map((p, k) =>
                p.group === s.key ? (
                  <span
                    key={p.key}
                    data-glow=""
                    style={{ "--i": k } as CSSProperties}
                    className="absolute inset-0 hidden items-center rounded-full bg-brand-gold px-2.5 text-brand-ink"
                  >
                    {i + 1}. {analysisSteps[i]}
                  </span>
                ) : null,
              )}
            </label>
          </li>
        ))}
      </ol>
    </div>
  );
}
