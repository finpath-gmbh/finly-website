import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { AiDemo } from "@/components/mockups/AiDemo";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { ai } from "@/content/pages";

/** How Finpath works with Claude: flow, examples and privacy rules. Used on the home and partner pages. */
export function AiSection({ ctaHref, id }: { ctaHref: string; id?: string }) {
  return (
    <section id={id} className="fl-ai fp-slant fp-lines-dark scroll-mt-16 bg-brand-ink text-white">
      <div className="container-fp">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-gold!">{ai.eyebrow}</p>
            <h2 className="h-section mt-4 text-white!">{ai.title}</h2>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">{ai.text}</p>
          </div>
        </Reveal>

        <ol className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3" aria-label="Ablauf mit KI">
          {ai.flow.map((step, i) => (
            <li key={step} className="flex items-center gap-2 sm:gap-3">
              <span
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  i === 2 ? "bg-brand-gold text-brand-ink" : "bg-white/10 text-white ring-1 ring-white/20"
                }`}
              >
                {step}
              </span>
              {i < ai.flow.length - 1 && <ArrowRight className="h-4 w-4 text-white/40" aria-hidden="true" />}
            </li>
          ))}
        </ol>

        <Reveal>
          <div className="mt-12">
            <AiDemo id={`${id ?? "ai"}-demo`} />
          </div>
        </Reveal>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal delay={0.1}>
            <div className="h-full rounded-[2rem] bg-white p-7 text-brand-ink">
              <ShieldCheck className="h-8 w-8 text-brand-purple" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold">{ai.privacy.title}</h3>
              <ul className="mt-5 space-y-3">
                {ai.privacy.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <SmartLink href={ctaHref} className="btn-primary mt-7">
                {ai.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SmartLink>
            </div>
          </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {ai.examples.map((ex, i) => (
            <li key={ex.title} className={ai.examples.length % 2 === 1 && i === ai.examples.length - 1 ? "sm:col-span-2" : undefined}>
              <Reveal delay={i * 0.05} className="h-full">
                <label
                  htmlFor={`${id ?? "ai"}-demo-${ex.key}`}
                  data-scene-chip={ex.key}
                  className="block h-full cursor-pointer rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple text-brand-gold">
                    <Icon name={ex.icon} />
                  </span>
                  <h3 className="mt-3 font-semibold">{ex.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{ex.text}</p>
                  <span data-hint className="mt-2 inline-block text-xs font-semibold text-brand-gold">Aufnahme ansehen ↑</span>
                </label>
              </Reveal>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
