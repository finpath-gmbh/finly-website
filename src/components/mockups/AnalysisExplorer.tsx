import type { ReactNode } from "react";
import {
  Armchair, Baby, Check, FileText, Globe, GraduationCap, HeartPulse, House, Leaf, Mail, Mountain, PiggyBank, Plane,
  ShieldCheck, TrendingUp, UserRound,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { analysisSteps } from "./FinlyUI";

/*
 * Clickable preview of the Finly needs analysis. The step bubbles below the window switch the screen.
 * Pure HTML + CSS (radio inputs and :has in globals.css), so it works without JavaScript.
 * All numbers and names are made-up sample data.
 */

type StepKey =
  | "erwartungen" | "personalien" | "ziele" | "budget" | "vermoegen" | "versicherungen" | "gesundheit"
  | "erwerbsausfall" | "kinder" | "anlagen" | "mandat" | "checkliste" | "empfehlungen" | "abschluss";

/** Index in analysisSteps for each step that has its own screen. */
const screens: { key: StepKey; index: number }[] = [
  { key: "erwartungen", index: 0 },
  { key: "personalien", index: 1 },
  { key: "ziele", index: 2 },
  { key: "budget", index: 3 },
  { key: "vermoegen", index: 4 },
  { key: "versicherungen", index: 5 },
  { key: "gesundheit", index: 6 },
  { key: "erwerbsausfall", index: 7 },
  { key: "kinder", index: 8 },
  { key: "anlagen", index: 9 },
  { key: "mandat", index: 10 },
  { key: "checkliste", index: 11 },
  { key: "empfehlungen", index: 12 },
  { key: "abschluss", index: 13 },
];

const keyForIndex = new Map(screens.map((s) => [s.index, s.key]));

function Window({ index, title, children }: { index: number; title: string; children: ReactNode }) {
  return (
    <div className="fl-window font-sans">
      <div className="flex">
        <ol className="w-44 shrink-0 space-y-px border-r border-finly-navy/10 py-3 max-sm:hidden">
          {analysisSteps.map((step, i) => (
            <li
              key={step}
              className={cn(
                "flex items-center gap-1.5 border-l-[3px] py-1 pl-3 text-[10.5px] font-medium",
                i === index
                  ? "border-finly-navy bg-finly-lilac/70 text-finly-navy"
                  : i < index
                    ? "border-transparent text-finly-navy/80"
                    : "border-transparent text-finly-navy/45",
              )}
            >
              {i < index && <Check className="h-3 w-3 text-emerald-600" />}
              {step}
            </li>
          ))}
        </ol>
        <div className="min-w-0 flex-1 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold text-black">{title}</p>
            <span className="text-[10px] font-medium text-finly-navy/50">
              Schritt {index + 1} / {analysisSteps.length}
            </span>
          </div>
          <div className="mt-3 min-h-[250px]">{children}</div>
          <div className="mt-3 flex justify-end">
            <span className="rounded-full bg-finly-navy px-4 py-1.5 text-[11px] font-semibold text-white">Weiter →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Box({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl bg-white p-3 shadow-[0_2px_12px_rgba(11,20,101,0.08)] ring-1 ring-black/5", className)}>
      {title && <p className="mb-2 border-b border-black/10 pb-1.5 text-[12px] font-semibold text-black">{title}</p>}
      {children}
    </div>
  );
}

function Pill({ tone, children }: { tone: "ok" | "check" | "gap" | "navy"; children: ReactNode }) {
  const tones = {
    ok: "bg-[#d5f3e3] text-[#1f7a4c]",
    check: "bg-[#fdeccb] text-[#9a6a07]",
    gap: "bg-[#fbd5d5] text-[#a12a2a]",
    navy: "bg-finly-lilac text-finly-navy",
  };
  return <span className={cn("rounded px-1.5 py-0.5 text-[9px] font-semibold tracking-wide uppercase", tones[tone])}>{children}</span>;
}

function Bar({ label, value, amount, tone = "navy" }: { label: string; value: number; amount: string; tone?: "navy" | "gold" }) {
  return (
    <li className="grid grid-cols-[86px_1fr_44px] items-center gap-2 text-[10.5px]">
      <span className="text-black/60">{label}</span>
      <span className="h-2.5 overflow-hidden rounded-full bg-finly-lilac/50">
        <span className={cn("fl-fill block h-full rounded-full", tone === "gold" ? "bg-finly-gold" : "bg-finly-navy")} style={{ width: `${value}%` }} />
      </span>
      <span className="text-right font-semibold">{amount}</span>
    </li>
  );
}

const panels: Record<StepKey, { title: string; body: ReactNode }> = {
  erwartungen: {
    title: "Erwartungen",
    body: (
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {[
          [Plane, "Geld für Reisen und Hobbys", true],
          [TrendingUp, "Höheres Einkommen", false],
          [PiggyBank, "Steuern optimieren", false],
          [Armchair, "Für den Ruhestand vorsorgen", true],
          [ShieldCheck, "Einkommen absichern", true],
          [House, "Wohneigentum erwerben", false],
        ].map(([IconC, label, on]) => {
          const I = IconC as typeof Plane;
          return (
            <div
              key={label as string}
              className={cn(
                "flex flex-col items-center gap-2 rounded-lg border px-2 pt-4 pb-3 text-center",
                on ? "border-finly-gold bg-finly-gold" : "border-black/10 bg-white",
              )}
            >
              <I className="h-6 w-6" strokeWidth={1.4} />
              <span className="text-[10px] leading-tight font-medium">{label as string}</span>
            </div>
          );
        })}
      </div>
    ),
  },
  personalien: {
    title: "Personalien",
    body: (
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          ["Lea Baumann", "Kundin", "34 Jahre · verheiratet", "Angestellt · 100 %"],
          ["Marco Baumann", "Partner", "36 Jahre · verheiratet", "Selbständig · 80 %"],
        ].map(([name, role, age, job]) => (
          <Box key={name}>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-finly-lilac text-finly-navy">
                <UserRound className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[12px] font-semibold">{name}</span>
                <span className="block text-[10px] text-black/50">{role}</span>
              </span>
            </div>
            <dl className="mt-3 space-y-1.5 text-[10.5px]">
              <div className="flex justify-between"><dt className="text-black/55">Alter</dt><dd className="font-medium">{age}</dd></div>
              <div className="flex justify-between"><dt className="text-black/55">Erwerb</dt><dd className="font-medium">{job}</dd></div>
              <div className="flex justify-between"><dt className="text-black/55">Wohnort</dt><dd className="font-medium">8000 Musterstadt</dd></div>
            </dl>
          </Box>
        ))}
        <p className="text-[10px] text-finly-navy sm:col-span-2">Haushalt mit 1 Kind · Daten landen direkt im Kundendossier</p>
      </div>
    ),
  },
  ziele: {
    title: "Ziele & Wünsche",
    body: (
      <ul className="space-y-2">
        {[
          ["Eigenheim kaufen", "in 5 Jahren", "CHF 120’000 Eigenkapital", 35],
          ["Frühpensionierung", "mit 62", "Lücke prüfen", 20],
          ["Ausbildung Kind", "in 16 Jahren", "CHF 40’000", 10],
          ["Weltreise", "in 3 Jahren", "CHF 15’000", 60],
        ].map(([goal, when, amount, progress]) => (
          <li key={goal as string} className="rounded-lg border border-black/10 px-3 py-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold">{goal}</span>
              <span className="text-black/50">{when}</span>
            </div>
            <div className="mt-1.5 grid grid-cols-[1fr_auto] items-center gap-2 text-[10px]">
              <span className="h-2 overflow-hidden rounded-full bg-finly-lilac/50">
                <span className="fl-fill block h-full rounded-full bg-finly-gold" style={{ width: `${progress}%` }} />
              </span>
              <span className="text-black/60">{amount}</span>
            </div>
          </li>
        ))}
      </ul>
    ),
  },
  gesundheit: {
    title: "Gesundheitsvorsorge",
    body: (
      <div className="grid gap-3 sm:grid-cols-2">
        <Box title="Grundversicherung">
          <dl className="space-y-1.5 text-[10.5px]">
            <div className="flex justify-between"><dt className="text-black/55">Modell</dt><dd className="font-medium">Hausarzt</dd></div>
            <div className="flex justify-between"><dt className="text-black/55">Franchise</dt><dd className="font-medium">CHF 2’500</dd></div>
            <div className="flex justify-between"><dt className="text-black/55">Unfall</dt><dd className="font-medium">über Arbeitgeber</dd></div>
          </dl>
          <p className="mt-3 flex items-center gap-1.5 rounded-md bg-finly-lilac/50 p-2 text-[10px] text-finly-navy">
            <HeartPulse className="h-3.5 w-3.5" /> Franchise passt zum Budget
          </p>
        </Box>
        <Box title="Zusatzversicherungen">
          <ul className="space-y-1.5 text-[10.5px]">
            {[
              ["Spital halbprivat", "ok", "Vorhanden"],
              ["Zahnversicherung", "gap", "Fehlt"],
              ["Alternativmedizin", "ok", "Vorhanden"],
              ["Reiseversicherung", "check", "Prüfen"],
            ].map(([t, tone, label]) => (
              <li key={t} className="flex items-center justify-between rounded-md bg-[#f4f5fb] px-2 py-1.5">
                {t}
                <Pill tone={tone as "ok"}>{label}</Pill>
              </li>
            ))}
          </ul>
        </Box>
      </div>
    ),
  },
  kinder: {
    title: "Kindervorsorge",
    body: (
      <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
        <Box>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-finly-gold/30 text-finly-navy">
              <Baby className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-[12px] font-semibold">Mia</span>
              <span className="block text-[10px] text-black/50">2 Jahre</span>
            </span>
          </div>
          <p className="mt-3 text-[10px] text-black/55">Kinderzulage</p>
          <p className="text-lg font-bold">CHF 215 / Mt.</p>
        </Box>
        <Box title="Vorsorge für Mia">
          <ul className="space-y-1.5 text-[10.5px]">
            {[
              [GraduationCap, "Sparplan Ausbildung", "check", "Offen"],
              [ShieldCheck, "Invalidität und Tod", "gap", "Lücke"],
              [HeartPulse, "Zusatz Spital", "ok", "Vorhanden"],
            ].map(([IconC, t, tone, label]) => {
              const I = IconC as typeof Baby;
              return (
                <li key={t as string} className="flex items-center gap-2 rounded-md bg-[#f4f5fb] px-2 py-1.5">
                  <I className="h-3.5 w-3.5 text-finly-navy" />
                  <span className="flex-1">{t as string}</span>
                  <Pill tone={tone as "ok"}>{label as string}</Pill>
                </li>
              );
            })}
          </ul>
        </Box>
      </div>
    ),
  },
  checkliste: {
    title: "Checkliste",
    body: (
      <Box title="Unterlagen und Punkte vor der Empfehlung">
        <ul className="grid gap-1.5 text-[10.5px] sm:grid-cols-2">
          {[
            ["Ausweis erfasst", true],
            ["Vorsorgeausweis Pensionskasse", true],
            ["Policen Hausrat und Auto", true],
            ["Steuererklärung Vorjahr", false],
            ["Lohnausweis", true],
            ["Mandat unterschrieben", true],
          ].map(([t, done]) => (
            <li key={t as string} className="flex items-center gap-2 rounded-md bg-[#f4f5fb] px-2 py-1.5">
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded border",
                  done ? "border-emerald-600 bg-emerald-600 text-white" : "border-black/30 bg-white",
                )}
              >
                {done && <Check className="h-3 w-3" />}
              </span>
              {t as string}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[10px] text-finly-navy">5 von 6 erledigt · Offenes wird als Aufgabe angelegt</p>
      </Box>
    ),
  },
  budget: {
    title: "Budget",
    body: (
      <div className="grid gap-3 sm:grid-cols-[1.25fr_0.75fr]">
        <Box title="Ausgaben pro Monat (CHF)">
          <ul className="space-y-2">
            <Bar label="Wohnen" value={92} amount="2’300" />
            <Bar label="Lebenshaltung" value={64} amount="1’600" />
            <Bar label="Versicherungen" value={38} amount="950" />
            <Bar label="Mobilität" value={26} amount="650" />
            <Bar label="Freizeit" value={22} amount="550" />
          </ul>
        </Box>
        <Box title="Übersicht">
          <dl className="space-y-1.5 text-[10.5px]">
            <div className="flex justify-between"><dt className="text-black/55">Einkommen netto</dt><dd className="font-semibold">8’400</dd></div>
            <div className="flex justify-between"><dt className="text-black/55">Ausgaben</dt><dd className="font-semibold">6’050</dd></div>
            <div className="flex justify-between border-t border-black/10 pt-1.5"><dt className="font-semibold">Frei verfügbar</dt><dd className="font-bold text-emerald-700">2’350</dd></div>
          </dl>
          <p className="mt-3 rounded-md bg-finly-lilac/50 p-2 text-[10px] text-finly-navy">Sparziel Ferien: CHF 400 pro Monat möglich</p>
        </Box>
      </div>
    ),
  },
  vermoegen: {
    title: "Vermögen & Schulden",
    body: (
      <div className="grid gap-3 sm:grid-cols-2">
        <Box title="Vermögen (CHF)">
          <ul className="space-y-2">
            <Bar label="Konten" value={40} amount="24’000" tone="gold" />
            <Bar label="Säule 3a" value={70} amount="42’000" tone="gold" />
            <Bar label="Wertschriften" value={30} amount="18’500" tone="gold" />
            <Bar label="Pensionskasse" value={95} amount="96’000" tone="gold" />
          </ul>
        </Box>
        <Box title="Schulden (CHF)">
          <ul className="space-y-2">
            <Bar label="Leasing Auto" value={25} amount="11’200" />
          </ul>
          <p className="mt-4 text-[10px] text-black/55">Nettovermögen</p>
          <p className="text-xl font-bold text-black">169’300</p>
        </Box>
      </div>
    ),
  },
  versicherungen: {
    title: "Versicherungen",
    body: (
      <Box>
        <table className="w-full text-left text-[10.5px]">
          <thead>
            <tr className="border-b border-black/10 text-black/50">
              <th className="py-1.5 font-medium">Sparte</th>
              <th className="py-1.5 font-medium">Anbieter</th>
              <th className="py-1.5 font-medium">Prämie / Jahr</th>
              <th className="py-1.5 font-medium">Beurteilung</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {[
              ["Krankenkasse KVG", "Versicherer A", "4’944", <Pill key="a" tone="check">Prüfen</Pill>],
              ["Zusatz VVG", "Versicherer A", "1’020", <Pill key="b" tone="ok">Passt</Pill>],
              ["Hausrat & Haftpflicht", "Versicherer B", "386", <Pill key="c" tone="ok">Passt</Pill>],
              ["Motorfahrzeug", "Versicherer C", "1’142", <Pill key="d" tone="check">Ausschreiben</Pill>],
              ["Rechtsschutz", "–", "–", <Pill key="e" tone="gap">Lücke</Pill>],
            ].map(([a, b, c, d]) => (
              <tr key={a as string}>
                <td className="py-2 font-medium">{a}</td>
                <td className="py-2 text-black/60">{b}</td>
                <td className="py-2">{c}</td>
                <td className="py-2">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-[10px] text-finly-navy">Policen werden direkt aus dem Kundendossier übernommen.</p>
      </Box>
    ),
  },
  erwerbsausfall: {
    title: "Erwerbsausfall",
    body: (
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          ["Krankheit", 58],
          ["Unfall", 82],
        ].map(([label, covered]) => (
          <Box key={label as string} title={`Bei ${label}`}>
            <div className="flex h-28 items-end gap-3 px-3">
              <div className="flex flex-1 flex-col items-center gap-1">
                <span className="w-full rounded-t bg-finly-navy" style={{ height: "100px" }} />
                <span className="text-[9px] text-black/55">Bedarf</span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-1">
                <span className="relative w-full overflow-hidden rounded-t" style={{ height: "100px" }}>
                  <span className="absolute inset-x-0 bottom-0 bg-finly-gold" style={{ height: `${covered}%` }} />
                  <span
                    className="absolute inset-x-0 top-0 bg-[repeating-linear-gradient(135deg,#f0868b_0_4px,#f8c9cb_4px_8px)]"
                    style={{ height: `${100 - (covered as number)}%` }}
                  />
                </span>
                <span className="text-[9px] text-black/55">Gedeckt</span>
              </div>
            </div>
            <p className="mt-2 text-center text-[10px] font-semibold text-[#c2424a]">Lücke {100 - (covered as number)} %</p>
          </Box>
        ))}
      </div>
    ),
  },
  anlagen: {
    title: "Anlagen · Anlegerprofil",
    body: (
      <div className="grid gap-3 sm:grid-cols-2">
        <Box title="Gewinn und Risiko">
          <div className="relative mt-3 h-2 rounded-full bg-linear-to-r from-[#d5f3e3] via-finly-gold to-[#f0868b]">
            <span className="absolute top-1/2 left-[45%] h-4 w-4 -translate-y-1/2 rounded-full border-2 border-white bg-finly-navy shadow" />
          </div>
          <div className="mt-1.5 flex justify-between text-[9px] text-black/50">
            <span>Sicherheit</span>
            <span>Ausgewogen</span>
            <span>Rendite</span>
          </div>
          <p className="mt-4 text-[10.5px] text-black/60">Kenntnisse</p>
          <div className="mt-1 flex gap-1">
            {["Keine", "Grundlagen", "Erfahren"].map((k, i) => (
              <span key={k} className={cn("rounded px-2 py-1 text-[10px] font-medium", i === 1 ? "bg-finly-navy text-white" : "bg-finly-lilac/50 text-finly-navy")}>
                {k}
              </span>
            ))}
          </div>
        </Box>
        <Box title="Präferenzen">
          <div className="grid grid-cols-3 gap-2">
            {[
              [Mountain, "Schweiz", true],
              [Globe, "Global", true],
              [Leaf, "Nachhaltig", false],
            ].map(([IconC, label, on]) => {
              const I = IconC as typeof Globe;
              return (
                <div
                  key={label as string}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-lg border py-3 text-[10px] font-medium",
                    on ? "border-finly-gold bg-finly-gold" : "border-black/10",
                  )}
                >
                  <I className="h-5 w-5" strokeWidth={1.5} />
                  {label as string}
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[10px] text-black/55">Anlagehorizont: über 10 Jahre</p>
        </Box>
      </div>
    ),
  },
  mandat: {
    title: "Mandat",
    body: (
      <div className="grid gap-3 sm:grid-cols-[1fr_0.9fr]">
        <Box title="Maklermandat">
          <ul className="space-y-1.5 text-[10.5px]">
            {["Versicherer A", "Versicherer B", "Versicherer C"].map((v, i) => (
              <li key={v} className="flex items-center justify-between rounded-md bg-[#f4f5fb] px-2 py-1.5">
                {v}
                <Pill tone={i < 2 ? "ok" : "check"}>{i < 2 ? "Einwilligung" : "Offen"}</Pill>
              </li>
            ))}
          </ul>
        </Box>
        <Box title="Unterschrift Kundin">
          <svg viewBox="0 0 200 60" className="h-16 w-full text-finly-navy">
            <path d="M6 42 C 24 8, 34 52, 52 30 S 80 12, 92 36 S 120 50, 132 24 S 160 18, 194 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <p className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
            <Check className="h-3.5 w-3.5" /> Signiert · im Dossier abgelegt
          </p>
        </Box>
      </div>
    ),
  },
  empfehlungen: {
    title: "Empfehlungen",
    body: (
      <ul className="space-y-2">
        {[
          ["Rechtsschutz abschliessen", "Lücke aus Schritt 6", "gap", "Hoch"],
          ["Erwerbsausfall bei Krankheit absichern", "Lücke 42 % aus Schritt 8", "gap", "Hoch"],
          ["Motorfahrzeug ausschreiben", "3 Offerten einholen", "check", "Mittel"],
          ["Säule 3a aufstocken", "Steuern sparen, Ziel Ruhestand", "navy", "Mittel"],
        ].map(([t, why, tone, prio]) => (
          <li key={t} className="flex items-center gap-3 rounded-lg border border-black/10 px-3 py-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-finly-navy text-white">
              <Check className="h-3 w-3" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold">{t}</span>
              <span className="block text-[10px] text-black/50">{why}</span>
            </span>
            <Pill tone={tone as "gap"}>{prio}</Pill>
          </li>
        ))}
        <li className="pt-1 text-[10px] font-medium text-finly-navy">→ Aufgaben werden automatisch erstellt</li>
      </ul>
    ),
  },
  abschluss: {
    title: "Abschluss",
    body: (
      <div className="grid gap-3 sm:grid-cols-[1.1fr_0.9fr]">
        <Box title="Zusammenfassung">
          <ul className="space-y-1.5 text-[10.5px]">
            {["14 Schritte erfasst", "4 Empfehlungen", "Mandat signiert", "3 Aufgaben erstellt"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-emerald-600" /> {t}
              </li>
            ))}
          </ul>
        </Box>
        <Box title="Nächste Schritte">
          <ul className="space-y-1.5 text-[10.5px]">
            <li className="flex items-center gap-2 rounded-md bg-[#f4f5fb] px-2 py-1.5">
              <FileText className="h-3.5 w-3.5 text-finly-navy" /> Bericht als PDF ablegen
            </li>
            <li className="flex items-center gap-2 rounded-md bg-[#f4f5fb] px-2 py-1.5">
              <Mail className="h-3.5 w-3.5 text-finly-navy" /> Zusammenfassung an Kundin
            </li>
          </ul>
          <p className="mt-3 rounded-md bg-finly-gold/20 p-2 text-center text-[11px] font-semibold text-black">Analyse abgeschlossen</p>
        </Box>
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
      {screens.map((s) => (
        <input
          key={s.key}
          type="radio"
          name={`${id}-step`}
          id={`${id}-${s.key}`}
          defaultChecked={s.key === start}
          className="sr-only"
          data-step={s.key}
          aria-label={`Vorschau Schritt ${s.index + 1}: ${analysisSteps[s.index]}`}
        />
      ))}
      <div aria-hidden="true">
        {screens.map((s) => (
          <div key={s.key} data-panel={s.key}>
            <Window index={s.index} title={panels[s.key].title}>
              {panels[s.key].body}
            </Window>
          </div>
        ))}
      </div>
      <p className="mt-4 mb-2 text-xs font-medium text-brand-ink/50">Klick auf einen Schritt für eine andere Vorschau:</p>
      <ol className="flex flex-wrap gap-1.5">
        {analysisSteps.map((step, i) => {
          const key = keyForIndex.get(i);
          const label = `${i + 1}. ${step}`;
          return (
            <li key={step}>
              {key ? (
                <label
                  htmlFor={`${id}-${key}`}
                  data-chip={key}
                  className="block cursor-pointer rounded-full bg-finly-navy px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-finly-navy/80"
                >
                  {label}
                </label>
              ) : (
                <span className="block rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-finly-navy/45 ring-1 ring-finly-navy/15">
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
