import type { CSSProperties, ReactNode } from "react";
import {
  Armchair, Check, Copy, FileText, HeartPulse, House, Link2, Mail, MessageCircle, MousePointer2, PenLine, PiggyBank, Plane,
  Play, Share2, ShieldAlert, Smartphone, Sparkles, Star, Target, TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { FinlySideNav } from "./FinlyUI";

/*
 * Short looping walkthroughs for feature pages ("Leitvideo"), built from HTML and CSS only.
 * - Advisely and Peerly play as a sequence of screens (fl-play + fl-nN in globals.css):
 *   each screen [data-at] has --i, typed-in parts [data-fill] have --f, [data-next] is the click.
 * - The mandate flow uses the single-screen timing classes of the AI demo (fl-s1 … fl-s9).
 * Sample data only. With reduced motion the first screen is shown.
 */

export type FlowKey = "advisely" | "peerly" | "mandate";

const v = (vars: Record<string, number | string>) => vars as CSSProperties;

/** One screen of a sequence. */
function Scene({ i, children, className }: { i: number; children: ReactNode; className?: string }) {
  return (
    <div data-at="" style={v({ "--i": i })} className={cn("[grid-area:1/1]", className)}>
      {children}
    </div>
  );
}

/** A part that appears ("is typed in") during the screen; f is its order. */
function T({ f, children, className, block }: { f: number; children?: ReactNode; className?: string; block?: boolean }) {
  const Tag = block ? "div" : "span";
  return (
    <Tag data-fill="" style={v({ "--f": f })} className={className}>
      {children}
    </Tag>
  );
}

/** The cursor that clicks a button at the end of a screen. */
function NextClick() {
  return <MousePointer2 data-next="" className="absolute top-3 left-1/2 h-5 w-5 fill-white text-black opacity-0" />;
}

function Button({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-flex items-center justify-center gap-1 rounded-full px-3 py-1.5 font-semibold", className)}>
      {children}
      <NextClick />
    </span>
  );
}

function Input({ label, value, f, className }: { label: string; value: string; f: number; className?: string }) {
  return (
    <span className={cn("relative block rounded-md border border-black/15 px-2 pt-2.5 pb-1", className)}>
      <span className="absolute -top-1.5 left-1.5 bg-white px-0.5 text-[8.5px] text-black/45">{label}</span>
      <T f={f} className="block truncate">
        {value}
      </T>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Advisely: the report as the customer sees it                        */
/* ------------------------------------------------------------------ */

const adviselyBlocks: [typeof Target, string][] = [
  [Target, "Deine Ziele"],
  [TrendingUp, "Finanzplan"],
  [Armchair, "Pension"],
  [ShieldAlert, "Erwerbsunfähigkeit"],
  [HeartPulse, "Krankenkasse"],
  [PiggyBank, "Säule 3a"],
  [FileText, "Rapport"],
  [Sparkles, "Dein Mehrwert"],
];

function ReportPage({
  i, nav, title, kicker, children,
}: { i: number; nav: number; title: string; kicker: string; children: ReactNode }) {
  return (
    <Scene i={i} className="flex">
      <ol className="hidden w-36 shrink-0 space-y-0.5 border-r border-finly-navy/10 bg-[#f6f6f8] p-2 text-[9.5px] sm:block">
        {adviselyBlocks.map(([I, label], k) => (
          <li
            key={label}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-1.5 py-1",
              k === nav ? "bg-finly-navy font-semibold text-white" : k < nav ? "text-finly-navy" : "text-black/45",
            )}
          >
            <I className="h-3 w-3 shrink-0" /> <span className="truncate">{label}</span>
            {k < nav && <Check className="ml-auto h-3 w-3 shrink-0" />}
          </li>
        ))}
      </ol>
      <div className="min-w-0 flex-1 p-3.5 sm:p-4">
        <p className="text-[9px] font-semibold tracking-wide text-[#c98a1b] uppercase">{kicker}</p>
        <p className="text-[14px] font-semibold text-black">{title}</p>
        <div className="mt-2.5 text-[10px]">{children}</div>
      </div>
    </Scene>
  );
}

function AdviceNote({ f, children }: { f: number; children: ReactNode }) {
  return (
    <T block f={f} className="mt-2.5 flex gap-2 rounded-lg border-l-[3px] border-finly-gold bg-finly-gold/15 px-2.5 py-1.5">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-finly-navy text-[8px] font-semibold text-white">SK</span>
      <span>
        <span className="block text-[8.5px] font-semibold text-black/50">Empfehlung deiner Beraterin</span>
        {children}
      </span>
    </T>
  );
}

function Bar({ h, f, className }: { h: number; f: number; className: string }) {
  return (
    <T block f={f} className="flex h-full flex-col justify-end">
      <span className={cn("block rounded-t", className)} style={{ height: `${h}%` }} />
    </T>
  );
}

function AdviselyFlow() {
  return (
    <>
      {/* 1. Goals with the advisor's report */}
      <ReportPage i={0} nav={0} kicker="Beratungsbericht" title="Deine Ziele">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            [House, "Eigenheim 2032", "CHF 120'000 Eigenkapital", "erreichbar", true],
            [Armchair, "Pension mit 65", "CHF 5'200 pro Monat", "Lücke", false],
            [Plane, "Weltreise 2028", "CHF 15'000", "erreichbar", true],
          ].map(([I, t, sub, st, ok], k) => {
            const C = I as typeof Target;
            return (
              <T block f={k} key={t as string} className="rounded-lg border border-black/10 p-2">
                <C className="h-4 w-4 text-finly-navy" />
                <p className="mt-1 font-semibold">{t as string}</p>
                <p className="text-[8.5px] text-black/50">{sub as string}</p>
                <span
                  className={cn(
                    "mt-1 inline-block rounded px-1 py-0.5 text-[8px] font-semibold uppercase",
                    ok ? "bg-[#d5f3e3] text-[#1f7a4c]" : "bg-[#fde2e1] text-[#b42318]",
                  )}
                >
                  {st as string}
                </span>
              </T>
            );
          })}
        </div>
        <AdviceNote f={4}>
          Für die Pension mit 65 fehlen rund CHF 350 pro Monat. Wir schliessen die Lücke mit einer höheren Sparrate und der Säule 3a in Wertschriften.
        </AdviceNote>
      </ReportPage>

      {/* 2. Financial plan */}
      <ReportPage i={1} nav={1} kicker="Finanzplan" title="So entwickelt sich dein Vermögen">
        <T block f={0} className="flex items-center gap-1.5 rounded-lg bg-[#e8f7ec] px-2 py-1.5 font-semibold text-[#1f7a4c]">
          <Check className="h-3.5 w-3.5" /> Deine Ziele sind mit dem Plan finanzierbar
        </T>
        <div className="mt-2 flex gap-1 text-[8.5px]">
          {["Sparrate 5 %", "Sparrate 7 %", "Sparrate 10 %"].map((s, k) => (
            <span key={s} className={cn("rounded-full px-1.5 py-0.5", k === 1 ? "bg-finly-navy text-white" : "bg-[#f1f1f4] text-black/55")}>
              {s}
            </span>
          ))}
        </div>
        <div className="mt-2 grid h-24 grid-cols-10 items-end gap-1 border-b border-black/15">
          {[14, 20, 27, 33, 22, 30, 39, 48, 58, 70].map((h, k) => (
            <Bar key={k} h={h} f={1 + k * 0.4} className={k === 4 ? "bg-finly-gold" : "bg-finly-navy/80"} />
          ))}
        </div>
        <p className="mt-1 flex justify-between text-[8px] text-black/45">
          <span>2027</span>
          <span>2032: Kauf Eigenheim</span>
          <span>2045</span>
        </p>
      </ReportPage>

      {/* 2b. Financial plan: the calculation year by year */}
      <ReportPage i={2} nav={1} kicker="Finanzplan · Berechnung" title="Dein Vermögen Jahr für Jahr">
        <div className="flex flex-wrap gap-1 text-[8.5px]">
          {["Ziele", "Vermögen", "Schätzungen", "Finanzplan", "Pensionsplan"].map((t) => (
            <span key={t} className={cn("rounded-full px-1.5 py-0.5", t === "Finanzplan" ? "bg-finly-navy text-white" : "bg-[#f1f1f4] text-black/55")}>
              {t}
            </span>
          ))}
        </div>
        <table className="mt-2 w-full text-right text-[8.5px] tabular-nums">
          <thead>
            <tr className="text-[7.5px] tracking-wide text-black/50 uppercase">
              <th className="py-1 text-left font-medium">Jahr</th>
              <th className="py-1 font-medium text-[#5b63b7]">Konto</th>
              <th className="py-1 font-medium text-[#5b63b7]">Wertschriften</th>
              <th className="py-1 font-medium text-[#c98a1b]">Säule 3a</th>
              <th className="py-1 font-medium">Ausgaben</th>
              <th className="py-1 font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
          {[
            ["2027", "23'292", "33'040", "51'445", "–", "107'777"],
            ["2028", "28'208", "40'362", "60'246", "–", "128'816"],
            ["2029", "33'150", "47'976", "69'312", "–", "150'438"],
            ["2030", "38'115", "55'895", "78'649", "–", "172'659"],
            ["2031", "43'106", "64'131", "88'267", "–", "195'504"],
            ["2032", "28'121", "2'696", "68'173", "−120'000", "98'990"],
            ["2033", "33'062", "8'804", "77'476", "–", "119'342"],
          ].map(([y, a, b, c, out, tot], k) => (
              <tr key={y} {...{ "data-fill": "", style: v({ "--f": k * 0.45 }) }} className={cn("border-t border-black/5", out !== "–" && "bg-finly-gold/15 font-semibold")}>
                <td className="py-0.5 text-left">{y}</td>
                <td className="py-0.5">{a}</td>
                <td className="py-0.5">{b}</td>
                <td className="py-0.5">{c}</td>
                <td className={cn("py-0.5", out !== "–" && "text-[#b42318]")}>{out}</td>
                <td className="py-0.5 font-semibold">{tot}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <T block f={3.6} className="mt-1.5 rounded-md bg-[#f4f5fb] px-2 py-1 text-[8px] text-black/55">
          Annahmen: Sparen CHF 400 pro Monat aufs Konto (0,5 %), CHF 500 in Wertschriften (4 %), CHF 7&apos;258 pro Jahr in die
          Säule 3a (3 %). 2032 Eigenheim mit CHF 120&apos;000 Eigenkapital, davon CHF 30&apos;000 aus der Säule 3a. Beträge in CHF.
        </T>
      </ReportPage>

      {/* 3. Pension */}
      <ReportPage i={3} nav={2} kicker="Pensionsplanung" title="Deine Rente in heutigem Geldwert">
        <div className="flex items-end justify-between gap-2">
          <T f={0} className="text-[20px] leading-none font-bold text-finly-navy">
            {"CHF 4'850"}
            <span className="text-[10px] font-normal text-black/50"> / Monat</span>
          </T>
          <T f={1} className="rounded bg-[#fde2e1] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#b42318] uppercase">
            {"Ziel CHF 5'200"}
          </T>
        </div>
        <div className="mt-3 flex h-5 overflow-hidden rounded-md text-[8px] font-semibold text-white">
          <T f={2} className="flex w-[44%] items-center justify-center bg-finly-navy">AHV</T>
          <T f={2.6} className="flex w-[38%] items-center justify-center bg-[#5b63b7]">Pensionskasse</T>
          <T f={3.2} className="flex w-[11%] items-center justify-center bg-finly-gold text-black">3a</T>
          <span className="flex-1 bg-[repeating-linear-gradient(45deg,#fde2e1_0_4px,#fff_4px_8px)]" />
        </div>
        <p className="mt-1 text-[8.5px] text-black/45">Schraffiert: Lücke zum Ziel. Inflation berücksichtigt.</p>
        <AdviceNote f={4.5}>Mit CHF 300 mehr Sparrate pro Monat und der Säule 3a in Wertschriften schliesst sich die Lücke bis 65.</AdviceNote>
      </ReportPage>

      {/* 4. Disability */}
      <ReportPage i={4} nav={3} kicker="Erwerbsunfähigkeit" title="Was bleibt bei Unfall oder Krankheit?">
        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["Unfall", "Ziel erreicht", true, [[78, "bg-[#5b63b7]"], [80, "bg-[#5b63b7]"]]],
            ["Krankheit", "Deckungslücke", false, [[78, "bg-finly-gold"], [52, "bg-finly-gold"]]],
          ].map(([t, st, ok, bars], k) => (
            <div key={t as string} className="rounded-lg border border-black/10 p-2">
              <p className="flex items-center justify-between font-semibold">
                {t as string}
                <T
                  f={2 + k}
                  className={cn(
                    "rounded px-1 py-0.5 text-[8px] uppercase",
                    ok ? "bg-[#d5f3e3] text-[#1f7a4c]" : "bg-[#fde2e1] text-[#b42318]",
                  )}
                >
                  {st as string}
                </T>
              </p>
              <div className="relative mt-1.5 grid h-16 grid-cols-2 items-end gap-2 border-b border-black/15">
                <span className="absolute inset-x-0 top-[28%] border-t border-dashed border-[#e0457b]" />
                <span className="absolute top-[18%] right-0 text-[7px] text-[#e0457b]">Wunsch</span>
                {(bars as [number, string][]).map(([h, c], b) => (
                  <Bar key={b} h={h} f={k + b * 0.5} className={c} />
                ))}
              </div>
              <p className="mt-0.5 flex justify-around text-[7.5px] text-black/45">
                <span>Wartefrist</span>
                <span>Dauerleistung</span>
              </p>
            </div>
          ))}
        </div>
        <AdviceNote f={4}>Bei Krankheit fehlen nach der Wartefrist CHF 1&apos;100 pro Monat. Vorschlag: Erwerbsausfallrente prüfen.</AdviceNote>
      </ReportPage>

      {/* 5. Health insurance comparison */}
      <ReportPage i={5} nav={4} kicker="Vergleich" title="Krankenkasse: heute und Vorschlag">
        <table className="w-full text-left text-[9px]">
          <thead>
            <tr className="text-black/50">
              <th className="py-1 font-medium" />
              <th className="py-1 font-medium">Heute</th>
              <th className="py-1 font-medium text-finly-navy">Vorschlag</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Prämie pro Monat", "CHF 512", "CHF 461"],
              ["Franchise", "CHF 300", "CHF 2'500"],
              ["Modell", "Standard", "Hausarzt"],
              ["Spital", "Halbprivat", "Halbprivat"],
              ["Zahnbehandlung", "–", "75 %"],
            ].map(([a, b, c], k) => (
              <tr key={a} className="border-t border-black/5">
                <td className="py-1 text-black/60">{a}</td>
                <td className="py-1">{b}</td>
                <td className="py-1">
                  <T f={k * 0.6} className={cn("rounded px-1", b !== c && "bg-[#e8f7ec] font-semibold text-[#1f7a4c]")}>
                    {c}
                  </T>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <T block f={4} className="mt-2 flex items-center justify-between rounded-lg bg-finly-navy px-2.5 py-1.5 font-semibold text-white">
          Finanzieller Vorteil <span className="text-finly-gold">{"CHF 612 pro Jahr"}</span>
        </T>
      </ReportPage>

      {/* 6. Pillar 3a comparison */}
      <ReportPage i={6} nav={5} kicker="Vergleich" title="Säule 3a: Konto oder Wertschriften?">
        <div className="grid grid-cols-2 gap-2">
          {[
            ["3a-Konto", "1,0 %", "0,0 %", "CHF 214'300", false],
            ["3a-Wertschriften", "3,5 %", "0,5 %", "CHF 279'800", true],
          ].map(([t, r, c, end, pick], k) => (
            <T
              block
              f={k * 1.2}
              key={t as string}
              className={cn("rounded-lg border p-2", pick ? "border-finly-gold bg-finly-gold/10" : "border-black/10")}
            >
              <p className="font-semibold">{t as string}</p>
              <p className="mt-1 flex justify-between text-black/60">
                Rendite p. a. <span className="text-black">{r as string}</span>
              </p>
              <p className="flex justify-between text-black/60">
                Kosten p. a. <span className="text-black">{c as string}</span>
              </p>
              <p className="mt-1 flex justify-between border-t border-black/10 pt-1 font-semibold">
                Mit 65 <span>{end as string}</span>
              </p>
            </T>
          ))}
        </div>
        <p className="mt-1.5 text-[8px] text-black/45">Modellrechnung mit CHF 7&apos;258 pro Jahr. Keine Garantie für künftige Renditen.</p>
        <AdviceNote f={3}>Wertschriften passen zu deinem Horizont von 26 Jahren und deiner Risikobereitschaft.</AdviceNote>
      </ReportPage>

      {/* 7b. Written report on the goals */}
      <ReportPage i={7} nav={6} kicker="Rapport" title="Rapport zur Beratung vom 12.01.2027">
        <div className="space-y-1.5">
          {[
            [House, "Eigenheim 2032", "Eigenkapital reicht mit dem Plan. 3a-Bezug von CHF 30'000 vorgesehen.", "umgesetzt"],
            [Armchair, "Pension mit 65", "Lücke CHF 350 pro Monat. Sparrate erhöht, 3a in Wertschriften.", "umgesetzt"],
            [ShieldAlert, "Krankheit", "Lücke von CHF 1'100 pro Monat. Offerte Erwerbsausfallrente folgt.", "offen"],
            [HeartPulse, "Krankenkasse", "Wechsel auf Hausarztmodell und Franchise CHF 2'500 per 01.01.2028.", "umgesetzt"],
          ].map(([I, t, text, st], k) => {
            const C = I as typeof Target;
            return (
              <T block f={k * 0.8} key={t as string} className="flex items-start gap-2 rounded-lg border border-black/10 px-2 py-1.5">
                <C className="mt-0.5 h-3.5 w-3.5 shrink-0 text-finly-navy" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{t as string}</span>
                  <span className="block text-[9px] text-black/60">{text as string}</span>
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded px-1 py-0.5 text-[7.5px] font-semibold uppercase",
                    st === "offen" ? "bg-[#fdeccb] text-[#9a6a07]" : "bg-[#d5f3e3] text-[#1f7a4c]",
                  )}
                >
                  {st as string}
                </span>
              </T>
            );
          })}
        </div>
        <T block f={3.6} className="mt-2 flex items-center justify-between text-[9px] text-black/55">
          <span>Nächster Termin: Jahresgespräch Januar 2028</span>
          <span className="font-[cursive] text-[12px] text-finly-navy">S. Keller</span>
        </T>
      </ReportPage>

      {/* 7. Added value, feedback and referral */}
      <ReportPage i={8} nav={7} kicker="Zusammenfassung" title="Das bringt dir die Beratung">
        <div className="grid grid-cols-3 gap-1.5 text-center">
          {[
            ["CHF 612", "weniger Prämie pro Jahr"],
            ["CHF 1'900", "weniger Steuern pro Jahr"],
            ["0", "offene Lücken bei Unfall"],
          ].map(([a, b], k) => (
            <T block f={k * 0.6} key={b} className="rounded-lg bg-[#f4f5fb] p-1.5">
              <p className="text-[12px] font-bold text-finly-navy">{a}</p>
              <p className="text-[8px] text-black/55">{b}</p>
            </T>
          ))}
        </div>
        <T block f={2.4} className="mt-2 flex items-center justify-between rounded-lg border border-black/10 px-2 py-1.5">
          Wie zufrieden bist du?
          <span className="flex gap-0.5 text-finly-gold">
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} className="h-3 w-3 fill-current" />
            ))}
          </span>
        </T>
        <T block f={3.6} className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-finly-navy px-2.5 py-2 text-white">
          <span>Kennst du jemanden, dem das auch hilft?</span>
          <Button className="shrink-0 bg-finly-gold text-[9px] text-black">
            <Share2 className="h-3 w-3" /> Empfehlen
          </Button>
        </T>
      </ReportPage>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Peerly: the customer recommends you from the report                 */
/* ------------------------------------------------------------------ */

function DialogStep({ step, title, children }: { step: number; title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-sm rounded-xl bg-white p-3.5 shadow-[0_10px_40px_rgba(11,20,101,0.18)] ring-1 ring-black/5">
      <p className="flex items-center gap-1.5 text-[8.5px] font-semibold text-black/45 uppercase">
        {[1, 2, 3].map((s) => (
          <span key={s} className={cn("h-1 w-6 rounded-full", s <= step ? "bg-finly-navy" : "bg-black/10")} />
        ))}
        <span className="ml-1">Schritt {step} von 3</span>
      </p>
      <p className="mt-1.5 text-[13px] font-semibold">{title}</p>
      <div className="mt-2.5 text-[10px]">{children}</div>
    </div>
  );
}

function PeerlyFlow() {
  return (
    <>
      <Scene i={0} className="p-3.5 sm:p-4">
        <p className="text-[9px] font-semibold tracking-wide text-[#c98a1b] uppercase">Beratungsbericht · Zusammenfassung</p>
        <p className="text-[14px] font-semibold">Das bringt dir die Beratung</p>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[10px] opacity-60">
          {["CHF 612", "CHF 1'900", "0"].map((a) => (
            <p key={a} className="rounded-lg bg-[#f4f5fb] p-1.5 text-[12px] font-bold text-finly-navy">
              {a}
            </p>
          ))}
        </div>
        <div className="mt-3 rounded-xl bg-finly-navy p-3 text-white">
          <p className="text-[12px] font-semibold">Kennst du jemanden, dem das auch hilft?</p>
          <p className="mt-1 text-[9.5px] text-white/70">Empfiehl deine Beraterin in einer Minute weiter, per WhatsApp oder Mail.</p>
          <Button className="mt-2.5 bg-finly-gold text-[10px] text-black">
            <Share2 className="h-3 w-3" /> Jetzt empfehlen
          </Button>
        </div>
      </Scene>

      <Scene i={1} className="bg-[#f4f5fb] p-3.5 sm:p-4">
        <DialogStep step={1} title="Deine Angaben">
          <div className="grid grid-cols-2 gap-2">
            <Input label="Vorname" value="Anna" f={0} />
            <Input label="Nachname" value="Muster" f={1} />
            <Input label="E-Mail" value="anna@beispiel.ch" f={2} className="col-span-2" />
            <Input label="Telefon" value="079 000 00 00" f={3} className="col-span-2" />
          </div>
          <p className="mt-3 text-right">
            <Button className="bg-finly-navy text-[10px] text-white">Weiter</Button>
          </p>
        </DialogStep>
      </Scene>

      <Scene i={2} className="bg-[#f4f5fb] p-3.5 sm:p-4">
        <DialogStep step={2} title="Wen empfiehlst du?">
          <p className="text-black/55">Der Vorname reicht. So wird die Nachricht persönlich.</p>
          <Input label="Vorname (optional)" value="Lara" f={0} className="mt-2.5" />
          <p className="mt-3 text-right">
            <Button className="bg-finly-navy text-[10px] text-white">
              <Link2 className="h-3 w-3" /> Link erstellen
            </Button>
          </p>
        </DialogStep>
      </Scene>

      <Scene i={3} className="bg-[#f4f5fb] p-3.5 sm:p-4">
        <DialogStep step={3} title="Empfehlung versenden">
          <T block f={0} className="flex items-center gap-1.5 rounded-lg bg-[#f4f5fb] px-2 py-1.5 font-medium text-finly-navy">
            <Link2 className="h-3.5 w-3.5 shrink-0" /> <span className="truncate">dein-buero.ch/r/anna-lara</span>
            <Copy className="ml-auto h-3 w-3 shrink-0 text-black/40" />
          </T>
          <p className="mt-2 flex gap-1 text-[9px]">
            <span className="rounded-full bg-[#f1f1f4] px-2 py-0.5 text-black/55">Hochdeutsch</span>
            <span className="rounded-full bg-finly-navy px-2 py-0.5 text-white">Schweizerdeutsch</span>
          </p>
          <T block f={1} className="mt-2 rounded-lg border border-black/10 p-2 leading-snug text-black/75">
            Hoi Lara, ich bi mega zfriede mit minere Beraterin. Lueg dir das churz a, s Erstgspröch isch gratis.
          </T>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[9px]">
            <Button className="bg-[#25d366] text-white">
              <MessageCircle className="h-3 w-3" /> WhatsApp
            </Button>
            <span className="flex items-center justify-center gap-1 rounded-full border border-black/15 py-1.5 font-semibold">
              <Mail className="h-3 w-3" /> E-Mail
            </span>
            <span className="flex items-center justify-center gap-1 rounded-full border border-black/15 py-1.5 font-semibold">
              <Copy className="h-3 w-3" /> Kopieren
            </span>
          </div>
        </DialogStep>
      </Scene>

      <Scene i={4} className="bg-[#efeae2]">
        <div className="flex items-center gap-2 bg-[#008069] px-3 py-2 text-[10px] text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25 text-[9px] font-semibold">L</span>
          <span>
            <span className="block font-semibold">Lara</span>
            <span className="block text-[8.5px] text-white/70">online</span>
          </span>
        </div>
        <div className="space-y-2 p-3 text-[10px]">
          <T block f={0} className="ml-auto max-w-[80%] overflow-hidden rounded-lg rounded-tr-none bg-[#d9fdd3] shadow-sm">
            <div className="flex gap-2 bg-white/60 p-1.5">
              <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded bg-finly-navy">
                <Play className="h-4 w-4 fill-white text-white" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">Anna empfiehlt dir ihre Beraterin</span>
                <span className="block text-[8.5px] text-black/55">Video: So läuft die Beratung ab · 2 Min.</span>
                <span className="block text-[8px] text-black/40">dein-buero.ch</span>
              </span>
            </div>
            <p className="px-2 py-1.5">
              Hoi Lara, ich bi mega zfriede mit minere Beraterin. Lueg dir das churz a, s Erstgspröch isch gratis.
              <span className="ml-1 text-[8px] text-[#53bdeb]">16:21 ✓✓</span>
            </p>
          </T>
          <T block f={3} className="max-w-[70%] rounded-lg rounded-tl-none bg-white px-2 py-1.5 shadow-sm">
            Danke dir! Schaue ich mir heute Abend an 🙂
            <span className="ml-1 text-[8px] text-black/40">16:24</span>
          </T>
        </div>
      </Scene>

      <Scene i={5} className="bg-[#f4f5fb] p-3 sm:p-4">
        <div className="mx-auto max-w-md rounded-xl bg-white p-3 text-[10px] shadow-[0_10px_40px_rgba(11,20,101,0.12)] ring-1 ring-black/5">
          <p className="text-[8.5px] text-black/45">dein-buero.ch/r/anna-lara</p>
          <p className="mt-1 text-[14px] font-semibold">Hallo Lara!</p>
          <p className="text-black/60">Anna hat dich empfohlen. In 2 Minuten siehst du, wie die Beratung abläuft.</p>
          <div className="relative mt-2 aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-finly-navy to-[#3b2a6b]">
            <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-[60%] items-center justify-center rounded-full bg-white/15 text-[18px] font-semibold text-white">
              SK
            </span>
            <span className="absolute top-2 left-2 rounded bg-black/40 px-1.5 py-0.5 text-[8px] text-white">Sara Keller, Finanzberaterin</span>
            {[
              "Hoi Lara, schön, dass du hier bist.",
              "Im Erstgespräch schauen wir 15 Minuten, was dich beschäftigt.",
              "Danach bekommst du einen klaren Plan, ohne Verkaufsdruck.",
            ].map((c, k) => (
              <T key={c} f={k * 2.2} className="absolute inset-x-3 bottom-5 flex min-h-[2.8em] items-center justify-center rounded bg-[#15121c] px-2 py-1 text-center text-[9px] leading-tight text-white">
                {c}
              </T>
            ))}
            <span className="absolute inset-x-3 bottom-2 flex h-1 gap-px overflow-hidden rounded-full bg-white/25">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
                <T key={k} f={k * 0.8} className="h-full flex-1 bg-finly-gold" />
              ))}
            </span>
          </div>
          <T block f={6.5} className="mt-2">
            <span className="block rounded-full bg-finly-gold py-1.5 text-center font-semibold">Erstgespräch anfragen</span>
            <span className="mt-1 block text-center text-[8px] text-black/40">Keine Nachricht mehr erhalten? Hier abmelden.</span>
          </T>
        </div>
      </Scene>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Mandate (single-screen timing)                                      */
/* ------------------------------------------------------------------ */

function MandateFlow() {
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">Maklermandat · Lea Baumann</p>
        <span className="relative inline-block h-4 w-28">
          <span className="fl-h9 absolute inset-0 flex justify-end">
            <span className="rounded bg-[#fdeccb] px-1.5 py-0.5 text-[9px] font-semibold text-[#9a6a07] uppercase">Zur Unterschrift</span>
          </span>
          <span className="fl-s9 absolute inset-0 flex justify-end">
            <span className="rounded bg-[#d5f3e3] px-1.5 py-0.5 text-[9px] font-semibold text-[#1f7a4c] uppercase">Unterschrieben</span>
          </span>
        </span>
      </div>
      <div className="mt-2 grid gap-3 text-[10px] sm:grid-cols-[1fr_120px]">
        <div className="space-y-1.5">
          <p className="fl-s1 rounded-lg bg-[#f4f5fb] px-2 py-1.5">Versicherer ausgewählt: 4</p>
          <p className="fl-s2 flex items-center gap-1.5 rounded-lg bg-[#f4f5fb] px-2 py-1.5">
            <Smartphone className="h-3.5 w-3.5 text-finly-navy" /> Link per SMS gesendet
          </p>
          <p className="fl-s3 flex items-center gap-1.5 rounded-lg bg-[#f4f5fb] px-2 py-1.5">
            <Mail className="h-3.5 w-3.5 text-finly-navy" /> Zusätzlich per Mail gesendet
          </p>
          <p className="fl-s9 rounded-lg bg-[#e8f7ec] px-2 py-1.5 font-semibold text-[#1f7a4c]">Signiertes PDF liegt im Dossier</p>
        </div>
        <div className="fl-s4 mx-auto w-[120px] rounded-[18px] border-4 border-black bg-white p-1.5 shadow-lg">
          <p className="text-center text-[8px] font-semibold">Maklermandat</p>
          <div className="mt-1 space-y-0.5">
            {[90, 80, 95, 70, 85, 60].map((w, i) => (
              <span key={i} className="block h-1 rounded bg-black/15" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="mt-1.5 h-10 rounded border border-dashed border-finly-navy/40 p-1">
            <svg viewBox="0 0 100 30" className="fl-s6 h-full w-full" aria-hidden="true">
              <path d="M4 22 C 14 4, 22 4, 20 20 S 36 28, 44 12 S 60 4, 62 18 S 80 26, 96 8" fill="none" stroke="#0b1465" strokeWidth="2" />
            </svg>
          </div>
          <p className="mt-1 flex items-center justify-center gap-1 rounded-full bg-finly-navy py-1 text-[8px] font-semibold text-white">
            <PenLine className="h-2.5 w-2.5" /> Unterschreiben
          </p>
        </div>
      </div>
    </>
  );
}

function WindowBar({ path, label }: { path: string; label: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-finly-navy/10 bg-[#f4f5fb] px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#f0868b]" />
      <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#8fd19e]" />
      <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-finly-navy/50">{path}</span>
      <span className="ml-auto flex shrink-0 items-center gap-1.5 text-[10px] font-semibold text-finly-navy/60">
        <Play className="h-3 w-3" /> {label}
      </span>
    </div>
  );
}

const sequences: Partial<Record<FlowKey, { n: 6 | 9; path: string; label: string; body: ReactNode }>> = {
  advisely: { n: 9, path: "Advisely · Beratungsbericht für Lea Baumann", label: "Kundenansicht", body: <AdviselyFlow /> },
  peerly: { n: 6, path: "Advisely · Empfehlen mit Peerly", label: "Kundenansicht", body: <PeerlyFlow /> },
};

/** One looping walkthrough in a window. */
export function FeatureFlow({ flow }: { flow: FlowKey }) {
  const seq = sequences[flow];
  if (seq) {
    return (
      <div className={cn("fl-play font-sans", `fl-n${seq.n}`)} aria-hidden="true">
        <div className="fl-window">
          <WindowBar path={seq.path} label={seq.label} />
          <div className="h-0.5 bg-finly-lilac/60">
            <span data-loop="" className="block h-full origin-left bg-finly-gold" />
          </div>
          <div className="grid min-h-[300px] grid-cols-[minmax(0,1fr)] bg-white text-black">{seq.body}</div>
        </div>
      </div>
    );
  }
  return (
    <div className="fl-demo font-sans" aria-hidden="true">
      <div className="fl-window">
        <WindowBar path="app.finpath.ch/analysen · Mandat" label="Ablauf" />
        <div className="h-0.5 bg-finly-lilac/60">
          <span className="fl-loopbar block h-full bg-finly-gold" />
        </div>
        <div className="flex">
          <FinlySideNav active="analysen" compact />
          <div className="relative min-h-[260px] min-w-0 flex-1 bg-white p-4 text-black">
            <MandateFlow />
          </div>
        </div>
      </div>
    </div>
  );
}
