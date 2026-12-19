import type { ReactNode } from "react";
import { Check, Link2, Mail, MessageCircle, MousePointer2, PenLine, Play, Smartphone } from "lucide-react";
import { cn } from "@/lib/cn";
import { FinlySideNav } from "./FinlyUI";

/*
 * Short looping walkthroughs for feature pages ("Leitvideo"), built from HTML and the same
 * CSS timing classes as the AI demo (fl-s1 … fl-s9, fl-click, fl-peek in globals.css).
 * Sample data only. With reduced motion the final state is shown.
 */

export type FlowKey = "peerly" | "mandate";

function Pick({ label, step }: { label: string; step: number }) {
  return (
    <li className="flex items-center gap-2 rounded-lg bg-[#f4f5fb] px-2 py-1.5">
      <span className="relative h-3.5 w-3.5 shrink-0 rounded border border-black/30">
        <Check className={cn("absolute inset-0 h-3.5 w-3.5 rounded bg-finly-navy p-0.5 text-white", `fl-s${step}`)} />
      </span>
      <Play className="h-3 w-3 text-finly-navy" />
      <span className="flex-1">{label}</span>
    </li>
  );
}

function PeerlyFlow() {
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">Empfehlungslink erstellen</p>
        <span className="rounded bg-finly-lilac px-1.5 py-0.5 text-[9px] font-semibold text-finly-navy uppercase">Peerly</span>
      </div>
      <div className="mt-2 grid gap-3 text-[10px] sm:grid-cols-2">
        <div>
          <p className="text-black/50">Für Kundin</p>
          <p className="fl-s1 mt-1 rounded-lg border border-finly-navy/30 px-2 py-1.5 font-semibold">Anna Muster</p>
          <p className="mt-2 text-black/50">Erklärvideos im Link</p>
          <ul className="mt-1 space-y-1">
            <Pick label="Wie läuft eine Beratung ab?" step={2} />
            <Pick label="Was kostet mich das?" step={3} />
            <Pick label="Wer ist meine Beraterin?" step={3} />
          </ul>
        </div>
        <div className="relative">
          <p className="text-black/50">Dein Link</p>
          <div className="relative mt-1 h-8 rounded-lg bg-[#f4f5fb]">
            <span className="fl-h4 absolute inset-0 flex items-center px-2 text-black/35">Noch kein Link</span>
            <span className="fl-s4 absolute inset-0 flex items-center gap-1.5 px-2 font-medium text-finly-navy">
              <Link2 className="h-3.5 w-3.5" /> Empfehlungslink von Anna Muster
            </span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <span className="rounded-full border border-finly-navy/30 py-1.5 text-center font-semibold text-finly-navy">Link kopieren</span>
            <span className="relative flex items-center justify-center gap-1 rounded-full bg-[#25d366] py-1.5 font-semibold text-white">
              <MessageCircle className="h-3 w-3" /> In WhatsApp teilen
              <MousePointer2 className="fl-click absolute top-3 left-1/2 h-5 w-5 fill-white text-black" />
            </span>
          </div>
          <p className="fl-s8 mt-3 flex items-center gap-1.5 rounded-lg bg-[#e8f7ec] px-2 py-1.5 font-semibold text-[#1f7a4c]">
            <Check className="h-3.5 w-3.5" /> Geteilt mit Lara per WhatsApp
          </p>
        </div>
      </div>
      <div className="fl-peek absolute inset-3 z-10 overflow-hidden rounded-xl text-[10px] shadow-[0_10px_40px_rgba(11,20,101,0.25)] ring-1 ring-black/10">
        <div className="flex items-center gap-2 bg-[#008069] px-2.5 py-1.5 text-white">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-[9px] font-semibold">LK</span>
          <span className="font-semibold">Lara Keller</span>
        </div>
        <div className="h-full space-y-1.5 bg-[#efeae2] p-2.5">
          <div className="ml-auto max-w-[75%] overflow-hidden rounded-lg rounded-tr-none bg-[#d9fdd3] shadow-sm">
            <div className="bg-finly-navy p-2 text-white">
              <p className="text-[8px] text-white/60">Empfehlung</p>
              <p className="font-semibold">Anna empfiehlt dir ihre Beraterin</p>
              <p className="mt-1 flex items-center gap-1 text-[8.5px] text-white/80">
                <Play className="h-2.5 w-2.5" /> 3 kurze Erklärvideos
              </p>
            </div>
            <p className="px-2 py-1">Schau dir das mal an, hat mir sehr geholfen! <span className="text-[8px] text-[#53bdeb]">✓✓</span></p>
          </div>
        </div>
      </div>
    </>
  );
}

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

const flows: Record<FlowKey, { nav: string; path: string; body: ReactNode }> = {
  peerly: { nav: "kunden", path: "app.finpath.ch · Peerly", body: <PeerlyFlow /> },
  mandate: { nav: "analysen", path: "app.finpath.ch/analysen · Mandat", body: <MandateFlow /> },
};

/** One looping walkthrough in a Finly window. */
export function FeatureFlow({ flow }: { flow: FlowKey }) {
  const f = flows[flow];
  return (
    <div className="fl-demo font-sans" aria-hidden="true">
      <div className="fl-window">
        <div className="flex items-center gap-2 border-b border-finly-navy/10 bg-[#f4f5fb] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f0868b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#8fd19e]" />
          <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-finly-navy/50">{f.path}</span>
          <span className="ml-auto flex shrink-0 items-center gap-1.5 text-[10px] font-semibold text-finly-navy/60">
            <Play className="h-3 w-3" /> Ablauf
          </span>
        </div>
        <div className="h-0.5 bg-finly-lilac/60">
          <span className="fl-loopbar block h-full bg-finly-gold" />
        </div>
        <div className="flex">
          <FinlySideNav active={f.nav} compact />
          <div className="relative min-h-[260px] min-w-0 flex-1 bg-white p-4 text-black">{f.body}</div>
        </div>
      </div>
    </div>
  );
}
