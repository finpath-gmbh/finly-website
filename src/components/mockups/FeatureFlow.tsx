import type { ReactNode } from "react";
import { ChevronDown, Clock, Copy, Gift, Link2, Mail, MessageCircle, Play, Plus, Share2, Star } from "lucide-react";
import { cn } from "@/lib/cn";
import { appFlows, type AppFlowKey } from "./AppFlows";
import { Button, Input, NextClick, Scene, T, v } from "./flowParts";

/*
 * Short looping walkthroughs for feature pages ("Leitvideo"), built from HTML and CSS only.
 * - Advisely and Peerly play as a sequence of screens (fl-play + fl-nN in globals.css):
 *   each screen [data-at] has --i, typed-in parts [data-fill] have --f, [data-next] is the click.
 * - The Finly modules (AppFlows.tsx) play five screens each (fl-n5).
 * Sample data only. With reduced motion the first screen is shown.
 */

export type FlowKey = "advisely" | "peerly" | AppFlowKey;

/* ------------------------------------------------------------------ */
/* Advisely: the report is built from blocks (as in the real builder)  */
/* ------------------------------------------------------------------ */

const AV = "#5d0ec0";

/** One block of the report in the Advisely look: white card, title line, plus and chevron on the right. */
function AdvBlock({ i, title, children, className }: { i: number; title: string; children: ReactNode; className?: string }) {
  return (
    <Scene i={i} className="bg-[#f6f6f7] p-2.5 sm:p-3.5">
      <p className="mb-1.5 flex items-center justify-between text-[8px] text-black/45">
        <span>
          <b style={{ color: AV }} className="font-extrabold italic">
            ADVISELY
          </b>{" "}
          · Bericht für Lea Baumann
        </span>
        <span className="rounded-md px-1.5 py-0.5 text-[7.5px] font-semibold text-white" style={{ background: AV }}>
          + Block
        </span>
      </p>
      <div className={cn("rounded-xl bg-white p-2.5 text-[8.5px] shadow-[0_1px_6px_rgba(0,0,0,0.08)] ring-1 ring-black/5", className)}>
        <p className="mb-2 flex items-center justify-between text-[10px]">
          {title}
          <span className="flex items-center gap-1 text-black/60">
            <Plus className="h-3 w-3 rounded-full border border-black/50" />
            <ChevronDown className="h-3 w-3" />
          </span>
        </p>
        {children}
      </div>
    </Scene>
  );
}

function Pill({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <span className={cn("rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold uppercase", ok ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#ffe4e6] text-[#be123c]")}>
      {ok ? "✓ " : "⚠ "}
      {children}
    </span>
  );
}

/** Income chart as in the Disability Calculation block: three periods, salary and wish as dashed lines. */
function IncomeChart({ title, ok, bars, legend }: { title: string; ok: boolean; bars: [string, number][][]; legend: [string, string][] }) {
  return (
    <div className="mb-1">
      <p className="flex items-center justify-between text-[8px] font-bold">
        {title}
        <T f={2}>
          <Pill ok={ok}>{ok ? "Ziel erreicht" : "Deckungslücke"}</Pill>
        </T>
      </p>
      <div className="relative mt-1 grid h-[86px] grid-cols-3 items-end gap-4 border-b border-black/10 px-2">
        <span className="absolute inset-x-0 top-[12%] border-t border-dashed border-[#818cf8]" />
        <span className="absolute top-[4%] left-1/2 -translate-x-1/2 text-[5.5px] text-[#6366f1]">LOHN</span>
        <span className="absolute inset-x-0 top-[26%] border-t border-dashed border-[#e11d48]" />
        <span className="absolute top-[18%] left-1/2 -translate-x-1/2 text-[5.5px] text-[#e11d48]">WUNSCH</span>
        {bars.map((stack, k) => (
          <T block f={k * 0.6} key={k} className="flex h-full flex-col justify-end">
            {stack.map(([c, h], n) => (
              <span key={n} className="block" style={{ height: `${h}%`, background: c }} />
            ))}
          </T>
        ))}
      </div>
      <p className="mt-0.5 grid grid-cols-3 text-center text-[6px] text-black/45">
        <span>3 Tage</span>
        <span>Wartefrist</span>
        <span>Dauerleistung</span>
      </p>
      <p className="mt-0.5 flex justify-center gap-2 text-[6px] text-black/55">
        {legend.map(([c, l]) => (
          <span key={l} className="flex items-center gap-0.5">
            <span className="h-1.5 w-1.5" style={{ background: c }} /> {l}
          </span>
        ))}
      </p>
    </div>
  );
}

const blocks = [
  "Text",
  "Note",
  "Disability Calculation",
  "Finance Plan",
  "HI Comparison",
  "Insurance Policy Offer Comparison",
  "Pension Plan Offer Comparison",
  "Retirement Plan",
  "Impact",
  "Tangible Value",
  "Feedback",
  "Referral Link",
];

function CompareTable({ head, rows }: { head: [string, string]; rows: [string, string, string, boolean][] }) {
  return (
    <table className="w-full text-left text-[7.5px]">
      <thead>
        <tr className="bg-[#f4f4f5] text-black/55">
          <th className="px-1 py-1 font-medium" />
          <th className="px-1 py-1 font-medium">{head[0]}</th>
          <th className="px-1 py-1 font-medium">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([a, b, c, better], k) => (
          <tr key={a} className="border-t border-black/5">
            <td className="px-1 py-[3px] text-black/70">{a}</td>
            <td className="px-1 py-[3px]">{b}</td>
            <td className="px-1 py-[3px]">
              <T f={k * 0.4} className={cn("block rounded-sm px-0.5", better && "bg-[#dcfce7]")}>
                {c}
              </T>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AdviselyFlow() {
  return (
    <>
      {/* 0. The advisor adds a block */}
      <Scene i={0} className="bg-[#f6f6f7] p-2.5 sm:p-3.5">
        <div className="rounded-xl bg-white p-2.5 shadow-[0_6px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
          <p className="mb-1.5 flex items-center justify-between text-[10px] font-medium">
            Block hinzufügen <span className="text-black/40">✕</span>
          </p>
          <p className="mb-2 rounded-md border border-black/10 px-1.5 py-1 text-[8px] text-black/40">
            <T className="text-black">Disab</T>
          </p>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
            {blocks.map((b) => (
              <div
                key={b}
                className={cn("relative rounded-md border p-1 text-center text-[6.5px]", b === "Disability Calculation" ? "border-[#5d0ec0] ring-2 ring-[#5d0ec0]/25" : "border-black/10")}
              >
                <span className="mb-0.5 flex h-7 items-end justify-center gap-0.5 rounded bg-[#fafafa] p-1">
                  {[50, 80, 65].map((h, k) => (
                    <span key={k} className="w-2" style={{ height: `${h}%`, background: ["#c7d2fe", "#6366f1", "#fbbf24"][k] }} />
                  ))}
                </span>
                <span className="block truncate">{b}</span>
                {b === "Disability Calculation" && <NextClick />}
              </div>
            ))}
          </div>
        </div>
      </Scene>

      {/* 1. Disability: accident */}
      <AdvBlock i={1} title="Invalidität 77 %, CHF 4'400">
        <IncomeChart
          title="UNFALL"
          ok
          bars={[
            [["#c7d2fe", 88]],
            [["#6366f1", 76]],
            [["#6366f1", 44], ["#fbbf24", 36]],
          ]}
          legend={[["#fbbf24", "IV"], ["#c7d2fe", "Lohn"], ["#6366f1", "UVG"]]}
        />
      </AdvBlock>

      {/* 2. Disability: illness */}
      <AdvBlock i={2} title="Invalidität 77 %, CHF 4'400">
        <IncomeChart
          title="KRANKHEIT"
          ok={false}
          bars={[
            [["#c7d2fe", 88]],
            [["#fbbf24", 76]],
            [["#e07000", 34], ["#fbbf24", 32]],
          ]}
          legend={[["#e07000", "BVG"], ["#fbbf24", "IV / KTG"], ["#c7d2fe", "Lohn"]]}
        />
      </AdvBlock>

      {/* 3. Retirement plan */}
      <AdvBlock i={3} title="Pensionsplanung">
        <p className="mb-1.5 flex flex-wrap items-center gap-1 text-[6.5px]">
          Szenario wählen:
          {["Sparrate 3,5 %", "Sparrate 7 %", "Sparrate 10,5 %"].map((s, k) => (
            <span key={s} className={cn("rounded-full px-1.5 py-0.5", k === 0 ? "text-white" : "border border-black/15 text-black/55")} style={k === 0 ? { background: AV } : undefined}>
              {s}
            </span>
          ))}
        </p>
        <div className="flex items-end justify-between rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] p-2">
          <span>
            <span className="block text-[5.5px] text-black/50 uppercase">Proj. monatliche Rente (heutiger Wert)</span>
            <T className="text-[14px] font-bold">
              <span style={{ color: AV }}>CHF 4&apos;850.00</span>
            </T>
            <span className="text-[7px] text-black/50"> / Monat</span>
          </span>
          <T f={1} className="text-right">
            <span className="block text-[5.5px] text-black/50 uppercase">Status</span>
            <span className="text-[11px] font-bold text-[#16a34a]">Vollständig gedeckt</span>
          </T>
        </div>
        <table className="mt-1.5 w-full text-[7px] tabular-nums">
          <thead>
            <tr className="text-[5.5px] text-black/45 uppercase">
              <th className="py-0.5 text-left font-medium">Jahr</th>
              <th className="py-0.5 text-left font-medium">Alter</th>
              <th className="py-0.5 text-right font-medium">Bedarf nach AHV</th>
              <th className="py-0.5 text-right font-medium">Bedarf Barwert nach AHV</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["2055", "65", "38'720", "24'105"],
              ["2056", "66", "39'494", "24'105"],
              ["2057", "67", "40'284", "24'105"],
              ["2058", "68", "41'090", "24'105"],
            ].map(([y, a, b, c], k) => (
              <tr key={y} data-fill="" style={v({ "--f": 1.5 + k * 0.4 })} className="border-t border-black/5">
                <td className="py-[2px]">{y}</td>
                <td>{a}</td>
                <td className="text-right text-[#ea580c]">CHF {b}</td>
                <td className="text-right text-[#4f46e5]">CHF {c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdvBlock>

      {/* 4. Financial plan */}
      <AdvBlock i={4} title="Finanzplan">
        <p className="mb-1.5 flex gap-2 border-b border-black/10 text-[7px]">
          {["Ziele", "Vermögen", "Schätzungen", "Finanzplan"].map((t) => (
            <span key={t} className={cn("pb-0.5", t === "Finanzplan" && "border-b-2 font-semibold")} style={t === "Finanzplan" ? { borderColor: AV, color: AV } : undefined}>
              {t}
            </span>
          ))}
        </p>
        <T block className="mb-1 rounded-md border border-[#bbf7d0] bg-[#f0fdf4] px-1.5 py-1 text-[7px] font-semibold text-[#15803d]">
          ✓ Die Ziele sind mit diesem Plan finanzierbar
        </T>
        <table className="w-full text-right text-[7px] tabular-nums">
          <thead>
            <tr className="text-[5.5px] uppercase">
              <th className="py-0.5 text-left font-medium text-black/45">Jahr</th>
              <th className="py-0.5 font-medium text-[#4f46e5]">Konto</th>
              <th className="py-0.5 font-medium text-[#4f46e5]">Wertschriften</th>
              <th className="py-0.5 font-medium text-[#ea580c]">Säule 3a</th>
              <th className="py-0.5 font-medium text-black/45">Total</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["2027", "23'292", "33'040", "51'445", "107'777"],
              ["2028", "28'208", "40'362", "60'246", "128'816"],
              ["2029", "33'150", "47'976", "69'312", "150'438"],
              ["2030", "38'115", "55'895", "78'649", "172'659"],
              ["2031", "43'106", "64'131", "88'267", "195'504"],
            ].map(([y, a, b, c, t], k) => (
              <tr key={y} data-fill="" style={v({ "--f": 1 + k * 0.4 })} className="border-t border-black/5">
                <td className="py-[2px] text-left">{y}</td>
                <td>{a}</td>
                <td>{b}</td>
                <td>{c}</td>
                <td className="font-semibold">{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-1 text-[6px] text-black/40">Beispielrechnung mit Annahmen zu Sparrate, Rendite und Inflation.</p>
      </AdvBlock>

      {/* 5. Health insurance comparison */}
      <AdvBlock i={5} title="Krankenversicherungsvergleich">
        <CompareTable
          head={["Heute", "Vorschlag"]}
          rows={[
            ["Gesamtprämie", "CHF 512", "CHF 461", true],
            ["Franchise", "CHF 300", "CHF 2'500", false],
            ["Modell", "Standard", "Hausarzt", false],
            ["Brillen / Kontaktlinsen", "–", "CHF 300 (3 Jahre)", true],
            ["Spital / Abteilung", "Allgemein", "Halbprivat", true],
          ]}
        />
        <T block f={2.4} className="mt-1.5">
          <p className="mb-0.5 text-[8px] font-semibold">Finanzieller Vorteil</p>
          <p className="flex justify-between rounded-md bg-[#f4f4f5] px-1.5 py-1 text-[7.5px]">
            Prämie pro Jahr <b className="text-[#16a34a]">− CHF 612</b>
          </p>
        </T>
      </AdvBlock>

      {/* 6. Pension solutions */}
      <AdvBlock i={6} title="Vorsorgelösungsvergleich">
        <CompareTable
          head={["3a-Konto", "3a-Wertschriften"]}
          rows={[
            ["Einzahlung pro Jahr", "CHF 7'258", "CHF 7'258", false],
            ["Erwartete Rendite", "1,0 %", "3,5 %", true],
            ["Kosten pro Jahr", "0,0 %", "0,5 %", false],
            ["Kapital mit 65 (Modell)", "CHF 214'300", "CHF 279'800", true],
            ["Steuerersparnis pro Jahr", "CHF 1'900", "CHF 1'900", false],
          ]}
        />
        <p className="mt-1.5 text-[6px] text-black/40">Modellrechnung. Keine Garantie für künftige Renditen.</p>
      </AdvBlock>

      {/* 7. Tangible value */}
      <AdvBlock i={7} title="Mehrwert der Beratung">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="mb-1 flex items-center gap-1 text-[8px] font-semibold">
              <Gift className="h-3 w-3" style={{ color: AV }} /> Das entspricht zum Beispiel …
            </p>
            {["2 Wochenenden in den Bergen", "1 Jahr Fitnessabo", "12 Abendessen zu zweit"].map((t, k) => (
              <T block f={k * 0.5} key={t} className="mb-1 rounded-md border border-black/10 bg-[#fafafa] px-1.5 py-1 text-[7px]">
                {t}
              </T>
            ))}
          </div>
          <div>
            <p className="mb-1 flex items-center gap-1 text-[8px] font-semibold">
              <Clock className="h-3 w-3 text-[#eab308]" /> Eingesparte Zeit
            </p>
            {[
              ["Steuererklärung", "2H"],
              ["Krankenkassenwechsel", "1H"],
              ["Offerten vergleichen", "3H"],
            ].map(([t, h], k) => (
              <T block f={1.5 + k * 0.5} key={t} className="mb-1 flex items-center justify-between rounded-md border border-[#fde68a] bg-[#fffbeb] px-1.5 py-1 text-[7px]">
                {t}
                <span className="rounded-full border border-[#fdba74] bg-white px-1 text-[6px] font-semibold text-[#c2410c]">{h} gespart</span>
              </T>
            ))}
          </div>
        </div>
      </AdvBlock>

      {/* 8. Feedback and referral */}
      <AdvBlock i={8} title="Abschluss">
        <div className="rounded-lg border border-black/10 p-2 text-center">
          <p className="text-[7px] text-black/55">Wie findest du die Zusammenarbeit?</p>
          <p className="text-[10px] font-bold">Auf einer Skala von 0 bis 10</p>
          <p className="mt-0.5 flex justify-center gap-0.5 text-[#fbbf24]">
            {[0, 1, 2, 3, 4].map((s) => (
              <T key={s} f={s * 0.4}>
                <Star className="h-3 w-3 fill-current" />
              </T>
            ))}
          </p>
        </div>
        <T block f={2.6} className="mt-1.5 overflow-hidden rounded-lg bg-gradient-to-r from-[#4f46e5] to-[#6d5dfc] p-2.5 text-white">
          <p className="text-[9px]">Möchtest du mich weiterempfehlen? Ich mache es dir so einfach wie möglich.</p>
          <Button className="mt-1.5 bg-white/20 text-[8px] text-white">
            <Share2 className="h-3 w-3" /> Empfehlen
          </Button>
        </T>
      </AdvBlock>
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
      <AdvBlock i={0} title="Abschluss">
        <div className="rounded-lg border border-black/10 p-2 text-center opacity-60">
          <p className="text-[10px] font-bold">Auf einer Skala von 0 bis 10</p>
          <p className="mt-0.5 flex justify-center gap-0.5 text-[#fbbf24]">
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} className="h-3 w-3 fill-current" />
            ))}
          </p>
        </div>
        <div className="mt-1.5 overflow-hidden rounded-lg bg-gradient-to-r from-[#4f46e5] to-[#6d5dfc] p-3 text-white">
          <p className="text-[10px]">Möchtest du mich weiterempfehlen? Ich mache es dir so einfach wie möglich.</p>
          <Button className="mt-2 bg-white/20 text-[9px] text-white">
            <Share2 className="h-3 w-3" /> Empfehlen
          </Button>
        </div>
      </AdvBlock>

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

const sequences: Record<"advisely" | "peerly", { n: 6 | 9; path: string; label: string; body: ReactNode }> = {
  advisely: { n: 9, path: "Advisely · Bericht für Lea Baumann", label: "Ablauf", body: <AdviselyFlow /> },
  peerly: { n: 6, path: "Advisely · Empfehlen mit Peerly", label: "Kundenansicht", body: <PeerlyFlow /> },
};

/** One looping walkthrough in a window. */
export function FeatureFlow({ flow }: { flow: FlowKey }) {
  if (flow === "advisely" || flow === "peerly") {
    const seq = sequences[flow];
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
  const app = appFlows[flow];
  return (
    <div className="fl-play fl-n5 font-sans" aria-hidden="true">
      <div className="fl-window">
        <WindowBar path={app.path} label="Ablauf" />
        <div className="h-0.5 bg-finly-lilac/60">
          <span data-loop="" className="block h-full origin-left bg-finly-gold" />
        </div>
        <div className="grid min-h-[300px] grid-cols-[minmax(0,1fr)] bg-white text-black">{app.body}</div>
      </div>
    </div>
  );
}
