import { Bot, Check, FileText, MousePointer2, Paperclip, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * Looping "screen recording": Claude records a signed application in Finly, step by step.
 * Pure CSS animation (classes fl-s1 … fl-s9 and fl-h* in globals.css). Sample data only.
 * With reduced motion the final state is shown without animation.
 */

function Row({ label, value, step }: { label: string; value: string; step: number }) {
  return (
    <div className="grid grid-cols-[92px_1fr] items-center gap-2 border-b border-black/5 py-1.5 text-[10.5px]">
      <span className="text-black/50">{label}</span>
      <span className="relative h-5 rounded bg-[#f4f5fb]">
        <span className={cn("absolute inset-0 flex items-center px-2 font-medium text-black", `fl-s${step}`)}>{value}</span>
      </span>
    </div>
  );
}

export function AiDemo({ className }: { className?: string }) {
  return (
    <div className={cn("fl-demo font-sans", className)} aria-hidden="true">
      <div className="fl-window">
        <div className="flex items-center gap-2 border-b border-finly-navy/10 bg-[#f4f5fb] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f0868b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#8fd19e]" />
          <span className="ml-3 rounded-md bg-white px-3 py-0.5 text-[11px] text-finly-navy/50">app.finpath.ch</span>
          <span className="ml-auto flex items-center gap-1.5 text-[10px] font-semibold text-[#c2424a]">
            <span className="fl-pulse h-2 w-2 rounded-full bg-[#e5484d]" /> Aufnahme
          </span>
        </div>
        <div className="h-0.5 bg-finly-lilac/60">
          <span className="fl-loopbar block h-full bg-finly-gold" />
        </div>
        <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
          {/* Chat with Claude */}
          <div className="space-y-2.5 bg-brand-ink p-4 text-[10.5px] text-white">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-white/50 uppercase">
              <Bot className="h-3.5 w-3.5" /> Claude
            </p>
            <div className="fl-s1 ml-6 rounded-xl rounded-tr-sm bg-white/12 p-2.5">
              <p className="flex items-center gap-1.5 font-medium">
                <Paperclip className="h-3.5 w-3.5 text-brand-gold" /> Antrag_Hausrat.pdf
              </p>
              <p className="mt-1 text-white/75">Bitte bei Lea Baumann erfassen.</p>
            </div>
            <div className="relative mr-6">
              <div className="fl-h2 absolute flex gap-1 rounded-xl bg-brand-purple px-3 py-2.5">
                <span className="fl-pulse h-1.5 w-1.5 rounded-full bg-white" />
                <span className="fl-pulse h-1.5 w-1.5 rounded-full bg-white [animation-delay:0.2s]" />
                <span className="fl-pulse h-1.5 w-1.5 rounded-full bg-white [animation-delay:0.4s]" />
              </div>
              <div className="fl-s2 rounded-xl rounded-tl-sm bg-brand-purple p-2.5">
                Ich lese den Antrag, lege ihn im Dossier ab und fülle die Angaben aus.
              </div>
            </div>
            <div className="fl-s8 mr-6 rounded-xl rounded-tl-sm bg-brand-purple p-2.5">
              Fertig. Die Aufgabe für den Innendienst ist erstellt. Bitte prüfen und freigeben.
            </div>
          </div>

          {/* Finly application form */}
          <div className="bg-white p-4 text-black">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-semibold text-black">Antrag · Lea Baumann</p>
              <span className="relative inline-block h-4 w-20">
                <span className="fl-h6 absolute inset-0 flex items-center justify-end">
                  <span className="rounded bg-[#e7e7ea] px-1.5 py-0.5 text-[9px] font-semibold text-[#55566a] uppercase">Entwurf</span>
                </span>
                <span className="fl-s6 absolute inset-0 flex items-center justify-end">
                  <span className="rounded bg-[#fdeccb] px-1.5 py-0.5 text-[9px] font-semibold text-[#9a6a07] uppercase">Eingereicht</span>
                </span>
              </span>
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
            <div className="fl-s7 mt-2.5 rounded-lg border border-finly-navy/15 bg-[#f4f5fb] p-2">
              <p className="text-[10.5px] font-semibold">AM: Hausrat / Versicherer B</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[9.5px] text-black/55">
                <Sparkles className="h-3 w-3 text-finly-gold" /> Von Claude erstellt · Innendienst
              </p>
            </div>
            <div className="relative mt-3 flex justify-end">
              <span className="fl-h9 rounded-full bg-finly-navy px-4 py-1.5 text-[11px] font-semibold text-white">Freigeben</span>
              <span className="fl-s9 absolute right-0 flex items-center gap-1 rounded-full bg-emerald-600 px-4 py-1.5 text-[11px] font-semibold text-white">
                <Check className="h-3.5 w-3.5" /> Freigegeben
              </span>
              <MousePointer2 className="fl-cursor absolute top-3 right-8 h-5 w-5 fill-white text-black" />
            </div>
          </div>
        </div>
      </div>
      <ol className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] font-medium text-brand-ink/60">
        <li className="rounded-full bg-white px-2 py-1.5 ring-1 ring-brand-purple/10">1. Antrag rein</li>
        <li className="rounded-full bg-white px-2 py-1.5 ring-1 ring-brand-purple/10">2. Claude erfasst</li>
        <li className="rounded-full bg-brand-gold px-2 py-1.5 text-brand-ink">3. Du gibst frei</li>
      </ol>
    </div>
  );
}
