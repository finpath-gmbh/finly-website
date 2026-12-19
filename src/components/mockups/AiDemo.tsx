import type { ReactNode } from "react";
import {
  AudioLines, Bot, Check, FileText, Mail, MousePointer2, Paperclip, Receipt, Scissors, Sparkles,
} from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { ai } from "@/content/pages";
import { FinlySideNav } from "./FinlyUI";

/*
 * Looping "screen recordings" inside Finly: Claude works in a side panel, Finly fills up next to it.
 * One scene per AI example (ai.examples). Scenes switch with radio inputs and :has (globals.css),
 * so it works without JavaScript. Timing classes fl-s1 … fl-s9 / fl-h* restart when a scene is shown.
 * Sample data only. With reduced motion the final state is shown without animation.
 */

export type SceneKey = "aufgabe" | "antrag" | "abo" | "mail" | "sprache";

function Row({ label, value, step }: { label: string; value: string; step: number }) {
  return (
    <div className="grid grid-cols-[88px_1fr] items-center gap-2 border-b border-black/5 py-1.5 text-[10.5px]">
      <span className="text-black/50">{label}</span>
      <span className="relative h-5 rounded bg-[#f4f5fb]">
        <span className={cn("absolute inset-0 flex items-center truncate px-2 font-medium text-black", `fl-s${step}`)}>{value}</span>
      </span>
    </div>
  );
}

function Status({ from, to }: { from: string; to: string }) {
  return (
    <span className="relative inline-block h-4 w-24">
      <span className="fl-h6 absolute inset-0 flex items-center justify-end">
        <span className="rounded bg-[#e7e7ea] px-1.5 py-0.5 text-[9px] font-semibold text-[#55566a] uppercase">{from}</span>
      </span>
      <span className="fl-s6 absolute inset-0 flex items-center justify-end">
        <span className="rounded bg-[#fdeccb] px-1.5 py-0.5 text-[9px] font-semibold text-[#9a6a07] uppercase">{to}</span>
      </span>
    </span>
  );
}

function TaskCard({ title, note }: { title: string; note: string }) {
  return (
    <div className="fl-s7 mt-2.5 rounded-lg border border-finly-navy/15 bg-[#f4f5fb] p-2">
      <p className="text-[10.5px] font-semibold">{title}</p>
      <p className="mt-0.5 flex items-center gap-1.5 text-[9.5px] text-black/55">
        <Sparkles className="h-3 w-3 text-finly-gold" /> {note}
      </p>
    </div>
  );
}

function Approve({ label = "Freigeben", done = "Freigegeben" }: { label?: string; done?: string }) {
  return (
    <div className="relative mt-3 flex justify-end">
      <span className="fl-h9 rounded-full bg-finly-navy px-4 py-1.5 text-[11px] font-semibold text-white">{label}</span>
      <span className="fl-s9 absolute right-0 flex items-center gap-1 rounded-full bg-emerald-600 px-4 py-1.5 text-[11px] font-semibold text-white">
        <Check className="h-3.5 w-3.5" /> {done}
      </span>
      <MousePointer2 className="fl-cursor absolute top-3 right-8 h-5 w-5 fill-white text-black" />
    </div>
  );
}

/** A to-do line that Claude strikes through at step `step`. */
function Todo({ text, step }: { text: string; step: number }) {
  return (
    <li className="relative h-4">
      <span className={cn("absolute inset-0 truncate", `fl-h${step}`)}>• {text}</span>
      <span className={cn("absolute inset-0 truncate text-black/40 line-through", `fl-s${step}`)}>• {text}</span>
    </li>
  );
}

/** Task type tags as in Finly: a coloured pill per type. */
function TypeTag({ tone, children, className }: { tone: "green" | "yellow"; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[8.5px] font-semibold tracking-wide uppercase",
        tone === "green" ? "bg-[#16a34a] text-white" : "bg-[#facc15] text-black",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Swiss QR-bill sample: invoice on top, payment part with receipt below. No logo, sample data only. */
function QrInvoice() {
  const cells = [
    "1111111001011111110", "1000001010101000001", "1011101001101011101", "1011101110001011101", "1011101010101011101",
    "1000001001001000001", "1111111010101111111", "0000000110100000000", "1101011011011010110", "0110100101100101001",
    "1010111000110011010", "0011000111001101100", "1111111001010010101", "1000001011100111010", "1011101000111010001",
    "1011101101000101101", "1011101010111000110", "1000001001010110011", "1111111011001011101",
  ];
  return (
    <div className="fl-peek absolute inset-2 z-10 overflow-hidden rounded-lg bg-white text-[7.5px] leading-tight text-black shadow-[0_10px_40px_rgba(11,20,101,0.25)] ring-1 ring-black/10">
      <div className="flex justify-between gap-3 px-3 pt-2.5">
        <div>
          <p className="font-semibold">Dein Büro GmbH</p>
          <p className="text-black/60">Musterstrasse 1 · 8000 Zürich</p>
        </div>
        <div className="text-right text-black/60">
          <p>Familie Keller</p>
          <p>Beispielweg 5 · 8152 Glattbrugg</p>
        </div>
      </div>
      <div className="px-3 pt-2">
        <p className="text-[11px] font-bold text-finly-navy">Rechnung</p>
        <p className="text-black/55">Nr. 2027-0001 · Datum 01.01.2027 · zahlbar innert 30 Tagen</p>
        <div className="mt-1.5 flex justify-between border-y border-black/10 py-1">
          <span>Beratungsabo Familie, Januar 2027</span>
          <span className="font-semibold">gemäss Preisliste</span>
        </div>
      </div>
      <p className="mt-2 flex items-center gap-1 border-t border-dashed border-black/40 px-2 text-black/40">
        <Scissors className="-mt-1.5 h-2.5 w-2.5 bg-white" />
      </p>
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-2 px-3 pt-1 pb-2.5">
        <div className="border-r border-dashed border-black/40 pr-2">
          <p className="text-[8.5px] font-bold">Empfangsschein</p>
          <p className="mt-1 font-semibold">Konto / Zahlbar an</p>
          <p className="text-black/70">CH00 0000 0000 0000 0000 0 · Dein Büro GmbH</p>
          <p className="mt-1 font-semibold">Zahlbar durch</p>
          <p className="text-black/70">Familie Keller</p>
          <p className="mt-1 flex gap-3 font-semibold">
            <span>Währung<span className="block font-normal">CHF</span></span>
            <span>Betrag<span className="mt-0.5 block h-3 w-12 border border-dashed border-black/40" /></span>
          </p>
        </div>
        <div className="grid grid-cols-[auto_1fr] gap-2">
          <div>
            <p className="text-[8.5px] font-bold">Zahlteil</p>
            <span className="relative mt-1 grid h-[57px] w-[57px] grid-cols-[repeat(19,1fr)]">
              {cells.join("").split("").map((c, i) => (
                <span key={i} className={c === "1" ? "bg-black" : "bg-white"} />
              ))}
              <span className="absolute top-1/2 left-1/2 flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-black ring-1 ring-white">
                <span className="text-[8px] leading-none font-bold text-white">+</span>
              </span>
            </span>
          </div>
          <div>
            <p className="font-semibold">Konto / Zahlbar an</p>
            <p className="text-black/70">CH00 0000 0000 0000 0000 0 · Dein Büro GmbH</p>
            <p className="mt-1 font-semibold">Referenz</p>
            <p className="text-black/70">00 00000 00000 00000 00000 00000</p>
            <p className="mt-1 font-semibold">Zahlbar durch</p>
            <p className="text-black/70">Familie Keller</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Claude docked as a side panel inside Finly: request, typing, answer, final note. */
function ClaudePanel({ request, attachment, answer, done }: { request: string; attachment?: string; answer: string; done: string }) {
  return (
    <div className="space-y-2.5 border-l border-finly-navy/10 bg-[#faf9fd] p-3 text-[10.5px] text-black sm:w-[42%] sm:shrink-0">
      <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-brand-purple uppercase">
        <Bot className="h-3.5 w-3.5" /> Claude
      </p>
      <div className="fl-s1 ml-5 rounded-xl rounded-tr-sm bg-finly-lilac/70 p-2.5 text-finly-navy">
        {attachment && (
          <p className="flex items-center gap-1.5 font-medium">
            <Paperclip className="h-3.5 w-3.5" /> {attachment}
          </p>
        )}
        <p className={attachment ? "mt-1" : undefined}>{request}</p>
      </div>
      <div className="relative mr-5">
        <div className="fl-h2 absolute flex gap-1 rounded-xl bg-brand-purple px-3 py-2.5">
          <span className="fl-pulse h-1.5 w-1.5 rounded-full bg-white" />
          <span className="fl-pulse h-1.5 w-1.5 rounded-full bg-white [animation-delay:0.2s]" />
          <span className="fl-pulse h-1.5 w-1.5 rounded-full bg-white [animation-delay:0.4s]" />
        </div>
        <div className="fl-s2 rounded-xl rounded-tl-sm bg-brand-purple p-2.5 text-white">{answer}</div>
      </div>
      <div className="fl-s8 mr-5 rounded-xl rounded-tl-sm bg-brand-purple p-2.5 text-white">{done}</div>
    </div>
  );
}

const scenes: Record<SceneKey, { nav: string; path: string; claude: Parameters<typeof ClaudePanel>[0]; main: ReactNode }> = {
  aufgabe: {
    nav: "aufgaben",
    path: "app.finpath.ch/aufgaben?viewMode=table",
    claude: {
      request: "Aufgabe «Nachbearbeitung Familie Steiner» an Claude übergeben.",
      answer: "Ich arbeite die Punkte ab und schreibe den Stand in die Aktivität.",
      done: "Erledigt bis auf eine Mail. Sie liegt als Entwurf bereit. Die Aufgabe steht auf «Claude Freigabe».",
    },
    main: (
      <>
        <p className="text-[9.5px] text-black/45">Familie Steiner / Aufgaben / Nachbearbeitung</p>
        <p className="mt-1 text-[13px] font-semibold">Nachbearbeitung Beratung</p>
        <div className="mt-2 grid grid-cols-[88px_1fr] items-center gap-y-1.5 text-[10px]">
          <span className="text-black/50">Verantwortlich</span>
          <span className="relative h-4">
            <span className="fl-h1 absolute inset-0">Lena Meier</span>
            <span className="fl-s1 absolute inset-0 flex items-center gap-1 font-semibold text-brand-purple">
              <Bot className="h-3 w-3" /> Claude
            </span>
          </span>
          <span className="text-black/50">Aufgabentypen</span>
          <span className="relative flex h-4 items-center gap-1">
            <TypeTag tone="green">Nachbearbeitung</TypeTag>
            <span className="relative h-4 w-24">
              <TypeTag tone="yellow" className="fl-s6 absolute top-0 left-0">Claude Freigabe</TypeTag>
            </span>
          </span>
        </div>
        <div className="mt-2 rounded-lg border border-black/10 p-2.5 text-[10px]">
          <p className="font-semibold">Beschreibung</p>
          <ul className="mt-1 space-y-0.5 text-black/75">
            <Todo text="Beratungsprotokoll im Dossier ablegen" step={3} />
            <Todo text="Antrag Säule 3a erfassen und Aufgabe Innendienst" step={4} />
            <Todo text="Potenzial in der Aufgabe «Vorsorge» prüfen" step={5} />
            <li className="truncate">• Mail an Versicherer wegen Kündigung</li>
          </ul>
        </div>
        <div className="fl-s7 mt-2 rounded-lg bg-[#e8f7ec] p-2.5 text-[9.5px] leading-relaxed">
          <p className="flex items-center gap-1.5 font-semibold text-brand-purple">
            <Bot className="h-3 w-3" /> Claude · Aktivität
          </p>
          <p className="mt-1"><b>Erledigt:</b> Protokoll abgelegt, Antrag erfasst, Aufgabe für den Innendienst erstellt.</p>
          <p><b>Offen:</b> Mail an Versicherer liegt als Entwurf bereit.</p>
          <p><b>Nächster Schritt:</b> Du gibst die Mail frei.</p>
        </div>
        <Approve />
      </>
    ),
  },
  antrag: {
    nav: "verwaltung",
    path: "app.finpath.ch/verwaltung/antraege",
    claude: {
      attachment: "Antrag_Hausrat.pdf",
      request: "Bitte bei Lea Baumann erfassen.",
      answer: "Ich lese den Antrag, lege ihn im Dossier ab und fülle die Angaben aus.",
      done: "Fertig. Die Aufgabe für den Innendienst ist erstellt. Bitte prüfen und freigeben.",
    },
    main: (
      <>
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold">Antrag · Lea Baumann</p>
          <Status from="Entwurf" to="Eingereicht" />
        </div>
        <div className="mt-2">
          <Row label="Versicherer" value="Versicherer B" step={3} />
          <Row label="Sparte" value="Hausrat & Haftpflicht" step={4} />
          <Row label="Beginn" value="01.01.2027" step={4} />
          <Row label="Prämie / Jahr" value="CHF 386" step={5} />
          <Row label="Berater" value="Lena Meier" step={5} />
        </div>
        <p className="fl-s5 mt-2 flex items-center gap-1.5 text-[10px] font-medium text-finly-navy">
          <FileText className="h-3.5 w-3.5" /> Antrag_Hausrat.pdf im Dossier abgelegt
        </p>
        <TaskCard title="AM: Hausrat / Versicherer B" note="Von Claude erstellt · Innendienst" />
        <Approve />
      </>
    ),
  },
  abo: {
    nav: "einnahmen",
    path: "app.finpath.ch/einnahmen/abos",
    claude: {
      request: "Familie Keller hat das Beratungsabo abgeschlossen. Bitte anlegen.",
      answer: "Ich lege das Abo an, erstelle die erste Rechnung und protokolliere es in der Aufgabe.",
      done: "Erledigt. Rechnung als Entwurf bereit, Protokoll in der Aufgabe. Bitte prüfen.",
    },
    main: (
      <>
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold">Abo · Familie Keller</p>
          <Status from="Neu" to="Aktiv" />
        </div>
        <div className="mt-2">
          <Row label="Paket" value="Beratungsabo Familie" step={3} />
          <Row label="Start" value="01.01.2027" step={3} />
          <Row label="Zahlung" value="Monatlich" step={4} />
          <Row label="Betrag" value="laut Preisliste" step={4} />
        </div>
        <div className="fl-s5 relative mt-2 flex items-center justify-between rounded-lg border border-black/10 px-2.5 py-1.5 text-[10px]">
          <span className="flex items-center gap-1.5 font-medium">
            <Receipt className="h-3.5 w-3.5 text-finly-navy" /> QR-Rechnung Januar
          </span>
          <span className="rounded bg-[#e7e7ea] px-1.5 py-0.5 text-[9px] font-semibold text-[#55566a] uppercase">Entwurf</span>
          <MousePointer2 className="fl-click absolute top-2 left-24 h-5 w-5 fill-white text-black" />
        </div>
        <TaskCard title="AM: Abo / Finpath" note="Protokoll von Claude · Abo angelegt" />
        <Approve label="Rechnung freigeben" />
        <QrInvoice />
      </>
    ),
  },
  mail: {
    nav: "kunden",
    path: "Outlook · Posteingang",
    claude: {
      attachment: "Neue Mail von Marco Brunner",
      request: "Frage zur Franchise. Bitte prüfen und Antwort vorbereiten.",
      answer: "Ich vergleiche seine Franchise mit Priminfo und nehme das Budget aus der Analyse dazu.",
      done: "Vergleich in der Notiz, Antwort als Entwurf in Outlook. Gesendet wird erst nach deiner Freigabe.",
    },
    main: (
      <>
        <div className="grid grid-cols-[92px_1fr] overflow-hidden rounded-lg border border-black/10 text-[9.5px]">
          <div className="space-y-1 bg-[#f3f6fb] p-2 text-black/65 max-sm:hidden">
            <p className="font-semibold text-[#0f6cbd]">Posteingang</p>
            <p>Entwürfe</p>
            <p>Gesendet</p>
            <p>Archiv</p>
          </div>
          <div className="min-w-0 max-sm:col-span-2">
            <div className="relative h-9 border-b border-black/10">
              <div className="fl-h1 absolute inset-0 flex items-center px-2 text-black/35">Keine neuen Nachrichten</div>
              <div className="fl-s1 absolute inset-0 flex items-center gap-2 border-l-[3px] border-[#0f6cbd] bg-[#eaf2fc] px-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c7d9f2] text-[8px] font-semibold text-[#0f6cbd]">MB</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">Marco Brunner</span>
                  <span className="block truncate text-black/60">Frage zur Franchise</span>
                </span>
                <span className="text-black/40">09:14</span>
              </div>
            </div>
            <div className="fl-s2 border-b border-black/10 px-2 py-1.5 text-black/70">
              <p className="font-semibold text-black">Frage zur Franchise</p>
              <p className="mt-0.5">Hallo, lohnt sich für mich eine höhere Franchise? Ich war dieses Jahr kaum beim Arzt. Gruss Marco</p>
            </div>
            <div className="fl-s6 px-2 py-1.5">
              <p className="flex items-center justify-between text-black/45">
                <span>Antwort an Marco Brunner</span>
                <span className="rounded bg-[#e7e7ea] px-1 text-[8px] font-semibold uppercase">Entwurf</span>
              </p>
              <p className="mt-0.5 text-black/75">
                Hallo Marco, ich habe deine Franchise verglichen: Mit CHF 2&apos;500 statt CHF 300 sparst du bei deiner Kasse rund CHF 50 pro Monat. Bei deinem Budget passt das. Wollen wir es am Donnerstag kurz besprechen?
              </p>
            </div>
          </div>
        </div>
        <MousePointer2 className="fl-click absolute top-24 left-1/2 h-5 w-5 fill-white text-black" />
        <TaskCard title="Notiz: Franchise-Vergleich Priminfo" note="Von Claude abgelegt · Marco Brunner" />
        <Approve label="Prüfen und senden" done="Gesendet" />
        <div className="fl-peek absolute inset-3 z-10 overflow-hidden rounded-xl bg-white text-[9.5px] shadow-[0_10px_40px_rgba(11,20,101,0.25)] ring-1 ring-black/10">
          <div className="flex items-center gap-2 bg-[#f1f1f4] px-3 py-1.5 text-black/50">
            <span className="h-2 w-2 rounded-full bg-[#f0868b]" />
            <span className="h-2 w-2 rounded-full bg-brand-gold" />
            <span className="rounded bg-white px-2 py-0.5">priminfo.admin.ch</span>
          </div>
          <div className="p-3">
            <p className="text-[11px] font-semibold">Prämienvergleich Grundversicherung</p>
            <p className="mt-0.5 text-black/50">Erwachsene ab 26 · Hausarztmodell · mit Unfall: nein · Beispielwerte</p>
            <table className="mt-2 w-full text-left">
              <thead className="text-black/45">
                <tr>
                  <th className="py-1 font-medium">Franchise</th>
                  <th className="py-1 font-medium">Prämie / Monat</th>
                  <th className="py-1 font-medium">Max. Kosten / Jahr</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-black/10">
                  <td className="py-1">CHF 300</td>
                  <td className="py-1">CHF 392</td>
                  <td className="py-1">CHF 5&apos;704</td>
                </tr>
                <tr className="border-t border-black/10 bg-finly-gold/20 font-semibold">
                  <td className="py-1">CHF 2&apos;500</td>
                  <td className="py-1">CHF 341</td>
                  <td className="py-1">CHF 7&apos;292</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-2 flex items-center gap-1.5 text-finly-navy">
              <Sparkles className="h-3 w-3 text-finly-gold" /> Claude: Bei wenig Arztbesuchen ist die höhere Franchise günstiger.
            </p>
          </div>
        </div>
      </>
    ),
  },
  sprache: {
    nav: "kunden",
    path: "WhatsApp Business · Chats",
    claude: {
      attachment: "WhatsApp · Sprachnachricht 1:42",
      request: "Neue Sprachnachricht von Sandra Frei. Bitte ablegen und Antwort vorbereiten.",
      answer: "Transkript ist lokal erstellt. Ich lege die Notiz in Finly an, erstelle die Aufgabe und schreibe die Antwort.",
      done: "Antwort steht im Chat als Entwurf. Gesendet wird erst nach deiner Freigabe.",
    },
    main: (
      <>
        <div className="overflow-hidden rounded-lg border border-black/10 text-[10px]">
          <div className="flex items-center gap-2 bg-[#008069] px-2.5 py-1.5 text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-[9px] font-semibold">SF</span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">Sandra Frei</span>
              <span className="relative block h-3 text-[8.5px] text-white/75">
                <span className="fl-h2 absolute inset-0">nimmt auf …</span>
                <span className="fl-s2 absolute inset-0">online</span>
              </span>
            </span>
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[8px]">mit Finly verbunden</span>
          </div>
          <div className="space-y-1.5 bg-[#efeae2] p-2">
            <p className="mx-auto w-fit rounded bg-white/80 px-2 py-0.5 text-[8.5px] text-black/50">HEUTE</p>
            <p className="max-w-[80%] rounded-lg rounded-tl-none bg-white px-2 py-1 shadow-sm">
              Hallo Sandra, gerne. Schick mir einfach deinen PK-Ausweis. <span className="text-[8px] text-black/40">Mo 16:02</span>
            </p>
            <div className="fl-s1 flex max-w-[80%] items-center gap-2 rounded-lg rounded-tl-none bg-white px-2 py-1.5 shadow-sm">
              <AudioLines className="h-4 w-4 shrink-0 text-[#128c4a]" />
              <span className="flex h-3 flex-1 items-end gap-0.5">
                {[40, 70, 30, 90, 55, 80, 35, 65, 45, 85, 50, 30, 75, 60].map((h, i) => (
                  <span key={i} className="flex-1 rounded-sm bg-[#128c4a]/60" style={{ height: `${h}%` }} />
                ))}
              </span>
              <span className="text-[8px] text-black/40">1:42 · 09:41</span>
            </div>
            <p className="fl-s3 mx-auto w-fit rounded bg-[#fff5c4] px-2 py-0.5 text-[8.5px] text-black/60">
              Lokal transkribiert · Notiz in Finly abgelegt
            </p>
            <p className="fl-s9 ml-auto max-w-[80%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-2 py-1 shadow-sm">
              Hallo Sandra, danke für deine Nachricht. Die Offerte für die Säule 3a schicke ich dir bis Freitag.{" "}
              <span className="text-[8px] text-[#53bdeb]">09:46 ✓✓</span>
            </p>
          </div>
          <div className="relative flex h-8 items-center gap-2 bg-[#f0f2f5] px-2">
            <span className="relative h-6 flex-1 rounded-full bg-white">
              <span className="fl-h6 absolute inset-0 flex items-center px-2.5 text-black/35">Nachricht</span>
              <span className="fl-s6 fl-h9 absolute inset-0 flex items-center truncate px-2.5 text-black/80">
                Hallo Sandra, danke für deine Nachricht. Die Offerte …
              </span>
            </span>
          </div>
        </div>
        <div className="fl-s4 mt-2 rounded-lg border border-black/10 p-2 text-[9.5px]">
          <p className="font-semibold">Finly · Notiz Sandra Frei</p>
          <p className="text-black/65">Wünscht Offerte Säule 3a · PK-Ausweis kam per Mail und liegt im Dossier</p>
        </div>
        <Approve label="Per WhatsApp senden" done="Gesendet" />
      </>
    ),
  },
};

const sceneKeys = Object.keys(scenes) as SceneKey[];

/**
 * The recording window. With `only`, a single scene is shown (no tabs).
 * `id` keeps several demos on one page apart; labels elsewhere can target `${id}-${key}`.
 */
export function AiDemo({ id = "ai", only, className }: { id?: string; only?: SceneKey; className?: string }) {
  const keys = only ? [only] : sceneKeys;
  return (
    <div className={cn("fl-demo fl-ai font-sans", className)}>
      {keys.map((k, i) => (
        <input
          key={k}
          type="radio"
          name={`${id}-scene`}
          id={`${id}-${k}`}
          defaultChecked={i === 0}
          className="sr-only"
          data-scene={k}
          aria-label={`Aufnahme zeigen: ${ai.examples.find((e) => e.key === k)?.title}`}
        />
      ))}
      <div aria-hidden="true">
        {keys.map((k) => {
          const scene = scenes[k];
          return (
            <div key={k} data-scene-panel={k} className="fl-window">
              <div className="flex items-center gap-2 border-b border-finly-navy/10 bg-[#f4f5fb] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f0868b]" />
                <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#8fd19e]" />
                <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-finly-navy/50">{scene.path}</span>
                <span className="ml-auto flex shrink-0 items-center gap-1.5 text-[10px] font-semibold text-[#c2424a]">
                  <span className="fl-pulse h-2 w-2 rounded-full bg-[#e5484d]" /> Aufnahme
                </span>
              </div>
              <div className="h-0.5 bg-finly-lilac/60">
                <span className="fl-loopbar block h-full bg-finly-gold" />
              </div>
              <div className="flex flex-col sm:flex-row">
                <FinlySideNav active={scene.nav} compact />
                <div className="relative min-w-0 flex-1 bg-white p-4 text-black">{scene.main}</div>
                <ClaudePanel {...scene.claude} />
              </div>
            </div>
          );
        })}
      </div>
      {!only && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {ai.examples.map((ex) => (
            <li key={ex.key}>
              <label
                htmlFor={`${id}-${ex.key}`}
                data-scene-chip={ex.key}
                className="flex cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium text-white ring-1 ring-white/20 transition hover:bg-white/20"
              >
                <Icon name={ex.icon} className="h-3.5 w-3.5" /> {ex.title}
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
