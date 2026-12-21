import { Check } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { adviceFlow } from "@/content/home";

/** From analysis to after-sales: what Finly + KI does and what the advisor does. Home and Advisely page. */
export function AdviceFlowSection({ id }: { id?: string }) {
  return (
    <section id={id} className="container-fp scroll-mt-24 py-20">
      <Reveal>
        <div className="max-w-2xl">
          <p className="eyebrow">{adviceFlow.eyebrow}</p>
          <h2 className="h-section mt-4">{adviceFlow.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-brand-ink/70 sm:text-lg">{adviceFlow.text}</p>
        </div>
      </Reveal>

      <ol className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {adviceFlow.steps.map((s, i) => {
          const ai = s.who !== "Du";
          return (
            <li key={s.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <div
                  className={`h-full rounded-2xl p-5 ${
                    ai ? "bg-brand-purple text-white" : "border border-brand-purple/10 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        ai ? "bg-brand-gold text-brand-ink" : "bg-brand-gold-soft text-brand-purple"
                      }`}
                    >
                      <Icon name={s.icon} />
                    </span>
                    <span className={`text-xs font-semibold ${ai ? "text-white/50" : "text-brand-ink/40"}`}>{i + 1}</span>
                  </div>
                  <p className={`mt-4 text-xs font-semibold uppercase tracking-wide ${ai ? "text-brand-gold" : "text-brand-purple"}`}>
                    {s.who}
                  </p>
                  <h3 className="mt-1 font-semibold">{s.title}</h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${ai ? "text-white/75" : "text-brand-ink/70"}`}>{s.text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal>
        <div className="fp-frame mt-8 rounded-[2rem] bg-brand-gold-soft p-7 sm:p-9">
          <h3 className="text-xl font-semibold">{adviceFlow.role.title}</h3>
          <ul className="mt-5 grid gap-5 sm:grid-cols-3">
            {adviceFlow.role.points.map((p) => (
              <li key={p.title} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-purple text-brand-gold">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-1 text-sm text-brand-ink/70">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-brand-ink/55">{adviceFlow.note}</p>
        </div>
      </Reveal>
    </section>
  );
}
