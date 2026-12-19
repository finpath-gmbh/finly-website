import type { ReactNode } from "react";
import {
  AudioLines, Bot, Check, FileText, Mail, MessageCircle, MousePointer2, Paperclip, QrCode, Receipt, SquarePen, Sparkles,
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

export type SceneKey = "aufgabe" | "antrag" | "abo" | "mail" | "sprache" | "unterlagen";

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

/** Channel badge for connected inboxes. */
function Channel({ kind, className }: { kind: "whatsapp" | "mail"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8.5px] font-semibold",
        kind === "whatsapp" ? "bg-[#dcf8c6] text-[#128c4a]" : "bg-finly-lilac text-finly-navy",
        className,
      )}
    >
      {kind === "whatsapp" ? <MessageCircle className="h-2.5 w-2.5" /> : <Mail className="h-2.5 w-2.5" />}
      {kind === "whatsapp" ? "WhatsApp" : "Mail"}
    </span>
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
        <div className="fl-peek absolute inset-3 z-10 rounded-xl bg-white p-3 text-[9.5px] shadow-[0_10px_40px_rgba(11,20,101,0.25)] ring-1 ring-black/10">
          <p className="flex items-center justify-between text-[11px] font-semibold">
            Rechnungsvorschau <span className="text-black/40">Entwurf</span>
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-black/70">
            <p><span className="block text-black/40">Von</span>Dein Büro</p>
            <p><span className="block text-black/40">An</span>Familie Keller</p>
            <p><span className="block text-black/40">Leistung</span>Beratungsabo Familie, Januar</p>
            <p><span className="block text-black/40">Betrag</span>laut Preisliste</p>
          </div>
          <div className="mt-2 flex items-center gap-2 border-t border-dashed border-black/20 pt-2">
            <QrCode className="h-9 w-9 text-black" strokeWidth={1.4} />
            <p className="text-black/55">Zahlteil mit QR-Code. Wird erst nach deiner Freigabe versendet.</p>
          </div>
        </div>
      </>
    ),
  },
  mail: {
    nav: "kunden",
    path: "app.finpath.ch/kunden/marco-brunner",
    claude: {
      attachment: "Mail von Marco Brunner",
      request: "Er fragt, ob er die Franchise erhöhen soll. Antwort vorbereiten.",
      answer: "Ich prüfe seine Police und das Budget aus der Analyse und schreibe einen Entwurf.",
      done: "Entwurf liegt im Dossier. Gesendet wird erst, wenn du freigibst.",
    },
    main: (
      <>
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold">Marco Brunner · Notizen</p>
          <Status from="Offen" to="Entwurf" />
        </div>
        <div className="fl-s3 mt-2 rounded-lg bg-[#f4f5fb] p-2.5 text-[10px]">
          <p className="flex items-center gap-1.5 font-semibold">
            <Mail className="h-3.5 w-3.5 text-finly-navy" /> Eingang: Frage zur Franchise <Channel kind="mail" className="ml-auto" />
          </p>
          <p className="mt-1 text-black/55">«Lohnt sich eine höhere Franchise für mich?»</p>
        </div>
        <div className="mt-2 rounded-lg border border-black/10 p-2.5 text-[10px] leading-relaxed">
          <p className="fl-s4 font-semibold">Antwortentwurf</p>
          <p className="fl-s4 mt-1 text-black/70">Hallo Marco, mit deinem Budget aus der Analyse lohnt sich …</p>
          <p className="fl-s5 text-black/70">Ich schlage dir zwei Varianten vor und rufe dich am Donnerstag an.</p>
        </div>
        <TaskCard title="Rückruf Marco Brunner · Do 10:00" note="Von Claude vorgeschlagen" />
        <Approve label="Prüfen und senden" done="Gesendet" />
      </>
    ),
  },
  sprache: {
    nav: "beratungen",
    path: "app.finpath.ch/kunden/sandra-frei",
    claude: {
      attachment: "WhatsApp · Sprachnachricht 1:42",
      request: "Neue Sprachnachricht von Sandra Frei. Bitte ablegen und Antwort vorbereiten.",
      answer: "Transkript ist lokal erstellt. Ich lege die Notiz an, erstelle die Aufgabe und schreibe die Antwort.",
      done: "Antwort als WhatsApp-Entwurf bereit. Gesendet wird erst nach deiner Freigabe.",
    },
    main: (
      <>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] font-semibold">Sandra Frei · Nachrichten</p>
          <span className="flex gap-1">
            <Channel kind="whatsapp" />
            <Channel kind="mail" />
          </span>
        </div>
        <div className="mt-2 rounded-lg bg-[#efeae2] p-2 text-[10px]">
          <div className="fl-s1 flex max-w-[85%] items-center gap-2 rounded-lg rounded-tl-none bg-white px-2 py-1.5 shadow-sm">
            <AudioLines className="h-4 w-4 shrink-0 text-[#128c4a]" />
            <span className="flex h-3 flex-1 items-end gap-0.5">
              {[40, 70, 30, 90, 55, 80, 35, 65, 45, 85, 50, 30, 75, 60].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-[#128c4a]/60" style={{ height: `${h}%` }} />
              ))}
            </span>
            <span className="text-black/45">1:42</span>
          </div>
          <p className="fl-s2 mt-1.5 flex max-w-[85%] items-center gap-1.5 rounded-lg rounded-tl-none bg-white px-2 py-1.5 shadow-sm">
            <Mail className="h-3 w-3 text-finly-navy" /> Per Mail: PK-Ausweis.pdf
          </p>
          <p className="fl-s6 mt-1.5 ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-2 py-1.5 shadow-sm">
            Hallo Sandra, danke für deine Nachricht und den Ausweis. Ich schicke dir die Offerte für die Säule 3a bis Freitag. <span className="text-black/40">Entwurf</span>
          </p>
        </div>
        <div className="mt-2 rounded-lg border border-black/10 p-2.5 text-[10px] leading-relaxed">
          <p className="fl-s3 font-semibold">Notiz aus der Sprachnachricht · lokal transkribiert</p>
          <p className="fl-s4 mt-1 text-black/70">• Wünscht Offerte für Säule 3a</p>
          <p className="fl-s4 text-black/70">• PK-Ausweis per Mail erhalten, im Dossier abgelegt</p>
        </div>
        <TaskCard title="Offerte Säule 3a · Sandra Frei" note="Von Claude erstellt · Berater" />
        <Approve label="Per WhatsApp senden" done="Gesendet" />
      </>
    ),
  },
  unterlagen: {
    nav: "pages",
    path: "app.finpath.ch/pages/factsheets",
    claude: {
      request: "Mach ein Factsheet zur Säule 3a für Kundinnen und Kunden.",
      answer: "Ich schreibe einen Entwurf nach unserer Vorlage und lege ihn in den Pages ab.",
      done: "Der Entwurf ist bereit. Freigegeben wird von dir.",
    },
    main: (
      <>
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[13px] font-semibold">
            <SquarePen className="h-4 w-4 text-finly-navy" /> Factsheet Säule 3a
          </p>
          <Status from="Leer" to="Entwurf" />
        </div>
        <div className="mt-2 space-y-1.5 rounded-lg border border-black/10 p-2.5 text-[10px]">
          <p className="fl-s3 text-[12px] font-bold text-finly-navy">Säule 3a kurz erklärt</p>
          <p className="fl-s3 text-black/70">Steuern sparen und fürs Alter vorsorgen.</p>
          <div className="fl-s4 grid grid-cols-2 gap-1.5">
            <span className="rounded bg-finly-lilac/50 px-2 py-1.5 font-medium text-finly-navy">Für wen?</span>
            <span className="rounded bg-finly-lilac/50 px-2 py-1.5 font-medium text-finly-navy">Wie viel?</span>
            <span className="rounded bg-finly-lilac/50 px-2 py-1.5 font-medium text-finly-navy">Bank oder Versicherung?</span>
            <span className="rounded bg-finly-lilac/50 px-2 py-1.5 font-medium text-finly-navy">Bezug</span>
          </div>
          <p className="fl-s5 text-black/55">Quelle und Stand werden automatisch ergänzt.</p>
        </div>
        <TaskCard title="Review Factsheet Säule 3a" note="Von Claude erstellt · Marketing" />
        <Approve />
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
