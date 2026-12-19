import type { ReactNode } from "react";
import {
  AtSign, Bell, Car, Check, CheckCircle2, ChevronDown, Clock, FileText, Folder, Phone, Plus, QrCode, Sparkles, Star,
  Upload, UserRound,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { Tag } from "./FinlyUI";
import { Button, Input, Scene, T } from "./flowParts";

/*
 * Walkthroughs of the Finly modules, five screens each (fl-n5).
 * The steps follow the real workflows in Finly (statuses and fields as in the app),
 * simplified, with made-up sample data only.
 */

/* --------------------------- shared parts --------------------------- */

function Head({ crumb, title, right }: { crumb: string; title: string; right?: ReactNode }) {
  return (
    <div className="mb-2.5 flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="truncate text-[8.5px] text-black/45">{crumb}</p>
        <p className="truncate text-[13px] font-semibold text-black">{title}</p>
      </div>
      {right}
    </div>
  );
}

function Navy({ children, className }: { children: ReactNode; className?: string }) {
  return <Button className={cn("rounded-md! bg-finly-navy px-2.5! py-1! text-[9.5px] text-white", className)}>{children}</Button>;
}

function Avatar({ i, tone = "navy" }: { i: string; tone?: "navy" | "gold" | "mint" }) {
  const c = { navy: "bg-finly-lilac text-finly-navy", gold: "bg-finly-gold/30 text-[#8a5a00]", mint: "bg-[#c9f4ec] text-[#13715f]" }[tone];
  return <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7.5px] font-semibold", c)}>{i}</span>;
}

function Box({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-lg bg-white p-2.5 shadow-[0_1px_8px_rgba(11,20,101,0.09)]", className)}>{children}</div>;
}

function Row({ k, children, className }: { k: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid grid-cols-[92px_minmax(0,1fr)] items-center gap-2 py-1", className)}>
      <span className="text-black/50">{k}</span>
      <span className="min-w-0">{children}</span>
    </div>
  );
}

/** A status path; `at` marks the current step, steps up to `at` appear one after the other. */
function Steps({ items, at, from = 0 }: { items: string[]; at: number; from?: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-1">
      {items.map((s, k) => {
        const done = k <= at;
        const chip = (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8.5px] font-semibold",
              k === at ? "bg-finly-navy text-white" : done ? "bg-[#d5f3e3] text-[#1f7a4c]" : "bg-black/5 text-black/40",
            )}
          >
            {done && k !== at && <Check className="h-2.5 w-2.5" />}
            {s}
          </span>
        );
        return (
          <li key={s} className="flex items-center gap-1">
            {done && k >= from ? <T f={(k - from) * 1.5}>{chip}</T> : chip}
            {k < items.length - 1 && <span className="h-px w-2 bg-black/20" />}
          </li>
        );
      })}
    </ol>
  );
}

function TaskCard({ title, who, due, prio, tags = [], f }: { title: string; who: string; due: string; prio?: string; tags?: string[]; f?: number }) {
  const card = (
    <div className="rounded-md border border-black/10 bg-white p-1.5 shadow-sm">
      <p className="truncate text-[9.5px] font-semibold">{title}</p>
      <div className="mt-1 flex flex-wrap items-center gap-1">
        <Avatar i={who} />
        <span className="text-[8.5px] text-black/50">{due}</span>
        {prio && <Tag tone={prio === "Hoch" ? "rot" : "arbeit"}>{prio}</Tag>}
        {tags.map((t) => (
          <Tag key={t} tone="navy">
            {t}
          </Tag>
        ))}
      </div>
    </div>
  );
  return f === undefined ? card : <T block f={f}>{card}</T>;
}

function Column({ name, tone, children, add }: { name: string; tone: string; children?: ReactNode; add?: boolean }) {
  return (
    <div className="min-w-0 rounded-lg bg-[#f4f5fb] p-1.5">
      <p className="mb-1.5 flex items-center justify-between">
        <Tag tone={tone}>{name}</Tag>
        {add && (
          <span className="relative">
            <Plus className="h-3.5 w-3.5 text-finly-navy" />
          </span>
        )}
      </p>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function Phone_({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-[132px] rounded-[18px] border-4 border-black bg-white p-1.5 shadow-lg", className)}>{children}</div>
  );
}

/* ------------------------------ Aufgaben ----------------------------- */

function TasksFlow() {
  return (
    <>
      <Scene i={0} className="p-3">
        <Head
          crumb="Aufgaben · Persönliche Aufgaben · Meine Aufgaben"
          title="Guten Morgen, Sara"
          right={<T className="rounded-full bg-finly-gold/25 px-2 py-0.5 text-[9px] font-semibold text-[#8a5a00]">Heute fällig: 2</T>}
        />
        <div className="grid grid-cols-3 gap-1.5 text-[9px]">
          <Column name="Todo" tone="navy" add>
            <TaskCard title="Rückruf Tim Weber" who="SK" due="Heute" prio="Hoch" />
            <TaskCard title="Unterlagen Lea Baumann" who="SK" due="Heute" prio="Mittel" />
          </Column>
          <Column name="In Bearbeitung" tone="arbeit">
            <TaskCard title="Antrag 3a einreichen" who="NF" due="20.12." tags={["AM"]} />
          </Column>
          <Column name="Erledigt" tone="erledigt">
            <TaskCard title="Jahresgespräch Roth" who="SK" due="18.12." />
          </Column>
        </div>
        <div className="mt-2.5 flex justify-end">
          <Navy>
            <Plus className="h-3 w-3" /> Aufgabe
          </Navy>
        </div>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Aufgaben · Neue Aufgabe" title="Aufgabe erstellen" />
        <div className="grid gap-2 text-[10px] sm:grid-cols-2">
          <Input label="Titel" value="Offerte Hausrat nachfassen" f={0} className="sm:col-span-2" />
          <Input label="Kunde" value="Lea Baumann" f={1.5} />
          <Input label="Fälligkeitsdatum" value="22.12.2026" f={2.5} />
          <Input label="Priorität" value="Hoch" f={3.5} />
          <Input label="Umfang" value="Kurz" f={4.5} />
          <Input label="Aufgabentyp" value="Statuscheck" f={5.5} className="sm:col-span-2" />
        </div>
        <div className="mt-3 flex justify-end">
          <Navy>Speichern</Navy>
        </div>
      </Scene>

      <Scene i={2} className="p-3">
        <Head crumb="Aufgaben · Offerte Hausrat nachfassen" title="Verantwortlich wechseln" />
        <Box className="text-[10px]">
          <Row k="Verantwortlicher Benutzer">
            <span className="relative block">
              <span className="flex items-center justify-between rounded border border-finly-navy/40 px-1.5 py-1">
                <span className="flex items-center gap-1">
                  <Avatar i="NF" tone="mint" /> <T>Nina Frei</T>
                </span>
                <ChevronDown className="h-3 w-3" />
              </span>
              <T block f={0.5} className="mt-1 rounded border border-black/10 bg-white text-[9.5px] shadow">
                {[
                  ["SK", "Sara Keller", false],
                  ["NF", "Nina Frei", true],
                  ["MR", "Marco Rossi", false],
                ].map(([i, n, on]) => (
                  <span key={n as string} className={cn("flex items-center gap-1.5 px-1.5 py-1", on && "bg-finly-lilac/60 font-semibold")}>
                    <Avatar i={i as string} /> {n} {on && <Check className="ml-auto h-3 w-3" />}
                  </span>
                ))}
              </T>
            </span>
          </Row>
          <Row k="Verantwortliches Team">
            <T f={3}>Innendienst</T>
          </Row>
          <Row k="Fälligkeitsdatum">22.12.2026</Row>
          <Row k="Zeitschätzung">
            <T f={4}>00:30</T>
          </Row>
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Speichern</Navy>
        </div>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Aufgaben · Offerte Hausrat nachfassen" title="Aktivität" />
        <Box className="text-[10px]">
          <div className="relative rounded border border-black/15 p-2">
            <T>
              <span className="rounded bg-finly-lilac px-1 font-semibold text-finly-navy">@Nina Frei</span> kannst du die Offerte bis Freitag
              einholen? Die Police liegt im Dossier.
            </T>
            <T block f={0.3} className="absolute top-7 left-2 w-36 rounded border border-black/10 bg-white text-[9px] shadow-md">
              <span className="flex items-center gap-1.5 bg-finly-lilac/60 px-1.5 py-1 font-semibold">
                <AtSign className="h-3 w-3" /> Nina Frei
              </span>
              <span className="flex items-center gap-1.5 px-1.5 py-1">
                <AtSign className="h-3 w-3" /> Marco Rossi
              </span>
            </T>
          </div>
          <div className="mt-2 flex justify-end">
            <Navy>Kommentieren</Navy>
          </div>
          <T block f={7} className="mt-2 flex items-center gap-2 rounded-md bg-[#f4f5fb] px-2 py-1.5">
            <Avatar i="SK" />
            <span className="min-w-0 flex-1 truncate">Sara Keller hat kommentiert · gerade eben</span>
          </T>
        </Box>
        <T block f={8} className="mt-2 ml-auto flex w-fit items-center gap-1.5 rounded-lg bg-finly-navy px-2.5 py-1.5 text-[9.5px] text-white shadow-lg">
          <Bell className="h-3 w-3 text-finly-gold" /> Nina Frei wurde benachrichtigt
        </T>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Aufgaben · Arbeitsbereich · Team Innendienst" title="Daily Check-in Innendienst" />
        <div className="grid grid-cols-3 gap-1.5 text-[9px]">
          <Column name="Todo" tone="navy">
            <TaskCard title="Police Roth ablegen" who="NF" due="23.12." />
          </Column>
          <Column name="In Bearbeitung" tone="arbeit">
            <TaskCard title="Offerte Hausrat nachfassen" who="NF" due="22.12." prio="Hoch" f={0} />
          </Column>
          <Column name="Erledigt" tone="erledigt">
            <TaskCard title="Antrag 3a einreichen" who="NF" due="20.12." tags={["AM"]} f={2} />
          </Column>
        </div>
        <T block f={4} className="mt-2.5 flex flex-wrap items-center gap-2 text-[9.5px]">
          <span className="flex items-center gap-1 rounded-full bg-[#f4f5fb] px-2 py-0.5">
            <Clock className="h-3 w-3" /> Verbrachte Zeit 25 Min.
          </span>
          <span className="flex items-center gap-1 rounded-full bg-[#d5f3e3] px-2 py-0.5 font-semibold text-[#1f7a4c]">
            <CheckCircle2 className="h-3 w-3" /> Als erledigt markiert
          </span>
        </T>
      </Scene>
    </>
  );
}

/* ------------------------- Einnahmen / Rechnung ---------------------- */

const invoiceSteps = ["Entwurf", "Eingereicht", "Akzeptiert", "Bezahlt"];

function InvoiceFlow() {
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Einnahmen · Rechnungen" title="Rechnungen" right={<Navy><Plus className="h-3 w-3" /> Rechnung</Navy>} />
        <Box className="text-[9.5px]">
          {[
            ["Honorar Vorsorgeberatung", "Daniel Roth", "erledigt", "Bezahlt", "480.00"],
            ["Abo Beratung 2027", "Julia Graf", "lila", "Akzeptiert", "290.00"],
            ["Courtage Hausrat", "Lea Baumann", "arbeit", "Eingereicht", "1’200.00"],
            ["Honorar Steuererklärung", "Tim Weber", "backlog", "Entwurf", "180.00"],
          ].map(([n, c, tone, st, chf]) => (
            <div key={n} className="grid grid-cols-[minmax(0,1fr)_auto_52px] items-center gap-2 border-b border-black/5 py-1.5 last:border-0">
              <span className="min-w-0 truncate">
                <span className="font-semibold">{n}</span> <span className="text-black/50">· {c}</span>
              </span>
              <Tag tone={tone}>{st}</Tag>
              <span className="text-right font-semibold">{chf}</span>
            </div>
          ))}
        </Box>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Einnahmen · Rechnungen · Neu" title="Honorar Finanzplanung" />
        <div className="grid gap-2 text-[10px] sm:grid-cols-2">
          <Input label="Kunde" value="Lea Baumann" f={0} />
          <Input label="Fälligkeitsdatum" value="18.01.2027" f={1} />
        </div>
        <Box className="mt-2 text-[9.5px]">
          <div className="grid grid-cols-[minmax(0,1fr)_60px] gap-1 border-b border-black/10 pb-1 font-semibold text-black/50">
            <span>Position</span>
            <span className="text-right">CHF</span>
          </div>
          {[
            ["Beratung Finanzplan, 2 Std. à 180.00", "360.00", 2],
            ["Analyse und Bericht, pauschal", "250.00", 3.5],
          ].map(([p, chf, f]) => (
            <T block key={p as string} f={f as number} className="grid grid-cols-[minmax(0,1fr)_60px] gap-1 py-1">
              <span className="truncate">{p}</span>
              <span className="text-right">{chf}</span>
            </T>
          ))}
          <T block f={5} className="space-y-0.5 border-t border-black/10 pt-1">
            <span className="flex justify-between text-black/55">
              <span>MWST 8,1 %</span> <span>49.41</span>
            </span>
            <span className="flex justify-between font-semibold">
              <span>Total</span> <span>659.41</span>
            </span>
          </T>
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Entwurf speichern</Navy>
        </div>
      </Scene>

      <Scene i={2} className="p-3">
        <Head crumb="Einnahmen · Honorar Finanzplanung" title="Prüfen" right={<Tag tone="backlog">Entwurf</Tag>} />
        <div className="grid gap-2.5 text-[9.5px] sm:grid-cols-[1fr_1fr]">
          <Box>
            <p className="text-[8.5px] font-semibold text-black/50">PDF-Vorschau</p>
            <div className="mt-1 space-y-0.5">
              {[80, 60, 90, 50].map((w, k) => (
                <span key={k} className="block h-1 rounded bg-black/10" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="mt-2 flex gap-2 border-t border-dashed border-black/30 pt-1.5">
              <QrCode className="h-11 w-11 text-black" strokeWidth={1.2} />
              <div className="text-[8px] leading-tight text-black/60">
                <p className="font-semibold text-black">Zahlteil</p>
                <p>Konto CH00 0000 0000 0000 0</p>
                <p>CHF 659.41</p>
              </div>
            </div>
          </Box>
          <Box className="space-y-1.5">
            {["Kunde und Adresse", "Positionen und MWST", "Konto für QR-Rechnung", "Fälligkeit 30 Tage"].map((c, k) => (
              <T block key={c} f={k * 1.3} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> {c}
              </T>
            ))}
            <div className="flex justify-end pt-1">
              <Navy>Einreichen</Navy>
            </div>
          </Box>
        </div>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Einnahmen · Honorar Finanzplanung" title="Status verfolgen" />
        <Steps items={invoiceSteps} at={3} from={1} />
        <Box className="mt-3 text-[9.5px]">
          {[
            ["19.12.2026", "Eingereicht, PDF liegt im Dossier", 0],
            ["21.12.2026", "Status: Akzeptiert", 1.5],
            ["08.01.2027", "Zahlung eingegangen: CHF 659.41", 3],
          ].map(([d, t, f]) => (
            <T block key={t as string} f={f as number} className="flex gap-2 border-b border-black/5 py-1.5 last:border-0">
              <span className="w-16 shrink-0 text-black/45">{d}</span>
              <span>{t}</span>
            </T>
          ))}
        </Box>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Einnahmen" title="Übersicht Januar 2027" />
        <div className="grid grid-cols-3 gap-2 text-[9.5px]">
          {[
            ["Bezahlt", "4’830", "text-emerald-700", 0],
            ["Offen", "1’470", "text-[#9a6a07]", 1],
            ["Erwartete Courtagen", "6’200", "text-finly-navy", 2],
          ].map(([k, chf, c, f]) => (
            <T block key={k as string} f={f as number}>
              <Box>
                <p className="text-black/50">{k}</p>
                <p className={cn("text-[14px] font-semibold", c as string)}>CHF {chf}</p>
              </Box>
            </T>
          ))}
        </div>
        <Box className="mt-2">
          <div className="flex h-16 items-end gap-1.5">
            {[30, 45, 38, 60, 52, 70, 64, 82].map((h, k) => (
              <T block key={k} f={3 + k * 0.4} className="flex h-full flex-1 flex-col justify-end">
                <span className="block rounded-t bg-finly-navy/80" style={{ height: `${h}%` }} />
              </T>
            ))}
          </div>
          <p className="mt-1 text-[8.5px] text-black/45">Einnahmen pro Monat (Beispielzahlen)</p>
        </Box>
      </Scene>
    </>
  );
}

/* ------------------------ Provisionen / Courtagen -------------------- */

const shares: [string, string, string, number, string][] = [
  ["Berater", "Sara Keller", "SK", 45, "540"],
  ["Teamleiter", "Marco Rossi", "MR", 10, "120"],
  ["Tippgeberin", "Anna Muster", "AM", 5, "60"],
  ["Pool", "Büro", "B", 30, "360"],
  ["Rückstellung", "Storno", "R", 10, "120"],
];

function CommissionFlow() {
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Verwaltung · Anträge" title="Antrag Hausrat · Lea Baumann" right={<Tag tone="arbeit">Eingereicht</Tag>} />
        <Box className="text-[10px]">
          <Row k="Versicherer">Beispiel Versicherung AG</Row>
          <Row k="Jahresprämie">CHF 312.40</Row>
          <Row k="Vergütung">
            <T>Courtage, jährlich</T>
          </Row>
          <Row k="Schätzwert">
            <T f={1.5}>CHF 1’200.00</T>
          </Row>
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Beteiligte erfassen</Navy>
        </div>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Antrag Hausrat · Beteiligte" title="Wer ist beteiligt?" right={<span className="text-[8.5px] text-black/45">Beispiel</span>} />
        <Box className="space-y-1.5 text-[9.5px]">
          {shares.map(([role, name, i, pct, chf], k) => (
            <T block key={role} f={k * 1.1} className="grid grid-cols-[20px_minmax(0,1fr)_64px_32px_34px] items-center gap-1.5">
              <Avatar i={i} tone={k > 2 ? "gold" : "navy"} />
              <span className="min-w-0 truncate">
                <span className="font-semibold">{role}</span> <span className="text-black/50">· {name}</span>
              </span>
              <span className="h-1.5 overflow-hidden rounded-full bg-finly-lilac/60">
                <span className="block h-full rounded-full bg-finly-navy" style={{ width: `${pct * 2}%` }} />
              </span>
              <span className="text-right text-black/55">{pct} %</span>
              <span className="text-right font-semibold">{chf}</span>
            </T>
          ))}
          <p className="flex justify-between border-t border-black/10 pt-1 font-semibold">
            <span>Verteilt</span> <span>100 % · CHF 1’200</span>
          </p>
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Speichern</Navy>
        </div>
      </Scene>

      <Scene i={2} className="p-3">
        <Head crumb="Antrag Hausrat · Lea Baumann" title="Policiert: Courtage erwartet" />
        <Steps items={["Offen", "Eingereicht", "Risikoprüfung", "Policiert"]} at={3} from={2} />
        <T block f={3} className="mt-3">
          <Box className="text-[10px]">
            <p className="font-semibold">Courtage Hausrat 2027</p>
            <Row k="Erwartet">CHF 1’200.00</Row>
            <Row k="Fällig">31.03.2027</Row>
            <Row k="Status">
              <Tag tone="arbeit">Eingereicht</Tag>
            </Row>
          </Box>
        </T>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Einnahmen · Courtage Hausrat 2027" title="Abrechnung eingetroffen" right={<T><Tag tone="erledigt">Bezahlt</Tag></T>} />
        <Box className="space-y-1 text-[9.5px]">
          {shares.slice(0, 3).map(([role, name, i, , chf], k) => (
            <T block key={role} f={1 + k} className="flex items-center gap-1.5">
              <Avatar i={i} /> <span className="flex-1">{name}</span> <span className="text-black/50">{role}</span>
              <span className="w-12 text-right font-semibold">{chf}</span>
              <CheckCircle2 className="h-3 w-3 text-emerald-600" />
            </T>
          ))}
          <T block f={4} className="flex items-center justify-between border-t border-black/10 pt-1 text-black/55">
            <span>Pool und Rückstellung gebucht</span> <span>480</span>
          </T>
        </Box>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Einnahmen · Meine Anteile" title="Sara Keller" />
        <Box className="text-[9.5px]">
          {[
            ["Courtage Hausrat · Baumann", "540", "erledigt", "Bezahlt"],
            ["Courtage Säule 3a · Roth", "910", "arbeit", "Erwartet"],
            ["Courtage KVG · Graf", "220", "arbeit", "Erwartet"],
          ].map(([n, chf, tone, st], k) => (
            <T block key={n} f={k} className="grid grid-cols-[minmax(0,1fr)_auto_44px] items-center gap-2 border-b border-black/5 py-1.5 last:border-0">
              <span className="truncate">{n}</span>
              <Tag tone={tone}>{st}</Tag>
              <span className="text-right font-semibold">{chf}</span>
            </T>
          ))}
        </Box>
        <T block f={3.5} className="mt-2 grid grid-cols-2 gap-2 text-[9.5px]">
          <Box>
            <p className="text-black/50">Erhalten</p>
            <p className="text-[14px] font-semibold text-emerald-700">CHF 540</p>
          </Box>
          <Box>
            <p className="text-black/50">Noch erwartet</p>
            <p className="text-[14px] font-semibold text-finly-navy">CHF 1’130</p>
          </Box>
        </T>
      </Scene>
    </>
  );
}

/* --------------------------- Anträge / Policen ----------------------- */

function PolicyFlow() {
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Verwaltung · Anträge · Neu" title="Antrag hochladen" right={<Tag tone="lila">KI Beta</Tag>} />
        <div className="grid gap-2.5 text-[10px] sm:grid-cols-[110px_minmax(0,1fr)]">
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-finly-navy/30 bg-[#f4f5fb] p-2 text-center">
            <Upload className="h-5 w-5 text-finly-navy" />
            <T className="mt-1 flex items-center gap-1 rounded bg-white px-1.5 py-0.5 text-[9px] shadow">
              <FileText className="h-3 w-3" /> Antrag_Hausrat.pdf
            </T>
          </div>
          <Box className="space-y-1">
            {[
              ["Dokument gelesen", 1.5],
              ["Anbieter erkannt: Beispiel Versicherung AG", 3],
              ["Sparte erkannt: Hausrat", 4.5],
              ["Vertragsdaten ausgelesen", 6],
            ].map(([t, f]) => (
              <T block key={t as string} f={f as number} className="flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-[#7a2aa8]" /> {t}
              </T>
            ))}
          </Box>
        </div>
        <div className="mt-2.5 flex justify-end">
          <Navy>Prüfen</Navy>
        </div>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Antrag Hausrat · Lea Baumann" title="Daten prüfen und freigeben" />
        <Box className="text-[10px]">
          {[
            ["Kunde", "Lea Baumann"],
            ["Versicherer", "Beispiel Versicherung AG"],
            ["Beginn", "01.01.2027"],
            ["Ablauf", "31.12.2029"],
            ["Jahresprämie", "CHF 312.40"],
          ].map(([k, val], n) => (
            <Row key={k} k={k}>
              <span className="flex items-center gap-1.5">
                <T f={n}>{val}</T>
                <span className="rounded bg-[#ecd2fb] px-1 text-[7.5px] font-semibold text-[#7a2aa8]">KI</span>
              </span>
            </Row>
          ))}
        </Box>
        <p className="mt-1.5 text-[8.5px] text-black/45">Du prüfst jedes Feld, bevor der Antrag weitergeht.</p>
        <div className="mt-1.5 flex justify-end">
          <Navy>Freigeben</Navy>
        </div>
      </Scene>

      <Scene i={2} className="p-3">
        <Head crumb="Antrag Hausrat · Lea Baumann" title="Status" />
        <Steps items={["Offen", "Eingereicht", "Risikoprüfung", "Policiert"]} at={3} from={1} />
        <T block f={5} className="mt-3">
          <TaskCard title="AM: Hausrat / Beispiel Versicherung" who="NF" due="Innendienst" tags={["AM"]} />
        </T>
        <T block f={6} className="mt-1.5 text-[9px] text-black/50">
          Aufgabe für den Innendienst automatisch erstellt.
        </T>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Verwaltung · Policen" title="Police Hausrat" right={<Tag tone="erledigt">Aktiv</Tag>} />
        <Box className="text-[10px]">
          <Row k="Policennummer">HR-2027-0142</Row>
          <Row k="Laufzeit">01.01.2027 – 31.12.2029</Row>
          <Row k="Kündigungsrecht">
            <T>jährlich, 3 Monate vor Ablauf</T>
          </Row>
          <Row k="Jahresprämie">CHF 312.40</Row>
          <Row k="Dokumente">
            <T f={2} className="flex items-center gap-1">
              <Folder className="h-3 w-3" /> Police, Antrag
            </T>
          </Row>
        </Box>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Aufgaben · Backlog" title="Fristen im Griff" />
        <T block>
          <Box className="text-[10px]">
            <p className="flex items-center gap-1.5 font-semibold">
              <Bell className="h-3.5 w-3.5 text-finly-navy" /> Ablauf Police HR-2027-0142
            </p>
            <p className="mt-1 text-black/65">
              Diese Police läuft in drei Monaten ab. Bitte prüfe mit der Kundin, ob der Vertrag verlängert oder eine neue Police gesucht
              werden soll.
            </p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <Avatar i="SK" /> <span className="text-[9px] text-black/50">fällig 30.09.2029</span>
              <Tag tone="arbeit">Mittel</Tag>
            </div>
          </Box>
        </T>
        <T block f={3} className="mt-2 text-[9px] text-black/50">
          Finly erstellt die Aufgabe automatisch vor Ablauf.
        </T>
      </Scene>
    </>
  );
}

/* ---------------------------- Ausschreibungen ------------------------ */

function TenderFlow() {
  const offers: [string, string, string, boolean][] = [
    ["Versicherer A", "1’184.00", "500", false],
    ["Versicherer B", "1’062.50", "500", true],
    ["Versicherer C", "1’211.80", "1’000", false],
  ];
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Kunden · Lea Baumann · Fahrzeuge" title="Aus der Analyse übernommen" />
        <Box className="text-[10px]">
          <p className="mb-1 flex items-center gap-1.5 font-semibold">
            <Car className="h-3.5 w-3.5" /> VW Golf, Jahrgang 2021
          </p>
          <Row k="Lenkerin">Lea Baumann, Ausweis seit 2007</Row>
          <Row k="Heute">Teilkasko, Selbstbehalt 1’000</Row>
          <Row k="Wunsch">
            <T>Vollkasko, Selbstbehalt 500</T>
          </Row>
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Ausschreibung erstellen</Navy>
        </div>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Verwaltung · Ausschreibung Motorfahrzeug" title="Versicherer anfragen" right={<Tag tone="navy">Offen</Tag>} />
        <Box className="space-y-1.5 text-[10px]">
          {["Versicherer A", "Versicherer B", "Versicherer C"].map((n, k) => (
            <span key={n} className="flex items-center gap-2">
              <T f={k} className="flex h-3.5 w-3.5 items-center justify-center rounded bg-finly-navy text-white">
                <Check className="h-2.5 w-2.5" />
              </T>
              {n}
            </span>
          ))}
          <p className="text-[9px] text-black/50">Fahrzeug, Lenker und Deckung gehen mit jeder Anfrage mit.</p>
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Offertanfragen erstellen</Navy>
        </div>
      </Scene>

      <Scene i={2} className="p-3">
        <Head crumb="Ausschreibung Motorfahrzeug" title="Offerten treffen ein" />
        <Box className="text-[9.5px]">
          <div className="grid grid-cols-[minmax(0,1fr)_64px_56px] gap-2 border-b border-black/10 pb-1 font-semibold text-black/50">
            <span>Versicherer</span>
            <span className="text-right">Prämie CHF</span>
            <span className="text-right">Selbstbehalt</span>
          </div>
          {offers.map(([n, p, sb], k) => (
            <T block key={n} f={k * 1.6} className="grid grid-cols-[minmax(0,1fr)_64px_56px] gap-2 py-1.5">
              <span>{n}</span>
              <span className="text-right">{p}</span>
              <span className="text-right">{sb}</span>
            </T>
          ))}
        </Box>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Ausschreibung Motorfahrzeug" title="Vergleich" />
        <div className="grid gap-1.5 text-[9.5px] sm:grid-cols-3">
          {offers.map(([n, p, sb, best]) => (
            <Box key={n} className={cn(best && "ring-2 ring-finly-gold")}>
              <p className="font-semibold">{n}</p>
              <p className="text-[13px] font-semibold">CHF {p}</p>
              <p className="text-black/50">Selbstbehalt {sb}</p>
              {best && (
                <T className="mt-1 inline-block rounded bg-finly-gold/30 px-1.5 py-0.5 text-[8.5px] font-semibold text-[#8a5a00]">Günstigste</T>
              )}
            </Box>
          ))}
        </div>
        <div className="mt-2.5 flex justify-end">
          <Navy>Offerte B wählen</Navy>
        </div>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Verwaltung · Anträge" title="Antrag aus Offerte B" right={<Tag tone="navy">Offen</Tag>} />
        <Box className="text-[10px]">
          <Row k="Versicherer">Versicherer B</Row>
          <Row k="Prämie">CHF 1’062.50</Row>
          <Row k="Daten">
            <T>aus Ausschreibung übernommen</T>
          </Row>
          <Row k="Ausschreibung">
            <T f={2}>
              <Tag tone="erledigt">Abgeschlossen</Tag>
            </T>
          </Row>
        </Box>
        <T block f={3.5} className="mt-2 text-[9px] text-black/50">
          Ersparnis gegenüber heute: CHF 148.30 pro Jahr (Beispiel).
        </T>
      </Scene>
    </>
  );
}

/* --------------------------------- Leads ----------------------------- */

function LeadsFlow() {
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Leads" title="Neue Leads" right={<Navy><Plus className="h-3 w-3" /> Lead</Navy>} />
        <Box className="text-[9.5px]">
          {[
            ["Julia Graf", "Kontaktformular", "Neu", "navy"],
            ["Daniel Roth", "Marketingkampagne", "Kontakt", "arbeit"],
            ["Eva Steiner", "Direktkontakt", "Warten", "backlog"],
          ].map(([n, src, st, tone]) => (
            <div key={n} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-1.5 border-b border-black/5 py-1.5 last:border-0">
              <span className="truncate font-semibold">{n}</span>
              <Tag tone="mint">{src}</Tag>
              <Tag tone={tone}>{st}</Tag>
            </div>
          ))}
        </Box>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Leads · Neu" title="Lead erfassen" />
        <div className="grid gap-2 text-[10px] sm:grid-cols-2">
          <Input label="Vorname" value="Tim" f={0} />
          <Input label="Nachname" value="Weber" f={1} />
          <Input label="Telefon" value="079 000 00 00" f={2} />
          <Input label="Quelle" value="Empfehlung von Lea Baumann" f={3} />
          <Input label="Berater" value="Sara Keller" f={4.5} className="sm:col-span-2" />
        </div>
        <div className="mt-2.5 flex justify-end">
          <Navy>Speichern</Navy>
        </div>
      </Scene>

      <Scene i={2} className="grid items-center gap-3 p-3 sm:grid-cols-[140px_minmax(0,1fr)]">
        <Phone_>
          <p className="text-center text-[8px] text-black/45">Finly · Lead</p>
          <p className="mt-1 text-center text-[10px] font-semibold">Tim Weber</p>
          <T block className="mx-auto mt-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
            <Phone className="h-4 w-4" />
          </T>
          <T block f={1} className="mt-1 text-center text-[8px] text-black/50">
            Anruf läuft · 03:12
          </T>
        </Phone_>
        <Box className="text-[10px]">
          <p className="mb-1 font-semibold">Interaktion erfassen</p>
          <Row k="Art">
            <T f={2}>Telefon</T>
          </Row>
          <Row k="Interesse">
            <T f={3} className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className={cn("h-3 w-3", s <= 4 ? "fill-finly-gold text-finly-gold" : "text-black/20")} />
              ))}
            </T>
          </Row>
          <Row k="Notiz">
            <T f={4}>Erstgespräch am 08.01.2027</T>
          </Row>
          <div className="mt-1 flex justify-end">
            <Navy>Speichern</Navy>
          </div>
        </Box>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Leads · Tim Weber" title="Status und Potenzial" />
        <Steps items={["Neu", "Kontakt", "Warten", "Abgeschlossen"]} at={1} from={1} />
        <Box className="mt-3 text-[10px]">
          <p className="mb-1 font-semibold">Potenzial</p>
          <Row k="Thema">
            <T f={1.5}>Säule 3a eröffnen</T>
          </Row>
          <Row k="Schätzwert">
            <T f={2.5}>CHF 800</T>
          </Row>
          <Row k="Wahrscheinlichkeit">
            <T f={3.5}>60 %</T>
          </Row>
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Zum Kunden machen</Navy>
        </div>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Kunden" title="Tim Weber ist jetzt Kunde" right={<Tag tone="erledigt">Kunde</Tag>} />
        <Box className="space-y-1 text-[10px]">
          {["Kontaktdaten übernommen", "Quelle: Empfehlung von Lea Baumann", "Interaktionen und Potenzial übernommen"].map((t, k) => (
            <T block key={t} f={k} className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> {t}
            </T>
          ))}
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Analyse starten</Navy>
        </div>
      </Scene>
    </>
  );
}

/* ----------------------------- Kundendossier ------------------------- */

const dossierTabs = ["Übersicht", "Produkte", "Dokumente", "Analysen"];

function DossierTabs({ at }: { at: number }) {
  return (
    <div className="mb-2 flex gap-1 overflow-hidden text-[9px]">
      {dossierTabs.map((t, k) => (
        <span key={t} className={cn("rounded-full px-2 py-0.5", k === at ? "bg-finly-navy font-semibold text-white" : "bg-[#f4f5fb] text-black/55")}>
          {t}
        </span>
      ))}
    </div>
  );
}

function DossierFlow() {
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Kunden" title="Lea Baumann" right={<Avatar i="LB" tone="gold" />} />
        <DossierTabs at={0} />
        <div className="grid gap-2 text-[9.5px] sm:grid-cols-3">
          <Box>
            <p className="font-semibold">Profil</p>
            <p className="text-black/55">38 Jahre, Zürich</p>
            <p className="text-black/55">Pflegefachfrau, 80 %</p>
          </Box>
          <T block>
            <Box>
              <p className="font-semibold">Geplant</p>
              <p className="text-black/55">Jahresgespräch 12.01.</p>
            </Box>
          </T>
          <T block f={1}>
            <Box>
              <p className="font-semibold">Potenzial</p>
              <p className="text-black/55">Säule 3a · CHF 900</p>
            </Box>
          </T>
        </div>
        <div className="mt-2.5 flex justify-end">
          <Navy>Produkte</Navy>
        </div>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Kunden · Lea Baumann" title="Produkte" />
        <DossierTabs at={1} />
        <Box className="text-[9.5px]">
          {[
            ["KVG", "Beispiel Kasse", "31.12.2026", "rot"],
            ["Hausrat", "Beispiel Versicherung AG", "31.12.2029", "erledigt"],
            ["Motorfahrzeug", "Versicherer B", "31.12.2027", "erledigt"],
          ].map(([s, v, d, tone], k) => (
            <T block key={s} f={k} className="grid grid-cols-[70px_minmax(0,1fr)_auto] items-center gap-2 border-b border-black/5 py-1.5 last:border-0">
              <span className="font-semibold">{s}</span>
              <span className="truncate text-black/55">{v}</span>
              <Tag tone={tone}>bis {d}</Tag>
            </T>
          ))}
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Interaktion planen</Navy>
        </div>
      </Scene>

      <Scene i={2} className="p-3">
        <Head crumb="Kunden · Lea Baumann" title="Interaktion planen" />
        <div className="grid gap-2 text-[10px] sm:grid-cols-2">
          <Input label="Art" value="Telefon" f={0} />
          <Input label="Geplant am" value="08.01.2027, 09:00" f={1} />
          <Input label="Notiz" value="KVG-Wechsel besprechen" f={2.5} className="sm:col-span-2" />
        </div>
        <div className="mt-2.5 flex justify-end">
          <Navy>Speichern</Navy>
        </div>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Kunden · Lea Baumann" title="Dokumente" />
        <DossierTabs at={2} />
        <div className="grid grid-cols-2 gap-1.5 text-[9.5px] sm:grid-cols-4">
          {[
            ["Policen", 4],
            ["Anträge", 2],
            ["Steuern", 3],
            ["Ausweise", 1],
          ].map(([n, c], k) => (
            <T block key={n as string} f={k}>
              <Box className="flex items-center gap-1.5">
                <Folder className="h-4 w-4 text-finly-navy" />
                <span className="flex-1 font-semibold">{n}</span>
                <span className="text-black/45">{c}</span>
              </Box>
            </T>
          ))}
        </div>
        <div className="mt-2.5 flex justify-end">
          <Navy>Analysen</Navy>
        </div>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Kunden · Lea Baumann" title="Analysen und Beratungen" />
        <DossierTabs at={3} />
        <Box className="text-[9.5px]">
          {[
            ["Bedarfsanalyse 2027", "12.01.2027", "Abgeschlossen", "erledigt"],
            ["Beratungsbericht (Advisely)", "12.01.2027", "Freigegeben", "lila"],
            ["Bedarfsanalyse 2026", "15.01.2026", "Abgeschlossen", "backlog"],
          ].map(([n, d, st, tone], k) => (
            <T block key={n} f={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-black/5 py-1.5 last:border-0">
              <span className="truncate">
                <span className="font-semibold">{n}</span> <span className="text-black/45">· {d}</span>
              </span>
              <Tag tone={tone}>{st}</Tag>
            </T>
          ))}
        </Box>
      </Scene>
    </>
  );
}

/* ------------------------------- Beratungen -------------------------- */

function ConsultationsFlow() {
  const week: [string, string, number][] = [
    ["Mo 11.01.", "Julia Graf", 100],
    ["Di 12.01.", "Tim Weber", 40],
    ["Di 12.01.", "Lea Baumann", 70],
  ];
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Beratungen" title="Diese Woche" />
        <Box className="text-[9.5px]">
          {week.map(([d, n, p], k) => (
            <T block key={n} f={k} className="grid grid-cols-[58px_minmax(0,1fr)_72px_28px] items-center gap-2 border-b border-black/5 py-1.5 last:border-0">
              <span className="text-black/50">{d}</span>
              <span className="truncate font-semibold">{n}</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-finly-lilac/60">
                <span className={cn("block h-full rounded-full", p === 100 ? "bg-emerald-500" : "bg-finly-gold")} style={{ width: `${p}%` }} />
              </span>
              <span className="text-right text-black/55">{p} %</span>
            </T>
          ))}
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Tim Weber öffnen</Navy>
        </div>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Beratungen · Tim Weber" title="Analyse zu 40 % erfasst" />
        <Box className="space-y-1 text-[9.5px]">
          {[
            ["Personalien", true],
            ["Ziele", true],
            ["Einkommen und Budget", false],
            ["Bestehende Policen", false],
          ].map(([t, ok]) => (
            <span key={t as string} className="flex items-center gap-1.5">
              {ok ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <Clock className="h-3.5 w-3.5 text-[#9a6a07]" />} {t}
            </span>
          ))}
          <T block f={2} className="rounded bg-finly-gold/20 px-1.5 py-1">
            Fehlt: Lohnausweis, Policen Hausrat und Auto
          </T>
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Unterlagenliste senden</Navy>
        </div>
      </Scene>

      <Scene i={2} className="grid items-center gap-3 p-3 sm:grid-cols-[minmax(0,1fr)_140px]">
        <Box className="text-[10px]">
          <p className="mb-1 font-semibold">Erinnerung an den Kunden</p>
          <Row k="Kanal">
            <span className="flex gap-1">
              <span className="rounded bg-black/5 px-1.5">Mail</span>
              <T className="rounded bg-finly-navy px-1.5 text-white">SMS</T>
              <span className="rounded bg-black/5 px-1.5">WhatsApp</span>
            </span>
          </Row>
          <Row k="Termin">Di 12.01.2027, 14:00</Row>
        </Box>
        <Phone_>
          <p className="text-center text-[8px] text-black/45">SMS</p>
          <T block f={2} className="mt-1 rounded-lg bg-[#f1f1f4] p-1.5 text-[8.5px] leading-snug">
            Hallo Tim, morgen um 14:00 ist dein Termin mit Sara Keller. Bitte bring deinen Lohnausweis mit.
          </T>
        </Phone_>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Beratungen · Tim Weber" title="Vor dem Termin" />
        <Box className="text-[9.5px]">
          <span className="flex items-center justify-between">
            <span className="font-semibold">Analyse</span>
            <T className="font-semibold text-emerald-700">100 %</T>
          </span>
          <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-finly-lilac/60">
            <T block className="h-full w-full rounded-full bg-emerald-500" />
          </span>
          <T block f={2} className="mt-2 flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Unterlagen hochgeladen (3)
          </T>
          <T block f={3} className="mt-1 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#7a2aa8]" /> Beratungsbericht vorbereitet (Advisely, Beta)
          </T>
        </Box>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Beratungen · Tim Weber" title="Nach dem Termin" />
        <div className="grid grid-cols-2 gap-1.5 text-[9px]">
          <TaskCard title="Antrag Säule 3a" who="SK" due="15.01." prio="Hoch" f={0} />
          <TaskCard title="Offerte Hausrat" who="NF" due="19.01." f={1} />
          <TaskCard title="Rapport senden" who="SK" due="13.01." f={2} />
          <TaskCard title="Folgetermin Juni" who="SK" due="01.06." f={3} />
        </div>
        <T block f={4} className="mt-2 text-[9px] text-black/50">
          Alles hängt am Kunden: Termin, Analyse, Aufgaben.
        </T>
      </Scene>
    </>
  );
}

/* ------------------------- Dokumente und Vorlagen -------------------- */

function DocumentsFlow() {
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Kunden · Lea Baumann · Dokumente" title="Ablage" />
        <div className="grid grid-cols-2 gap-1.5 text-[9.5px] sm:grid-cols-4">
          {["Policen", "Anträge", "Steuern", "Ausweise"].map((n) => (
            <Box key={n} className={cn("flex items-center gap-1.5", n === "Steuern" && "ring-2 ring-finly-gold")}>
              <Folder className="h-4 w-4 text-finly-navy" /> <span className="font-semibold">{n}</span>
            </Box>
          ))}
        </div>
        <T block f={1} className="mt-2 flex items-center gap-1.5 rounded-lg border-2 border-dashed border-finly-navy/30 bg-[#f4f5fb] px-2 py-2 text-[9.5px]">
          <Upload className="h-3.5 w-3.5" /> Lohnausweis_2026.pdf → Steuern
        </T>
        <div className="mt-2.5 flex justify-end">
          <Navy>Aus Vorlage erstellen</Navy>
        </div>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Dokumente · Vorlagen" title="Vorlage wählen" />
        <div className="grid gap-1.5 text-[9.5px] sm:grid-cols-3">
          {["Kündigung", "Beratungsprotokoll", "Maklermandat"].map((n, k) => (
            <Box key={n} className={cn(k === 0 && "ring-2 ring-finly-navy")}>
              <FileText className="h-4 w-4 text-finly-navy" />
              <p className="mt-1 font-semibold">{n}</p>
              <p className="text-black/45">PDF-Vorlage</p>
            </Box>
          ))}
        </div>
        <div className="mt-2.5 flex justify-end">
          <Navy>Kündigung</Navy>
        </div>
      </Scene>

      <Scene i={2} className="p-3">
        <Head crumb="Vorlage Kündigung · Lea Baumann" title="Mit Kundendaten gefüllt" />
        <Box className="text-[9.5px] leading-relaxed">
          <p>
            <T>Lea Baumann</T>, <T f={1}>Musterweg 5, 8000 Zürich</T>
          </p>
          <p className="mt-1.5">Kündigung der Police Nr. <T f={2.5} className="rounded bg-finly-lilac px-1 font-semibold">KVG-55-1234</T></p>
          <p className="mt-1 text-black/60">
            Hiermit kündige ich die oben genannte Police auf den <T f={4} className="rounded bg-finly-lilac px-1 font-semibold">31.12.2026</T>.
          </p>
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>PDF erstellen</Navy>
        </div>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Vorlage Kündigung · Lea Baumann" title="PDF erstellt" />
        <div className="grid gap-2.5 text-[9.5px] sm:grid-cols-[110px_minmax(0,1fr)]">
          <T block className="mx-auto w-[96px] rounded border border-black/15 bg-white p-2 shadow">
            <FileText className="h-4 w-4 text-finly-navy" />
            {[90, 70, 85, 60, 75].map((w, k) => (
              <span key={k} className="mt-1 block h-1 rounded bg-black/10" style={{ width: `${w}%` }} />
            ))}
          </T>
          <Box className="space-y-1">
            {["Abgelegt in «Policen»", "Mit der Police KVG verknüpft", "Bereit zur Unterschrift"].map((t, k) => (
              <T block key={t} f={1.5 + k * 1.3} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> {t}
              </T>
            ))}
          </Box>
        </div>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Kunden · Lea Baumann · Dokumente · Policen" title="Policen" />
        <Box className="text-[9.5px]">
          {[
            ["Kuendigung_KVG_2026.pdf", "gerade eben"],
            ["Police_Hausrat_2027.pdf", "19.12.2026"],
            ["Police_Motorfahrzeug.pdf", "02.03.2026"],
          ].map(([n, d], k) => (
            <T block key={n} f={k} className="flex items-center gap-1.5 border-b border-black/5 py-1.5 last:border-0">
              <FileText className="h-3.5 w-3.5 text-finly-navy" /> <span className="flex-1 truncate">{n}</span>
              <span className="text-black/45">{d}</span>
            </T>
          ))}
        </Box>
      </Scene>
    </>
  );
}

/* ----------------------------- Teams und Rollen ---------------------- */

function TeamsFlow() {
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Teams" title="Dein Büro" right={<Navy><Plus className="h-3 w-3" /> Team</Navy>} />
        <div className="text-[9.5px]">
          <Box className="mx-auto w-fit font-semibold">Büro Keller Finanz</Box>
          <div className="mx-auto h-3 w-px bg-black/20" />
          <div className="grid grid-cols-2 gap-2">
            <Box>
              <p className="font-semibold">Beratung</p>
              <p className="text-black/50">3 Mitglieder</p>
            </Box>
            <Box>
              <p className="font-semibold">Innendienst</p>
              <p className="text-black/50">2 Mitglieder</p>
            </Box>
          </div>
        </div>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Teams · Neu" title="Unterteam erstellen" />
        <div className="grid gap-2 text-[10px] sm:grid-cols-2">
          <Input label="Name" value="Team Zürich" f={0} />
          <Input label="Übergeordnetes Team" value="Beratung" f={1.5} />
        </div>
        <div className="mt-2.5 flex justify-end">
          <Navy>Erstellen</Navy>
        </div>
      </Scene>

      <Scene i={2} className="p-3">
        <Head crumb="Teams · Beratung · Team Zürich" title="Mitglieder" />
        <Box className="text-[9.5px]">
          {[
            ["MR", "Marco Rossi", "Leiter"],
            ["SK", "Sara Keller", "Berater"],
            ["NF", "Nina Frei", "Innendienst"],
          ].map(([i, n, r], k) => (
            <T block key={n} f={k * 1.3} className="flex items-center gap-1.5 border-b border-black/5 py-1.5 last:border-0">
              <Avatar i={i} /> <span className="flex-1 font-semibold">{n}</span> <Tag tone="navy">{r}</Tag>
            </T>
          ))}
        </Box>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Teams · Rollen" title="Wer sieht was?" />
        <Box className="text-[9px]">
          <div className="grid grid-cols-[minmax(0,1fr)_44px_44px_52px] gap-1 border-b border-black/10 pb-1 font-semibold text-black/50">
            <span />
            <span className="text-center">Leiter</span>
            <span className="text-center">Berater</span>
            <span className="text-center">Innendienst</span>
          </div>
          {[
            ["Kunden des Teams", true, true, true],
            ["Aufgaben bearbeiten", true, true, true],
            ["Anträge erfassen", true, true, true],
            ["Team verwalten", true, false, false],
          ].map(([t, a, b, c], k) => (
            <T block key={t as string} f={k} className="grid grid-cols-[minmax(0,1fr)_44px_44px_52px] items-center gap-1 py-1">
              <span className="truncate">{t}</span>
              {[a, b, c].map((on, n) => (
                <span key={n} className="flex justify-center">
                  {on ? <Check className="h-3 w-3 text-emerald-600" /> : <span className="text-black/25">–</span>}
                </span>
              ))}
            </T>
          ))}
        </Box>
        <p className="mt-1.5 text-[8.5px] text-black/45">Vereinfachte Darstellung (Beispiel).</p>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Aufgaben · Arbeitsbereich · Team Zürich" title="Team-Board" />
        <div className="grid grid-cols-3 gap-1.5 text-[9px]">
          <Column name="Todo" tone="navy">
            <TaskCard title="Leads Januar verteilen" who="MR" due="04.01." f={0} />
          </Column>
          <Column name="In Bearbeitung" tone="arbeit">
            <TaskCard title="Antrag Säule 3a" who="SK" due="15.01." f={1} />
          </Column>
          <Column name="Erledigt" tone="erledigt">
            <TaskCard title="Police Roth ablegen" who="NF" due="23.12." f={2} />
          </Column>
        </div>
      </Scene>
    </>
  );
}

/* ---------------------------------- Pages ---------------------------- */

function PagesSide({ active }: { active: string }) {
  return (
    <div className="hidden w-28 shrink-0 space-y-0.5 border-r border-black/10 pr-2 text-[9px] sm:block">
      {["Abläufe", "Produkte", "Onboarding"].map((c) => (
        <p key={c} className={cn("flex items-center gap-1 rounded px-1.5 py-1", c === active ? "bg-finly-lilac font-semibold text-finly-navy" : "text-black/55")}>
          <Folder className="h-3 w-3" /> {c}
        </p>
      ))}
    </div>
  );
}

function PagesFlow() {
  return (
    <>
      <Scene i={0} className="flex gap-3 p-3">
        <PagesSide active="Abläufe" />
        <div className="min-w-0 flex-1">
          <Head crumb="Pages · Abläufe" title="Abläufe" right={<Navy><Plus className="h-3 w-3" /> Seite</Navy>} />
          <Box className="text-[9.5px]">
            {["KVG-Wechsel", "Neukunde aufnehmen", "Schaden melden"].map((t) => (
              <p key={t} className="flex items-center gap-1.5 border-b border-black/5 py-1.5 last:border-0">
                <FileText className="h-3.5 w-3.5 text-finly-navy" /> {t}
              </p>
            ))}
          </Box>
        </div>
      </Scene>

      <Scene i={1} className="flex gap-3 p-3">
        <PagesSide active="Abläufe" />
        <div className="min-w-0 flex-1 text-[10px]">
          <p className="text-[8.5px] text-black/45">Pages · Abläufe · Neue Seite</p>
          <T block className="text-[14px] font-semibold">Antrag einreichen</T>
          <T block f={2} className="mt-1.5 font-semibold">1. Antrag prüfen</T>
          <T block f={3} className="text-black/60">Unterschriften, Beginn und Prämie kontrollieren.</T>
          <T block f={4.5} className="mt-1 font-semibold">2. Im DMS ablegen</T>
          <T block f={5.5} className="text-black/60">PDF beim Kunden unter «Anträge» hochladen.</T>
        </div>
      </Scene>

      <Scene i={2} className="flex gap-3 p-3">
        <PagesSide active="Abläufe" />
        <div className="relative min-w-0 flex-1 text-[10px]">
          <p className="text-[14px] font-semibold">Antrag einreichen</p>
          <p className="mt-1.5 rounded border border-black/15 px-1.5 py-1 text-black/45">
            <T>/</T>
          </p>
          <T block f={0.5} className="mt-1 w-40 rounded border border-black/10 bg-white text-[9px] shadow-md">
            {["Überschrift", "Checkliste", "Tabelle", "Bild"].map((t, k) => (
              <span key={t} className={cn("block px-1.5 py-1", k === 1 && "bg-finly-lilac/60 font-semibold")}>
                {t}
              </span>
            ))}
          </T>
          <T block f={4} className="mt-1.5 space-y-0.5">
            {["Unterschriften vollständig", "Aufgabe für Innendienst erstellt"].map((c) => (
              <span key={c} className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded border border-finly-navy" /> {c}
              </span>
            ))}
          </T>
        </div>
      </Scene>

      <Scene i={3} className="flex gap-3 p-3">
        <PagesSide active="Abläufe" />
        <div className="min-w-0 flex-1">
          <Head crumb="Pages · Abläufe" title="Antrag einreichen" />
          <Box className="text-[10px]">
            <Row k="Sammlung">Abläufe · Team Innendienst</Row>
            <Row k="Favorit">
              <T>
                <Star className="h-3.5 w-3.5 fill-finly-gold text-finly-gold" />
              </T>
            </Row>
            <Row k="Status">
              <T f={2}>
                <Tag tone="erledigt">Veröffentlicht</Tag>
              </T>
            </Row>
          </Box>
          <div className="mt-2.5 flex justify-end">
            <Navy>Veröffentlichen</Navy>
          </div>
        </div>
      </Scene>

      <Scene i={4} className="flex gap-3 p-3">
        <PagesSide active="Abläufe" />
        <div className="min-w-0 flex-1 text-[10px]">
          <Head crumb="Pages · Abläufe" title="Antrag einreichen" right={<T className="text-[9px] text-black/45">12 Aufrufe</T>} />
          <T block f={1} className="flex items-center gap-1.5 rounded-md bg-[#f4f5fb] px-2 py-1.5">
            <UserRound className="h-3.5 w-3.5" /> Nina Frei liest die Seite
          </T>
          <T block f={2.5} className="mt-1.5 text-black/60">
            So arbeitet das ganze Team nach dem gleichen Ablauf.
          </T>
        </div>
      </Scene>
    </>
  );
}

/* ------------------------------- Reporting --------------------------- */

function ReportingFlow() {
  const lines: [string, number, string][] = [
    ["Krankenversicherung", 46, "128"],
    ["Sach und Haftpflicht", 30, "84"],
    ["Vorsorge und Leben", 16, "45"],
    ["Motorfahrzeug", 8, "22"],
  ];
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Reporting" title="Auswertung 2026" />
        <div className="grid grid-cols-3 gap-2 text-[9.5px]">
          {[
            ["Kunden", "212"],
            ["Policen", "279"],
            ["Mandate", "188"],
          ].map(([k, n], f) => (
            <T block key={k} f={f}>
              <Box>
                <p className="text-black/50">{k}</p>
                <p className="text-[15px] font-semibold">{n}</p>
              </Box>
            </T>
          ))}
        </div>
        <p className="mt-2 text-[8.5px] text-black/45">Beispielzahlen</p>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Reporting · Policen" title="Nach Sparte" />
        <Box className="space-y-1.5 text-[9.5px]">
          {lines.map(([n, p, c], k) => (
            <div key={n} className="grid grid-cols-[minmax(0,1fr)_90px_28px] items-center gap-2">
              <span className="truncate">{n}</span>
              <span className="h-2 overflow-hidden rounded-full bg-finly-lilac/60">
                <T block f={k} className="h-full">
                  <span className="block h-full rounded-full bg-finly-navy" style={{ width: `${p * 2}%` }} />
                </T>
              </span>
              <span className="text-right font-semibold">{c}</span>
            </div>
          ))}
        </Box>
      </Scene>

      <Scene i={2} className="p-3">
        <Head crumb="Reporting · Courtagen" title="Pro Berater" />
        <Box className="text-[9.5px]">
          <div className="flex h-20 items-end gap-3 px-2">
            {[
              ["SK", 80],
              ["MR", 62],
              ["LB", 45],
            ].map(([i, h], k) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <T block f={k} className="flex w-full flex-1 flex-col justify-end">
                  <span className="block rounded-t bg-finly-navy/80" style={{ height: `${h}%` }} />
                </T>
                <Avatar i={i as string} />
              </div>
            ))}
          </div>
        </Box>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Reporting · Versicherer" title="Volumen nach Versicherer" />
        <Box className="text-[9.5px]">
          {[
            ["Versicherer A", "31 %"],
            ["Versicherer B", "24 %"],
            ["Versicherer C", "18 %"],
            ["Übrige", "27 %"],
          ].map(([n, p], k) => (
            <T block key={n} f={k} className="flex justify-between border-b border-black/5 py-1.5 last:border-0">
              <span>{n}</span> <span className="font-semibold">{p}</span>
            </T>
          ))}
        </Box>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Reporting · FINMA" title="Jährliche Meldung" right={<Tag tone="arbeit">In Entwicklung</Tag>} />
        <Box className="border border-dashed border-finly-navy/30 text-[10px] text-black/55 shadow-none!">
          <p className="font-semibold text-black/70">FINMA-Reporting</p>
          <T block className="mt-1">
            Geplant: Die Zahlen für die jährliche Meldung als Versicherungsvermittler kommen direkt aus deinen Daten in Finly.
          </T>
        </Box>
      </Scene>
    </>
  );
}

/* ------------------------------ Maklermandat ------------------------- */

function MandateFlow() {
  return (
    <>
      <Scene i={0} className="p-3">
        <Head crumb="Analysen · Lea Baumann · Mandat" title="Versicherer auswählen" />
        <Box className="grid grid-cols-2 gap-1.5 text-[9.5px]">
          {["Versicherer A", "Versicherer B", "Versicherer C", "Krankenkasse D"].map((n, k) => (
            <span key={n} className="flex items-center gap-1.5">
              <T f={k} className="flex h-3.5 w-3.5 items-center justify-center rounded bg-finly-navy text-white">
                <Check className="h-2.5 w-2.5" />
              </T>
              {n}
            </span>
          ))}
        </Box>
        <div className="mt-2.5 flex justify-end">
          <Navy>Zur Unterschrift senden</Navy>
        </div>
      </Scene>

      <Scene i={1} className="p-3">
        <Head crumb="Mandat · Lea Baumann" title="Link gesendet" right={<Tag tone="arbeit">Zur Unterschrift</Tag>} />
        <Box className="space-y-1.5 text-[10px]">
          <T block className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-finly-navy" /> Link per SMS gesendet
          </T>
          <T block f={1.5} className="flex items-center gap-1.5">
            <AtSign className="h-3.5 w-3.5 text-finly-navy" /> Zusätzlich per Mail gesendet
          </T>
        </Box>
      </Scene>

      <Scene i={2} className="p-3">
        <Phone_>
          <p className="text-center text-[8px] font-semibold">Maklermandat</p>
          <div className="mt-1 space-y-0.5">
            {[90, 80, 95, 70, 85, 60].map((w, k) => (
              <span key={k} className="block h-1 rounded bg-black/15" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="mt-1.5 h-10 rounded border border-dashed border-finly-navy/40 p-1">
            <T block f={1} className="h-full">
              <svg viewBox="0 0 100 30" className="h-full w-full" aria-hidden="true">
                <path d="M4 22 C 14 4, 22 4, 20 20 S 36 28, 44 12 S 60 4, 62 18 S 80 26, 96 8" fill="none" stroke="#0b1465" strokeWidth="2" />
              </svg>
            </T>
          </div>
          <span className="mt-1 flex justify-center">
            <Navy className="text-[8px]!">Unterschreiben</Navy>
          </span>
        </Phone_>
      </Scene>

      <Scene i={3} className="p-3">
        <Head crumb="Mandat · Lea Baumann" title="Unterschrieben" right={<T><Tag tone="erledigt">Unterschrieben</Tag></T>} />
        <Box className="space-y-1.5 text-[10px]">
          <T block f={1} className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Signiertes PDF liegt im Dossier
          </T>
          <T block f={2.5} className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Mandat für 4 Versicherer gültig
          </T>
        </Box>
      </Scene>

      <Scene i={4} className="p-3">
        <Head crumb="Kunden · Lea Baumann" title="Mandatsprivilegien" />
        <Box className="text-[9.5px]">
          {[
            ["Versicherer A", "Für Beratung"],
            ["Versicherer B", "Für Beratung"],
            ["Versicherer C", "Informativ"],
            ["Krankenkasse D", "Für Beratung"],
          ].map(([n, p], k) => (
            <T block key={n} f={k} className="flex items-center justify-between border-b border-black/5 py-1.5 last:border-0">
              <span>{n}</span> <Tag tone={p === "Informativ" ? "backlog" : "navy"}>{p}</Tag>
            </T>
          ))}
        </Box>
      </Scene>
    </>
  );
}

/* --------------------------------- export ---------------------------- */

export const appFlows = {
  aufgaben: { nav: "aufgaben", path: "app.finpath.ch · Aufgaben", body: <TasksFlow /> },
  einnahmen: { nav: "einnahmen", path: "app.finpath.ch · Einnahmen", body: <InvoiceFlow /> },
  courtagen: { nav: "verwaltung", path: "app.finpath.ch · Verwaltung · Courtagen", body: <CommissionFlow /> },
  policen: { nav: "verwaltung", path: "app.finpath.ch · Verwaltung · Anträge", body: <PolicyFlow /> },
  ausschreibung: { nav: "verwaltung", path: "app.finpath.ch · Verwaltung · Ausschreibungen", body: <TenderFlow /> },
  leads: { nav: "leads", path: "app.finpath.ch · Leads", body: <LeadsFlow /> },
  dossier: { nav: "kunden", path: "app.finpath.ch · Kunden", body: <DossierFlow /> },
  beratungen: { nav: "beratungen", path: "app.finpath.ch · Beratungen", body: <ConsultationsFlow /> },
  dokumente: { nav: "kunden", path: "app.finpath.ch · Kunden · Dokumente", body: <DocumentsFlow /> },
  teams: { nav: "teams", path: "app.finpath.ch · Teams", body: <TeamsFlow /> },
  pages: { nav: "pages", path: "app.finpath.ch · Pages", body: <PagesFlow /> },
  reporting: { nav: "reporting", path: "app.finpath.ch · Reporting", body: <ReportingFlow /> },
  mandate: { nav: "analysen", path: "app.finpath.ch · Analysen · Mandat", body: <MandateFlow /> },
} as const;

export type AppFlowKey = keyof typeof appFlows;
