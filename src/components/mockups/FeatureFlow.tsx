import type { ReactNode } from "react";
import { Copy, Link2, Mail, MessageCircle, Play, Share2, Star } from "lucide-react";
import { cn } from "@/lib/cn";
import { appFlows, type AppFlowKey } from "./AppFlows";
import { Button, Input, NextClick, Scene, T } from "./flowParts";

/*
 * Short looping walkthroughs for feature pages ("Leitvideo"), built from HTML and CSS only.
 * - Advisely and Peerly play as a sequence of screens (fl-play + fl-nN in globals.css):
 *   each screen [data-at] has --i, typed-in parts [data-fill] have --f, [data-next] is the click.
 * - The Finly modules (AppFlows.tsx) play five screens each (fl-n5).
 * Sample data only. With reduced motion the first screen is shown.
 */

export type FlowKey = "advisely" | "peerly" | AppFlowKey;

/* ------------------------------------------------------------------ */
/* Advisely 2.0: the Finpath advice tool (customer file, calculators,  */
/* presentation, report), rebuilt from the real tool 21.12.2026         */
/* ------------------------------------------------------------------ */

const AP = "#5A185D"; // Advisely purple
const AG = "#E5A93C"; // Advisely gold

/** Header of the tool: menu, section, word mark, language switch. */
function AdvTop({ group, title }: { group: string; title: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-[#E7E3EE] bg-white px-2 py-1.5">
      <span className="flex h-4 w-4 items-center justify-center rounded border border-[#E7E3EE] text-[7px]">☰</span>
      <span className="leading-tight">
        <span className="block text-[4.5px] font-semibold tracking-wide text-black/45 uppercase">{group}</span>
        <span className="block text-[6.5px] font-bold" style={{ color: AP }}>
          {title}
        </span>
      </span>
      <span className="ml-1 text-[8px] font-bold" style={{ color: AP }}>
        Fin<span style={{ color: AG }}>Path</span>
      </span>
      <span className="hidden border-l border-[#E7E3EE] pl-1.5 text-[4.5px] font-semibold tracking-widest text-black/45 uppercase sm:inline">Beratungstool</span>
      <span className="ml-auto flex gap-0.5 rounded-full border border-[#E7E3EE] p-0.5 text-[4.5px] font-semibold text-black/50">
        {["DE", "EN", "FR", "IT", "ES"].map((l) => (
          <span key={l} className={cn("rounded-full px-1 py-0.5", l === "DE" && "text-white")} style={l === "DE" ? { background: AP } : undefined}>
            {l}
          </span>
        ))}
      </span>
    </div>
  );
}

/** Screen of the tool: header plus a light lilac page. */
function AdvScreen({ i, group, title, children }: { i: number; group: string; title: string; children: ReactNode }) {
  return (
    <Scene i={i} className="flex flex-col bg-[#FAF8FC] text-[#1B1530]">
      <AdvTop group={group} title={title} />
      <div className="relative flex-1 p-2">{children}</div>
    </Scene>
  );
}

function ACard({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-lg border border-[#E7E3EE] bg-white p-2 shadow-[0_4px_14px_rgba(90,24,93,0.06)]", className)}>{children}</div>;
}

function APill({ on, children, click }: { on?: boolean; children: ReactNode; click?: boolean }) {
  return (
    <span
      className={cn("relative inline-flex items-center gap-0.5 rounded-full border px-1.5 py-0.5 text-[5.5px] font-semibold whitespace-nowrap", on ? "text-white" : "border-[#E7E3EE] bg-white text-black/60")}
      style={on ? { background: AP, borderColor: AP } : undefined}
    >
      {children}
      {click && <NextClick />}
    </span>
  );
}

function Kpi({ k, val, sub, hero, tone }: { k: string; val: ReactNode; sub?: string; hero?: boolean; tone?: string }) {
  return (
    <div className={cn("rounded-lg border p-1.5", hero ? "text-white" : "border-[#E7E3EE] bg-white")} style={hero ? { background: AP, borderColor: AP } : undefined}>
      <p className={cn("text-[4.5px] font-semibold tracking-wide uppercase", hero ? "text-white/75" : "text-black/45")}>{k}</p>
      <p className="text-[9px] leading-tight font-extrabold" style={tone ? { color: tone } : undefined}>
        {val}
      </p>
      {sub && <p className={cn("text-[4.5px]", hero ? "text-white/75" : "text-black/45")}>{sub}</p>}
    </div>
  );
}

/** Customer file header and the two tab rows. */
function DossierHead({ main, sub }: { main: number; sub?: string }) {
  const mains = ["Daten & Ziele", "Beratung vorbereiten", "Kundenansicht präsentieren", "Bericht erstellen"];
  const subs = ["Übersicht", "Person & Pension", "Vermögen & Sparen", "Ziele", "Umsetzung", "Absicherung", "Rechner & Notizen"];
  return (
    <>
      <ACard className="flex items-center gap-1.5 py-1.5">
        <span className="text-[8px]">👥</span>
        <span className="leading-tight">
          <span className="block text-[4.5px] font-semibold text-black/45 uppercase">Kunde</span>
          <span className="block text-[7.5px] font-bold" style={{ color: AP }}>
            Lea Baumann
          </span>
        </span>
        <span className="ml-auto hidden gap-0.5 sm:flex">
          {["Backup", "Kunden importieren", "+ Neuer Kunde"].map((t) => (
            <APill key={t}>{t}</APill>
          ))}
        </span>
      </ACard>
      <div className="mt-1 flex w-fit max-w-full gap-0.5 overflow-hidden rounded-full border border-[#E7E3EE] bg-white p-0.5">
        {mains.map((t, k) => (
          <APill key={t} on={k === main}>
            {t}
          </APill>
        ))}
      </div>
      {sub && (
        <div className="mt-1 flex flex-wrap gap-0.5">
          {subs.map((t) => (
            <APill key={t} on={t === sub}>
              {t}
            </APill>
          ))}
        </div>
      )}
    </>
  );
}

/* Comparisons inside Advisely: health insurance (VVG) and pension policies (3a/3b). Sample data,
   numbers as the tool calculated them from these inputs (21.12.2026). */

const kkIns = [
  { n: "Versicherer A", p: "Ambulant Plus, Spital Allgemein Flex", parts: [["Ambulant Plus", "38.40"], ["Spital Allgemein Flex", "64.20"]], total: "102.60" },
  { n: "Versicherer B", p: "Ambulant Basis, Spital Flex", parts: [["Ambulant Basis", "29.80"], ["Spital Flex", "71.50"]], total: "101.30" },
  { n: "Versicherer C", p: "Alternativ Balance, Spital Balance", parts: [["Alternativ Balance", "24.60"], ["Spital Balance", "58.90"]], total: "83.50" },
];

/** Tab row of the two comparison tools. */
function CmpTabs({ items, on }: { items: string[]; on: number }) {
  return (
    <div className="mb-1.5 flex flex-wrap gap-0.5">
      {items.map((t, k) => (
        <APill key={t} on={k === on}>
          {t}
        </APill>
      ))}
    </div>
  );
}

function BackPill() {
  return (
    <span className="absolute top-1 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1 rounded-full px-1.5 py-0.5 text-[5px] font-bold text-white shadow sm:flex" style={{ background: AP }}>
      <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full text-[5px]" style={{ background: AG }}>
        ←
      </span>
      Zurück zum Dossier <span className="rounded-full bg-white/20 px-1">Lea Baumann</span>
    </span>
  );
}

/** Table in the style of the comparison view: purple head, gold best values, ★ for used benefits. */
function CmpTable({ cols, head, rows }: { cols: string; head: ReactNode[]; rows: { l: ReactNode; c: ReactNode[]; best?: number[]; star?: boolean; f?: number; strong?: boolean }[] }) {
  return (
    <div className="overflow-hidden rounded-md border border-[#E7E3EE] bg-white text-[5px]">
      <div className="grid text-white" style={{ gridTemplateColumns: cols, background: AP }}>
        {head.map((h, k) => (
          <span key={k} className="border-r border-white/20 px-1 py-0.5 text-center font-bold first:text-left">
            {h}
          </span>
        ))}
      </div>
      {rows.map((r, k) => (
        <T block f={r.f ?? k * 0.35} key={k}>
          <div className={cn("grid border-t border-[#E7E3EE]", r.strong && "font-bold")} style={{ gridTemplateColumns: cols }}>
            <span className={cn("bg-[#F7F2F9] px-1 py-0.5 font-semibold", r.star && "bg-[#FDF3DC]")}>
              {r.star && "★ "}
              {r.l}
            </span>
            {r.c.map((c, n) => (
              <span key={n} className={cn("border-l border-[#E7E3EE] px-1 py-0.5 leading-tight", r.best?.includes(n) && "bg-[#FBDF95]")}>
                {c}
              </span>
            ))}
          </div>
        </T>
      ))}
    </div>
  );
}

/** Customer view ("Kundenansicht präsentieren"): top bar, section tabs, customer card and one slide. */
function KvSlide({ i, n, section, badge, icon, title, children }: { i: number; n: number; section: number; badge: string; icon: string; title: string; children: ReactNode }) {
  const tabs: [string, number][] = [
    ["Vorsorgebericht", 4],
    ["Krankenkasse", 3],
    ["Empfehlungen", 3],
  ];
  return (
    <Scene i={i} className="flex flex-col bg-[#F3F1F6] text-[#1B1530]">
      <div className="flex items-center gap-1 border-b border-[#E7E3EE] bg-white px-2 py-1 text-[5px]">
        <b className="text-[7px]" style={{ color: AP }}>
          FinPath
        </b>
        <span className="font-semibold">Lea Baumann</span>
        <span className="rounded-full border border-[#E7E3EE] px-1">‹</span>
        <span className="rounded-full border border-[#E7E3EE] px-2 font-semibold whitespace-nowrap">
          {n} / 10 · {title}
        </span>
        <span className="relative rounded-full border border-[#E7E3EE] px-1">
          ›
          <NextClick />
        </span>
        <span className="ml-auto hidden gap-0.5 sm:flex">
          <APill>– 100 % +</APill>
          <APill>☰ Alle anzeigen</APill>
          <APill>⛶ Vollbild</APill>
        </span>
        <APill on>📄 Bericht erstellen</APill>
        <span className="hidden sm:inline">
          <APill>🖨 Drucken / PDF</APill>
        </span>
      </div>
      <div className="flex gap-2 border-b border-[#E7E3EE] bg-white px-2 text-[5px] font-semibold text-black/55">
        {tabs.map(([t, c], k) => (
          <span key={t} className={cn("border-b py-0.5", k === section ? "border-current" : "border-transparent")} style={k === section ? { color: AP } : undefined}>
            {t} <span className="rounded-full bg-[#F3ECF6] px-0.5 text-[4px]">{c}</span>
          </span>
        ))}
      </div>
      <div className="space-y-1 overflow-hidden p-1.5">
        <ACard className="flex items-center gap-1.5 py-1">
          <span className="flex h-4 w-4 items-center justify-center rounded-md bg-[#F3ECF6] text-[7px]">👤</span>
          <span className="leading-tight">
            <span className="block text-[8px] font-extrabold" style={{ color: AP }}>
              Lea Baumann
            </span>
            <span className="block text-[4.5px] text-black/45">Finanzberatung · 📅 08.01.2027 · Einkommen: CHF 95&apos;000</span>
          </span>
          <span className="ml-auto flex items-center gap-1 border-l border-[#E7E3EE] pl-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-full text-[5px] font-bold text-white" style={{ background: AP }}>
              SK
            </span>
            <span className="leading-tight">
              <b className="block text-[5.5px]">Sara Keller</b>
              <span className="block text-[4.5px] text-black/45">Beraterin</span>
            </span>
          </span>
        </ACard>
        <ACard className="p-1.5">
          <span className="rounded px-1 py-0.5 text-[5px] font-bold text-white" style={{ background: AP }}>
            {badge}
          </span>
          <p className="mt-1 mb-1 flex items-center text-[8px] font-semibold">
            {icon} {title}
            <span className="ml-auto text-[8px]">🙂</span>
          </p>
          {children}
          <p className="mt-1 text-[4.5px] font-semibold text-black/45 uppercase">💬 Kommentar</p>
          <p className="rounded border border-[#EFE6C8] bg-[#FFFDF2] px-1 py-0.5 text-[5px] text-black/40">Rückmeldung des Kunden, Fragen, Vereinbarungen …</p>
        </ACard>
      </div>
    </Scene>
  );
}

/** Placeholder QR code (pattern only, no link). */
function QrBox() {
  const cells = "1110111100100110111011001011101011000111010110100110111010011100".split("");
  return (
    <span className="mx-auto mt-1 grid h-8 w-8 grid-cols-8 gap-px rounded bg-white p-0.5">
      {cells.map((c, k) => (
        <span key={k} className={c === "1" ? "bg-[#1B1530]" : "bg-white"} />
      ))}
    </span>
  );
}

function AdviselyFlow() {
  const kkCols = "1fr 1.25fr 1.25fr 1.25fr";
  return (
    <>
      {/* 0. Overview of the customer */}
      <AdvScreen i={0} group="Kunden" title="Kunden-Dossier">
        <DossierHead main={0} sub="Übersicht" />
        <ACard className="mt-1.5">
          <p className="flex items-center gap-1">
            <span className="flex h-4 w-4 items-center justify-center rounded-full text-[5.5px] font-bold text-white" style={{ background: AP }}>
              LB
            </span>
            <span className="text-[8px] font-bold">Lea Baumann</span>
            <span className="text-[5px] text-black/45">36 Jahre · Jg. 1990</span>
            <span className="ml-auto rounded border border-[#E7E3EE] px-1 text-[5.5px]">Status: Neu</span>
          </p>
          <div className="mt-1.5 grid grid-cols-3 gap-1">
            <Kpi k="Einkommen" val="CHF 95'000" sub="brutto pro Jahr" />
            <Kpi k="Vermögen liquid" val="CHF 40'000" />
            <Kpi k="Sparrate" val="CHF 600" sub="/ Mt." />
            <Kpi k="Pensionierung" val="65 (2055)" sub="AHV ab 65" />
            <Kpi k="AHV + PK" val="CHF 2'773" sub="/ Mt." />
            <T block f={1}>
              <Kpi k="Ziele" val="2 von 3" sub="realistisch" hero />
            </T>
          </div>
          <p className="mt-1.5 flex items-center gap-1 text-[5px] text-black/55">
            <span className="h-1 w-14 overflow-hidden rounded-full bg-[#EEE8F2]">
              <span className="block h-full w-[86%]" style={{ background: AG }} />
            </span>
            86 % erfasst
          </p>
        </ACard>
      </AdvScreen>


      {/* 1. Calculators & notes: start a comparison */}
      <AdvScreen i={1} group="Kunden" title="Kunden-Dossier">
        <DossierHead main={0} sub="Rechner & Notizen" />
        <ACard className="mt-1.5">
          <p className="text-[7px] font-bold">⚖ Vergleiche zu Lea Baumann</p>
          <p className="text-[5px] text-black/50">Vergleiche öffnen im Tool, werden automatisch gespeichert und fliessen in den Bericht.</p>
          <div className="mt-1.5 grid grid-cols-2 gap-1 sm:grid-cols-4">
            {[
              ["⚖", "+ Krankenkassen-Vergleich"],
              ["🏥", "+ Grundversicherungs-Vergleich"],
              ["🛡", "+ Vorsorge-Vergleich 3a/3b"],
              ["☂", "+ Risiko-Vergleich (EU / Tod)"],
            ].map(([i, t], k) => (
              <T block f={k * 0.4} key={t} className="relative rounded-lg border border-[#E7E3EE] bg-white p-1.5 text-center text-[5.5px] font-semibold" >
                <span className="block text-[9px]">{i}</span>
                {t}
                {k === 0 && <NextClick />}
              </T>
            ))}
          </div>
          <p className="mt-1.5 text-[5.5px] font-bold">Gespeicherte Vergleiche</p>
          <p className="mt-0.5 text-[5px] text-black/50">Noch keine gespeicherten Vergleiche.</p>
        </ACard>
      </AdvScreen>

      {/* 2. Health insurance comparison: put together */}
      <AdvScreen i={2} group="Vergleiche" title="Krankenkassen-Vergleich">
        <BackPill />
        <CmpTabs items={["1 · Zusammenstellen", "2 · Vergleich", "Prämien 2027 (BAG)", "Franchise-Rechner", "Produktkatalog"]} on={0} />
        <ACard>
          <p className="text-[6.5px] font-bold">Bausteine und Prämien pro Person</p>
          <p className="text-[4.5px] text-black/50">Offerte als PDF einlesen: Knopf «PDF» beim Versicherer. Du prüfst die Werte vor der Übernahme.</p>
          <div className="mt-1 grid grid-cols-3 gap-1">
            {kkIns.map((ins, k) => (
              <div key={ins.n} className="overflow-hidden rounded border border-[#E7E3EE] text-[5px]">
                <p className="flex items-center justify-between px-1 py-0.5 font-bold text-white" style={{ background: AP }}>
                  {ins.n}
                  <span className="rounded px-1 text-[4.5px] text-[#1B1530]" style={{ background: AG }}>
                    PDF
                  </span>
                </p>
                <div className="space-y-0.5 p-1">
                  {ins.parts.map(([n, pr], m) => (
                    <p key={n} className="flex items-center gap-0.5">
                      <span className="flex h-1.5 w-1.5 items-center justify-center rounded-sm text-[4px] text-white" style={{ background: AP }}>
                        ✓
                      </span>
                      <span className="min-w-0 flex-1 truncate">{n}</span>
                      <span className="rounded border border-[#E7E3EE] px-0.5">
                        <T f={k * 0.8 + m * 0.4 + 0.3}>{pr}</T>
                      </span>
                    </p>
                  ))}
                  <p className="flex items-center gap-0.5 text-black/40">
                    <span className="h-1.5 w-1.5 rounded-sm border border-black/30" /> Zahnpflege 50 %
                  </p>
                  <p className="flex justify-between border-t border-[#E7E3EE] pt-0.5 font-bold">
                    Total/Monat <T f={k * 0.8 + 1.1}>CHF {ins.total}</T>
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-[5.5px] font-bold">Nutzung des Kunden – Ausgaben pro Jahr in CHF</p>
          <div className="mt-0.5 grid grid-cols-4 gap-1 text-[5px]">
            {[
              ["Fitness / Sport", "600"],
              ["Brille / Linsen", "300"],
              ["Massagen", "400"],
              ["Zahnarzt", "200"],
            ].map(([l, v], k) => (
              <span key={l}>
                <span className="block text-black/50">{l}</span>
                <span className="block rounded border border-[#E7E3EE] bg-white px-1">
                  <T f={3 + k * 0.3}>{v}</T>
                </span>
              </span>
            ))}
          </div>
          <p className="mt-1.5 flex justify-end">
            <APill on click>
              Zum Vergleich →
            </APill>
          </p>
        </ACard>
      </AdvScreen>

      {/* 3. Health insurance comparison: benefits side by side */}
      <AdvScreen i={3} group="Vergleiche" title="Krankenkassen-Vergleich">
        <CmpTabs items={["1 · Zusammenstellen", "2 · Vergleich", "Prämien 2027 (BAG)", "Franchise-Rechner", "Produktkatalog"]} on={1} />
        <ACard className="p-1.5">
          <p className="mb-1 flex items-center gap-1 text-[6.5px] font-bold">
            <span style={{ color: AP }}>FinPath</span> Die wichtigsten Leistungen auf <span style={{ color: AG }}>einen</span> Blick
          </p>
          <div className="mb-1 flex gap-0.5">
            {["★ Fazit", "Erwachsene", "Bester Haushalt", "Σ Gesamt", "☰ Alles anzeigen"].map((t, k) => (
              <APill key={t} on={k === 4}>
                {t}
              </APill>
            ))}
          </div>
          <CmpTable
            cols={kkCols}
            head={["Produkte", ...kkIns.map((i) => i.n)]}
            rows={[
              { l: "Kosten Kunde/in", c: kkIns.map((i) => <b key={i.n}>CHF {i.total}</b>), best: [2], strong: true },
              { l: "Spital", c: ["Allgemein ganze Schweiz · Upgrade möglich", "Freie Abteilungswahl · Halbprivat mit Beteiligung", "Flex: Halbprivat oder Privat mit Beteiligung"], best: [1, 2] },
              { l: "Transport / Rettung", c: ["100 % unbegrenzt in der Schweiz", "", ""], best: [0] },
              { l: "Komplementärmedizin", c: ["80 % max. 2'500 p.a.", "75 %", "75 % max. 3'000 p.a."], best: [0], star: true },
              { l: "Sport", c: ["50 % max. 200 pro Bereich", "75 % max. 200 pro Bereich", ""], best: [0, 1], star: true },
              { l: "Brillen / Kontaktlinsen", c: ["100 % max. 300 / 3 J.", "", ""], best: [0], star: true },
              { l: "Check-up / Impfungen", c: ["80 % max. 1'000 p.a.", "75 % max. 500 p.a.", ""], best: [0] },
            ]}
          />
          <p className="mt-1 text-[4.5px] text-black/45">Gold = bester Wert pro Leistung. ★ = vom Kunden genutzte Leistung. Massgebend sind die AVB der Versicherer.</p>
        </ACard>
      </AdvScreen>

      {/* 4. Health insurance comparison: net costs after refunds */}
      <AdvScreen i={4} group="Vergleiche" title="Krankenkassen-Vergleich">
        <CmpTabs items={["1 · Zusammenstellen", "2 · Vergleich", "Prämien 2027 (BAG)", "Franchise-Rechner", "Produktkatalog"]} on={1} />
        <ACard className="p-1.5">
          <CmpTable
            cols={kkCols}
            head={["★ Nutzung – Rückerstattung p.a.", ...kkIns.map((i) => i.n)]}
            rows={[
              { l: "Fitness / Sport (600)", c: ["200.00", "200.00", "0.00"], best: [0, 1] },
              { l: "Brille / Linsen (300)", c: ["100.00", "0.00", "0.00"], best: [0] },
              { l: "Massagen (400)", c: ["250.00", "0.00", "0.00"], best: [0] },
              { l: "Prämien pro Jahr", c: ["1'231.20", "1'215.60", "1'002.00"], best: [2], f: 1.6 },
              { l: "– Rückerstattung total", c: ["550.00", "200.00", "0.00"], best: [0], f: 2 },
              { l: "Netto-Kosten pro Jahr", c: [<b key="a">681.20</b>, "1'015.60", "1'002.00"], best: [0], strong: true, f: 2.6 },
            ]}
          />
          <T block f={3.2} className="mt-1.5 text-[5.5px]">
            <span className="block rounded-lg p-1 text-white" style={{ background: AP }}>
              <b>Bemerkungen / Empfehlung:</b> Versicherer A kostet pro Monat mehr, ist nach den Rückerstattungen für Lea aber CHF 320 pro Jahr günstiger.
            </span>
          </T>
          <p className="mt-1 flex justify-end gap-0.5">
            <APill on>Drucken / PDF</APill>
            <APill>Excel exportieren</APill>
          </p>
        </ACard>
      </AdvScreen>

      {/* 5. Pension comparison: read offers from PDF */}
      <AdvScreen i={5} group="Vergleiche" title="Vorsorge-Vergleich">
        <BackPill />
        <CmpTabs items={["1 · Offerten", "2 · Vergleich", "Fondsbibliothek"]} on={0} />
        <ACard className="p-1.5">
          <div className="mb-1 flex flex-wrap gap-0.5">
            <APill on>Vorsorge 3a / 3b</APill>
            <APill>Kindersparplan (KSP)</APill>
            <APill>Risikoversicherung</APill>
            <span className="w-1" />
            <APill on>nur Versicherungen</APill>
            <APill>Versicherung + Bank / VV</APill>
          </div>
          <p className="relative mb-1 rounded border border-dashed border-[#D9D3E5] p-1 text-center text-[5px]">
            <b>Offerte als PDF hier ablegen</b> oder <APill on>PDF einlesen</APill> <APill>+ Offerte manuell</APill>
            <NextClick />
          </p>
          <CmpTable
            cols="1.2fr 1fr 1fr"
            head={["Offerte", "Versicherer A · Vorsorgeplan Fonds · 3a", "Versicherer B · Fondsvorsorge Plus · 3a"]}
            rows={[
              { l: "Fondsperformance 5 J.", c: ["6.10 %", "4.80 %"], best: [0], f: 0.8 },
              { l: "Volatilität", c: ["11.2 %", "9.0 %"], best: [1], f: 1.1 },
              { l: "Laufende Kosten (TER)", c: ["0.45 %", "0.92 %"], best: [0], f: 1.4 },
              { l: "Einstiegskommission", c: ["2.5 %", "4.0 %"], best: [0], f: 1.7 },
              { l: "Prämienbefreiung", c: ["nach 3 Monaten", "nach 3 Monaten"], f: 2 },
              { l: "Jährliche Prämie", c: ["CHF 7'258", "CHF 7'258"], f: 2.3 },
              { l: "Garantiertes Kapital bei Ablauf", c: ["CHF 120'000", "CHF 150'000"], best: [1], f: 2.6 },
            ]}
          />
          <p className="mt-1 text-[4.5px] text-black/45">Die PDF wird nur auf diesem Gerät gelesen. Du prüfst die gefundenen Werte, bevor sie übernommen werden.</p>
        </ACard>
      </AdvScreen>

      {/* 6. Pension comparison: overview and scenarios */}
      <AdvScreen i={6} group="Vergleiche" title="Vorsorge-Vergleich">
        <CmpTabs items={["1 · Offerten", "2 · Vergleich", "Fondsbibliothek"]} on={1} />
        <ACard className="p-1.5">
          <p className="mb-1 flex items-center gap-1 text-[6.5px] font-bold">
            <span style={{ color: AP }}>FinPath</span> Vorsorge 3a / 3b auf <span style={{ color: AG }}>einen</span> Blick
          </p>
          <div className="grid grid-cols-2 gap-1 text-[5px]">
            {[
              ["Versicherer A", "Vorsorgeplan Fonds", "569'405", "6.10", "512'332", "212'297", "213.29", "1'079.81", "32'394", "12 ★"],
              ["Versicherer B", "Fondsvorsorge Plus", "447'336", "4.80", "460'624", "209'030", "354.42", "1'994.48", "59'835", "2"],
            ].map(([n, pr, cap, perf, s6, ein, k1, kd, kl, bw], k) => (
              <T block f={k * 0.6} key={n} className={cn("rounded-lg bg-white p-1.5", k === 0 ? "border-2 border-[#E5A93C]" : "border border-[#E7E3EE]")}>
                <span className="block font-bold" style={{ color: AP }}>
                  {n}
                </span>
                <span className="block text-black/50">{pr} · Säule 3a</span>
                <span className="block text-[9px] font-extrabold">CHF {cap}</span>
                <span className="block text-black/50">nach 30 J. bei Ø 5-J.-Perf. ({perf} %)</span>
                {[
                  ["Szenario 6 %", s6],
                  ["Eingezahltes Sparkapital", ein],
                  ["Kosten 1. Jahr", k1],
                  ["Kosten Ø pro Jahr", kd],
                  ["Kosten über Laufzeit (6 %)", kl],
                  ["Bestwerte", bw],
                ].map(([a, b]) => (
                  <span key={a} className="flex justify-between">
                    <span>{a}</span>
                    <b>{b}</b>
                  </span>
                ))}
              </T>
            ))}
          </div>
          <p className="mt-1.5 text-[5.5px] font-bold">Szenarien im Überblick</p>
          {[
            ["Versicherer A", [37, 90, 100]],
            ["Versicherer B", [37, 81, 79]],
          ].map(([n, bars], k) => (
            <div key={n as string} className="mt-0.5 grid grid-cols-[50px_1fr] items-center gap-1 text-[4.5px]">
              <b style={{ color: AP }}>{n as string}</b>
              <span className="space-y-[1px]">
                {(bars as number[]).map((w, m) => (
                  <T block f={1.5 + k * 0.4 + m * 0.2} key={m} className="h-1 rounded-sm" >
                    <span className="block h-1 rounded-sm" style={{ width: `${w}%`, background: ["#CFC6DC", "#BFA5D6", AP][m] }} />
                  </T>
                ))}
              </span>
            </div>
          ))}
          <p className="mt-1 text-[4.5px] text-black/45">Eingezahlt · 6 % · Ø 5 J. Vergangene Performance ist keine Garantie für die Zukunft.</p>
        </ACard>
      </AdvScreen>

      {/* 7–12. Present to the customer: customer view as in the tool (one slide per screen) */}
      <KvSlide i={7} n={1} section={0} badge="Vorsorgebericht" icon="🔢" title="Finanzplan">
        <T block f={0.3} className="text-[5.5px] leading-snug">
          Hoi Lea, wir haben für dich die Rentenfälle Invalidität und Alter sowie deinen Finanzplan geprüft. Dabei sind wir zu folgenden Ergebnissen gekommen.
        </T>
        <p className="mt-0.5 text-[5px] font-bold">Spezielle Werte:</p>
        <p className="text-[5px] leading-snug">• Zielwert im Alter und bei Invalidität: CHF 6&apos;333 netto pro Monat.</p>
        <T block f={1} className="mt-1 rounded-lg p-1.5 text-white" >
          <span className="block rounded-lg p-1.5" style={{ background: AP }}>
            <span className="block text-[6.5px] font-bold">Das Wichtigste in Kürze</span>
            <span className="mt-1 grid grid-cols-3 gap-1">
              {[
                ["CHF 3'560", "Lücke im Alter pro Monat"],
                ["56 %", "IV-Deckung bei Krankheit (in % vom Lohn)"],
                ["CHF 2'037", "zusätzlich sparen pro Monat"],
              ].map(([x, y]) => (
                <span key={x} className="rounded bg-white/15 p-1">
                  <b className="block text-[7px]">{x}</b>
                  <span className="block text-[4.5px] leading-tight text-white/80">{y}</span>
                </span>
              ))}
            </span>
          </span>
        </T>
        <p className="mt-1 text-[5.5px] font-bold">Übersicht der Szenarien</p>
        <div className="text-[4.8px]">
          <p className="grid grid-cols-[1.3fr_1fr_0.9fr_0.8fr_0.8fr] border-b border-[#E7E3EE] py-0.5 font-semibold text-black/45 uppercase">
            <span>Szenario</span>
            <span>Phase</span>
            <span>Einkommen / Mt.</span>
            <span>Ziel / Mt.</span>
            <span>Lücke</span>
          </p>
          {[
            ["🌅 Alter", "ab 65", "CHF 2'773", "CHF 6'333", "−CHF 3'560"],
            ["🤒 Krankheit", "Taggeld bis 2 Jahre", "CHF 6'333", "CHF 6'333", "✓"],
            ["♿ Invalidität Krankheit", "IV-Rente dauerhaft", "CHF 4'464", "CHF 6'333", "−CHF 1'869"],
            ["🚑 Invalidität Unfall", "Rente dauerhaft", "CHF 7'125", "CHF 6'333", "✓"],
          ].map((r, k) => (
            <T block f={1.4 + k * 0.3} key={r[0]}>
              <span className="grid grid-cols-[1.3fr_1fr_0.9fr_0.8fr_0.8fr] border-b border-[#E7E3EE] py-0.5">
                {r.map((c, n) => (
                  <span key={n} className={cn(n === 0 && "font-semibold", n === 4 && (c === "✓" ? "text-[#2b8a3e]" : "font-bold text-[#C2410C]"))}>
                    {c}
                  </span>
                ))}
              </span>
            </T>
          ))}
        </div>
        <p className="mt-1 text-[4.5px] text-black/45">Ziel anklicken für alle Details und die Entwicklung.</p>
        {[
          ["🏡", "Eigenheim", "CHF 150'000 · bis 2032 · Prognose CHF 152'400 · Sparen CHF 1'200 / Mt.", true],
          ["✈️", "Auszeit", "CHF 20'000 · bis 2029 · Prognose CHF 14'800 · Sparen CHF 300 / Mt.", false],
          ["🌅", "Wunschpension", "CHF 1'100'000 · bis 2055 · Prognose CHF 640'000 · Sparen CHF 500 / Mt.", false],
        ].map(([ic, t, s, ok], k) => (
          <T block f={2.8 + k * 0.3} key={t as string} className="mt-0.5 flex items-center gap-1 rounded-md border border-[#E7E3EE] px-1 py-0.5">
            <span className="text-[7px]">{ic}</span>
            <span className="flex-1 leading-tight">
              <b className="block text-[5.5px]">{t}</b>
              <span className="block text-[4.3px] text-black/50">{s}</span>
            </span>
            <span className={cn("rounded-full px-1 py-0.5 text-[4.5px] font-bold", ok ? "bg-[#E6F4EA] text-[#2b8a3e]" : "bg-[#FDECEC] text-[#C2410C]")}>
              {ok ? "✓ realistisch" : "× nicht realistisch"}
            </span>
          </T>
        ))}
      </KvSlide>

      <KvSlide i={8} n={2} section={0} badge="Vorsorgebericht" icon="♿" title="Invalidität Szenario">
        <p className="text-[5px] text-black/55">Einkommen pro Monat nach einem Unfall oder einer Krankheit, verglichen mit dem Lohn und deinem Wunsch.</p>
        <div className="mt-1 grid grid-cols-2 gap-1.5">
          {[
            { t: "UNFALL", bars: [["Lohn", 88, "CHF 6'333"], ["IV + UVG + PK", 99, "CHF 7'125"]], gap: 0 },
            { t: "KRANKHEIT", bars: [["Lohn", 88, "CHF 6'333"], ["IV + PK", 62, "CHF 4'464"]], gap: 26 },
          ].map((c, k) => (
            <T block f={0.4 + k * 0.8} key={c.t} className="rounded-md border border-[#E7E3EE] p-1">
              <p className="flex items-center justify-between text-[5px] font-bold">
                {c.t}
                {c.gap ? (
                  <span className="rounded-full bg-[#FDECEC] px-1 text-[4.5px] text-[#C2410C]">Deckungslücke −CHF 1&apos;869</span>
                ) : (
                  <span className="rounded-full bg-[#E6F4EA] px-1 text-[4.5px] text-[#2b8a3e]">gedeckt</span>
                )}
              </p>
              <div className="relative mt-1 flex h-[70px] items-end justify-around border-b border-[#E7E3EE]">
                <span className="absolute inset-x-0 border-t border-dashed border-[#E5A93C]" style={{ bottom: "78%" }} />
                <span className="absolute right-0 text-[4px] text-[#B7791F]" style={{ bottom: "79%" }}>
                  Wunsch
                </span>
                {c.bars.map(([l, h, val], n) => (
                  <span key={l as string} className="relative flex w-[34%] flex-col items-center justify-end" style={{ height: "88%" }}>
                    <span className="absolute text-[4.5px] font-bold" style={{ bottom: `${(n === 1 && c.gap ? c.gap : 0) + (h as number) + 1}%` }}>
                      {val}
                    </span>
                    {n === 1 && c.gap ? (
                      <span
                        className="w-full rounded-t-sm border border-dashed border-[#C2410C]"
                        style={{ height: `${c.gap}%`, background: "repeating-linear-gradient(45deg,#FDECEC 0 2px,#fff 2px 4px)" }}
                      />
                    ) : null}
                    <span className="w-full rounded-t-sm" style={{ height: `${h}%`, background: n === 0 ? "#D9D2E3" : AP }} />
                  </span>
                ))}
              </div>
              <p className="mt-0.5 flex justify-around text-[4.5px] text-black/50">
                {c.bars.map(([l]) => (
                  <span key={l as string}>{l}</span>
                ))}
              </p>
            </T>
          ))}
        </div>
        <T block f={2.2} className="mt-1 rounded-md bg-[#F3ECF6] px-1.5 py-1 text-[5px]">
          💡 Bei Krankheit fehlen rund CHF 1&apos;869 pro Monat. Eine Erwerbsunfähigkeitsrente schliesst die Lücke.
        </T>
      </KvSlide>

      <KvSlide i={9} n={5} section={1} badge="Krankenkasse" icon="⚕️" title="Vergleich Krankenkasse 2027">
        <p className="text-[5px] text-black/55">Direkt aus dem Krankenkassen-Vergleich übernommen. Gold = bester Wert, ★ = Leistungen, die Lea nutzt.</p>
        <div className="mt-1 text-[5px]">
          <p className="grid grid-cols-[1.3fr_1fr_1fr_1fr] border-b border-[#E7E3EE] py-0.5 font-semibold text-black/45 uppercase">
            <span />
            <span>Versicherer A</span>
            <span>Versicherer B</span>
            <span>Versicherer C</span>
          </p>
          {[
            ["Prämie / Mt.", ["CHF 102.60", "CHF 101.30", "CHF 83.50"], 2],
            ["★ Brille", ["CHF 300", "CHF 150", "CHF 200"], 0],
            ["★ Fitness", ["CHF 200", "–", "CHF 100"], 0],
            ["Rückerstattung / Jahr", ["CHF 550", "CHF 200", "CHF 0"], 0],
            ["Netto-Kosten / Jahr", ["CHF 681.20", "CHF 1'015.60", "CHF 1'002.00"], 0],
          ].map(([l, c, b], k) => (
            <T block f={0.4 + k * 0.35} key={l as string}>
              <span className={cn("grid grid-cols-[1.3fr_1fr_1fr_1fr] border-b border-[#E7E3EE] py-0.5", k === 4 && "font-bold")}>
                <span className="font-semibold">{l}</span>
                {(c as string[]).map((x, n) => (
                  <span key={n} className={cn("px-0.5", n === b && "rounded bg-[#FBDF95]")}>
                    {x}
                  </span>
                ))}
              </span>
            </T>
          ))}
        </div>
        <T block f={2.4} className="mt-1 flex items-center gap-1 rounded-md border border-[#E7E3EE] px-1.5 py-1 text-[5px]">
          <span className="flex-1">
            <b>Hinweise:</b> Versicherer A ist nach Rückerstattung am günstigsten, obwohl die Prämie höher ist.
          </span>
          <APill>↗ Vergleich live öffnen</APill>
        </T>
      </KvSlide>

      <KvSlide i={10} n={8} section={2} badge="Empfehlungen" icon="✅" title="Umsetzung & Wirkung">
        <div className="flex items-center gap-2">
          <T block f={0.3} className="relative h-[52px] w-[52px] shrink-0 rounded-full" >
            <span
              className="absolute inset-0 rounded-full"
              style={{ background: "conic-gradient(#1E8A5A 0 50%, #E07A1F 50% 66%, #D4A017 66% 83%, #DDD6E6 83% 100%)" }}
            />
            <span className="absolute inset-[7px] flex flex-col items-center justify-center rounded-full bg-white">
              <b className="text-[10px] leading-none">3/4</b>
              <span className="text-[3.8px] text-black/45 uppercase">umgesetzt</span>
            </span>
          </T>
          <div className="space-y-0.5 text-[5px]">
            {[
              ["#1E8A5A", "✓ umgesetzt", 3],
              ["#E07A1F", "○ gewünscht, noch offen", 1],
              ["#D4A017", "▮ später", 1],
              ["#DDD6E6", "? noch nicht entschieden", 1],
            ].map(([c, l, k]) => (
              <p key={l as string} className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-sm" style={{ background: c as string }} />
                {l} <b>{k}</b>
              </p>
            ))}
            <p className="text-[4.5px] text-black/45">6 Massnahmen besprochen · 4 von Lea gewünscht</p>
          </div>
        </div>
        <div className="mt-1 grid grid-cols-3 gap-1">
          {[
            ["📈", "Vermögen & Anlegen", "1 / 1 umgesetzt", 100],
            ["🏦", "Säule 3a", "1 / 1 umgesetzt", 100],
            ["⚕️", "Absicherung & Krankenkasse", "1 / 4 umgesetzt", 25],
          ].map(([ic, t, s, p], k) => (
            <T block f={0.9 + k * 0.3} key={t as string} className="rounded-md border border-[#E7E3EE] p-1">
              <p className="text-[5px] font-bold">
                {ic} {t}
              </p>
              <span className="mt-0.5 block h-1 rounded-full bg-[#EEE9F3]">
                <span className="block h-1 rounded-full bg-[#1E8A5A]" style={{ width: `${p}%` }} />
              </span>
              <p className="mt-0.5 text-[4.5px] font-semibold">{s}</p>
            </T>
          ))}
        </div>
        <T block f={1.9} className="mt-1 rounded-md border border-[#F1D9A6] bg-[#FFFBF0] p-1 text-[4.8px]">
          <p className="text-[5.5px] font-bold">💡 Was bedeutet das für Lea Baumann?</p>
          <p className="grid grid-cols-[1.4fr_1fr_1fr_1fr] border-b border-[#F1D9A6] py-0.5 font-semibold text-black/45 uppercase">
            <span>Ziel – Prognose</span>
            <span>Heute</span>
            <span>Mit Umgesetztem</span>
            <span>Mit allen Gewünschten</span>
          </p>
          {[
            ["✈️ Auszeit", "× CHF 14'800", "✓ CHF 20'400", "✓ CHF 20'400"],
            ["🌅 Wunschpension", "× CHF 640'000", "× CHF 905'000", "✓ CHF 1'120'000"],
          ].map((r) => (
            <p key={r[0]} className="grid grid-cols-[1.4fr_1fr_1fr_1fr] py-0.5">
              {r.map((c, n) => (
                <span key={n} className={cn(c.startsWith("✓") && "text-[#1E8A5A]", c.startsWith("×") && "text-[#C2410C]", n === 3 && "font-bold")}>
                  {c}
                </span>
              ))}
            </p>
          ))}
        </T>
        <p className="mt-1 text-[5.5px] font-bold">📝 Empfehlungen im Detail</p>
        {[
          ["#1E8A5A", "Sparkonto für Reserven eröffnen", "✓ umgesetzt"],
          ["#1E8A5A", "Säule 3a eröffnen (Versicherer A)", "✓ umgesetzt"],
          ["#1E8A5A", "Krankenkasse 2027 optimieren", "✓ umgesetzt"],
          ["#E07A1F", "Erwerbsunfähigkeitsrente abschliessen", "○ gewünscht, noch offen"],
          ["#D4A017", "Zusatzversicherung anpassen", "▮ später"],
          ["#B9AFC6", "Unfall in der Krankenkasse einschliessen", "? noch nicht entschieden"],
        ].map(([c, t, s], k) => (
          <T block f={2.4 + k * 0.2} key={t} className="mt-0.5">
            <span className="flex items-center rounded border border-l-2 border-[#E7E3EE] px-1 py-px text-[5px]" style={{ borderLeftColor: c }}>
              <span className="flex-1 font-semibold">{t}</span>
              <span className="text-[4.5px] font-bold" style={{ color: c }}>
                {s}
              </span>
            </span>
          </T>
        ))}
      </KvSlide>

      <KvSlide i={11} n={9} section={2} badge="Empfehlungen" icon="💳" title="Abo wählen">
        <div className="flex gap-1">
          <span className="flex rounded-full border border-[#E7E3EE] p-0.5 text-[5px]">
            <span className="rounded-full px-1.5 text-white" style={{ background: AP }}>
              Einzel
            </span>
            <span className="px-1.5">Familie</span>
          </span>
          <span className="flex rounded-full border border-[#E7E3EE] p-0.5 text-[5px]">
            <span className="rounded-full px-1.5 text-white" style={{ background: AP }}>
              Monatlich
            </span>
            <span className="px-1.5">Jährlich</span>
          </span>
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {[
            ["Bronze", "10", "Jährlicher Check deiner Versicherungen", false],
            ["Silber", "16", "Dazu: Vorsorge- und Krankenkassen-Check", true],
            ["Gold", "29", "Dazu: Finanzplan jedes Jahr aktualisiert", false],
          ].map(([t, p, s, pop], k) => (
            <T block f={0.4 + k * 0.4} key={t as string}>
              <span className={cn("relative block rounded-lg border p-1.5", pop ? "border-2" : "border-[#E7E3EE]")} style={pop ? { borderColor: AP } : undefined}>
                {pop && (
                  <span className="absolute -top-1.5 right-1 rounded-full px-1 text-[4.5px] font-bold text-[#1B1530]" style={{ background: AG }}>
                    Beliebt
                  </span>
                )}
                <b className="block text-[6.5px]" style={{ color: AP }}>
                  {t}
                </b>
                <span className="block text-[10px] font-extrabold">
                  CHF {p}
                  <span className="text-[5px] font-normal text-black/45"> / Mt.</span>
                </span>
                <span className="mt-0.5 block text-[4.5px] leading-tight text-black/55">{s}</span>
                <span
                  className={cn("relative mt-1 block rounded-full py-0.5 text-center text-[5px] font-semibold", pop ? "text-white" : "border border-[#E7E3EE]")}
                  style={pop ? { background: AP } : undefined}
                >
                  Wählen
                  {pop && <NextClick />}
                </span>
              </span>
            </T>
          ))}
        </div>
        <p className="mt-1 text-[4.5px] text-black/45">Beispielpreise, ohne MWST.</p>
      </KvSlide>

      <KvSlide i={12} n={10} section={2} badge="Empfehlungen" icon="⭐" title="Bewertung & Weiterempfehlen">
        <div className="grid grid-cols-2 gap-1.5">
          <T block f={0.3} className="rounded-lg border border-[#E7E3EE] p-1.5 text-center">
            <p className="text-[6px] font-bold">Wie zufrieden bist du mit unserer Beratung?</p>
            <p className="mt-1 text-[10px] tracking-widest" style={{ color: AG }}>
              ★★★★★
            </p>
            <QrBox />
            <span className="mt-1 inline-block rounded-full px-2 py-0.5 text-[5px] font-semibold text-white" style={{ background: AP }}>
              Bewertung öffnen
            </span>
          </T>
          <T block f={1} className="rounded-lg p-1.5 text-center text-white" >
            <span className="block rounded-lg p-1.5" style={{ background: `linear-gradient(135deg, ${AP}, #8E3B91)` }}>
              <span className="block text-[6px] font-bold">Bist du bereit für den schnellsten Weg, uns weiterzuempfehlen?</span>
              <span className="mt-1 flex justify-center gap-0.5 text-[4.5px]">
                {["Schnell", "Einfach", "Tolle Belohnungen"].map((c) => (
                  <span key={c} className="rounded-full bg-white/20 px-1">
                    {c}
                  </span>
                ))}
              </span>
              <QrBox />
              <span className="relative mt-1 inline-block rounded-full px-2 py-0.5 text-[5px] font-semibold text-[#1B1530]" style={{ background: AG }}>
                Zum Empfehlungssystem!
                <NextClick />
              </span>
            </span>
          </T>
        </div>
      </KvSlide>

      {/* 13. Report */}
      <Scene i={13} className="flex flex-col bg-[#FAF8FC] text-[#1B1530]">
        <div className="flex items-center gap-1 border-b border-[#E7E3EE] bg-white px-2 py-1 text-[5.5px]">
          <b className="text-[7px]" style={{ color: AP }}>
            FinPath
          </b>
          <span>Lea Baumann</span>
          <APill>← Zurück zur Übersicht</APill>
          <span className="ml-auto">
            <APill on click>
              📥 Bericht exportieren (PDF)
            </APill>
          </span>
        </div>
        <div className="flex gap-2 bg-white px-2 py-0.5 text-[5.5px] font-semibold text-black/55">
          <span style={{ color: AP }}>Ist-Situation</span>
          <span>Sicherheitsszenarien</span>
          <span>Grundlagen</span>
        </div>
        <div className="p-2">
          <ACard>
            <p className="text-[9px] font-extrabold" style={{ color: AP }}>
              Lea Baumann
            </p>
            <p className="text-[5px] text-black/45">Bericht zur Finanz- und Vorsorgeberatung · 08.01.2027</p>
          </ACard>
          <ACard className="mt-1.5">
            <p className="text-[6.5px] font-bold">👤 Ausgangslage</p>
            <T block className="mt-1 rounded-lg p-1.5 text-white" >
              <span className="block rounded-lg p-1.5" style={{ background: AP }}>
                <span className="block text-[7.5px] font-bold">Im Alter fehlen rund CHF 3&apos;560 Rente pro Monat</span>
                <span className="mt-1 grid grid-cols-4 gap-1">
                  {[
                    ["CHF 2'773", "Rente heute absehbar"],
                    ["CHF 3'560", "Lücke zum Ziel pro Monat"],
                    ["CHF 2'037", "zusätzlich sparen pro Monat"],
                    ["56 %", "IV-Deckung bei Krankheit"],
                  ].map(([a, b]) => (
                    <span key={a} className="rounded bg-white/15 p-1">
                      <b className="block text-[7px]">{a}</b>
                      <span className="block text-[4.5px] text-white/80">{b}</span>
                    </span>
                  ))}
                </span>
              </span>
            </T>
            <p className="mt-1 text-[5px] text-black/55">
              Lea Baumann ist 36 Jahre alt, ledig, keine Kinder. Das Bruttoeinkommen beträgt CHF 95&apos;000 pro Jahr …
            </p>
          </ACard>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            <T block f={1}>
              <ACard className="p-1.5">
                <p className="text-[6px] font-bold">6 · Krankheit &amp; Krankenkasse</p>
                <p className="mt-0.5 text-[4.5px] text-black/55">Aus dem Krankenkassen-Vergleich übernommen:</p>
                <p className="mt-0.5 flex justify-between rounded bg-[#FBDF95] px-1 text-[5px]">
                  <span>Versicherer A · Netto-Kosten</span>
                  <b>CHF 681 / Jahr</b>
                </p>
                <p className="flex justify-between px-1 text-[5px]">
                  <span>Versicherer C</span>
                  <span>CHF 1&apos;002 / Jahr</span>
                </p>
              </ACard>
            </T>
            <T block f={1.6}>
              <ACard className="p-1.5">
                <p className="text-[6px] font-bold">8 · Vorsorge-Vergleiche</p>
                <p className="mt-0.5 text-[4.5px] text-black/55">Aus dem Vorsorge-Vergleich übernommen:</p>
                <p className="mt-0.5 flex justify-between rounded bg-[#FBDF95] px-1 text-[5px]">
                  <span>Versicherer A · Ø 5 J.</span>
                  <b>CHF 569&apos;405</b>
                </p>
                <p className="flex justify-between px-1 text-[5px]">
                  <span>Versicherer B</span>
                  <span>CHF 447&apos;336</span>
                </p>
              </ACard>
            </T>
          </div>
        </div>
      </Scene>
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
      <Scene i={0} className="flex flex-col bg-[#FAF8FC] text-[#1B1530]">
        <div className="flex items-center gap-1 border-b border-[#E7E3EE] bg-white px-2 py-1 text-[6px]">
          <b className="text-[8px]" style={{ color: AP }}>
            FinPath
          </b>
          <span>Bericht für Anna Muster</span>
        </div>
        <div className="space-y-1.5 p-2.5">
          <ACard className="text-center opacity-60">
            <p className="text-[8px] font-bold">Wie zufrieden bist du mit der Beratung?</p>
            <p className="mt-0.5 flex justify-center gap-0.5" style={{ color: AG }}>
              {[0, 1, 2, 3, 4].map((k) => (
                <Star key={k} className="h-3 w-3 fill-current" />
              ))}
            </p>
          </ACard>
          <div className="rounded-lg p-3 text-white" style={{ background: AP }}>
            <p className="text-[10px] font-semibold">Möchtest du uns weiterempfehlen? Wir machen es dir so einfach wie möglich.</p>
            <Button className="mt-2 text-[9px] text-[#1B1530]" >
              <span className="absolute inset-0 rounded-full" style={{ background: AG }} />
              <Share2 className="relative h-3 w-3" /> <span className="relative">Empfehlen</span>
            </Button>
          </div>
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

const sequences: Record<"advisely" | "peerly", { n: 6 | 9 | 14; path: string; label: string; body: ReactNode }> = {
  advisely: { n: 14, path: "Advisely · Kunden-Dossier Lea Baumann", label: "Ablauf", body: <AdviselyFlow /> },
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
    <div className={cn("fl-play font-sans", `fl-n${"n" in app ? app.n : 5}`)} aria-hidden="true">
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
