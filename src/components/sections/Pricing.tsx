import { Check } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { pricing } from "@/content/home";
import { links } from "@/content/site";

/** The four licences with note and the Advisely box. Used on /preise. */
export function PricingPlans() {
  return (
    <>
      <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-4">
        {pricing.plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.08}>
            <div
              className={
                plan.highlight
                  ? "relative h-full rounded-2xl bg-brand-purple p-7 text-white shadow-2xl shadow-brand-purple/30"
                  : "card-s h-full p-7"
              }
            >
              {plan.highlight && <span className="fl-chip absolute -top-3 left-7 bg-brand-gold text-brand-ink">Empfohlen</span>}
              <p className={plan.highlight ? "text-sm text-white/70" : "text-sm text-brand-ink/55"}>{plan.for}</p>
              <h3 className="mt-1 text-xl font-bold">{plan.name}</h3>
              {plan.price === "TODO" ? (
                <p className="mt-5">
                  <span className="text-2xl font-bold tracking-tight">Preis folgt</span>
                  <span className="mt-1 block text-xs font-semibold text-red-700">TODO: Preis festlegen</span>
                </p>
              ) : (
                <p className="mt-5 flex flex-wrap items-baseline gap-1">
                  <span className="text-sm font-semibold">CHF</span>
                  <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                  <span className={plan.highlight ? "text-sm text-white/70" : "text-sm text-brand-ink/55"}>{plan.unit}</span>
                </p>
              )}
              <ul className="mt-6 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
              <SmartLink href={links.start} className={plan.highlight ? "btn-gold mt-7 w-full" : "btn-secondary mt-7 w-full"}>
                Kostenlos starten
              </SmartLink>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-brand-ink/55">{pricing.note}</p>

      <div className="mx-auto mt-10 max-w-5xl">
        <div className="card-s flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:gap-6">
          <p className="shrink-0 text-sm font-semibold text-brand-purple">{pricing.included.title}</p>
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-semibold">
              {pricing.included.name}
              <span className="fl-chip bg-brand-gold-soft text-brand-ink">{pricing.included.badge}</span>
            </p>
            <p className="mt-1 text-sm text-brand-ink/65">{pricing.included.text}</p>
          </div>
        </div>
      </div>
    </>
  );
}

/** Additional services (data migration, AI setup, marketing ...). */
export function PricingServices() {
  return (
    <Reveal>
      <div className="mx-auto max-w-5xl rounded-[2rem] border-2 border-dashed border-brand-purple/20 bg-white p-7 sm:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">{pricing.services.title}</h2>
            <p className="mt-2 text-brand-ink/65">{pricing.services.text}</p>
          </div>
          <SmartLink href={links.offer} className="btn-secondary">
            Anfragen
          </SmartLink>
        </div>
        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pricing.services.items.map((item) => (
            <li key={item.title}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold-soft text-brand-purple">
                <Icon name={item.icon} />
              </span>
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-brand-ink/65">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
