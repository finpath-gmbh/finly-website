import { ArrowRight, Check, ChevronDown, Sparkles } from "lucide-react";
import Link from "next/link";
import { AnalysisExplorer } from "@/components/mockups/AnalysisExplorer";
import { DashboardView, KanbanView, MandateView } from "@/components/mockups/FinlyUI";
import { ProgressCard, SignedCard } from "@/components/mockups/Mockups";
import { AiSection } from "@/components/sections/AiSection";
import { Todo } from "@/components/ui/LegalPage";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import {
  analysis, cta, faq, features, hero, homeMeta, journey, onboarding, practice, pricing, security, signature, values,
} from "@/content/home";
import { links } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(homeMeta, "/", { absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-28 sm:pt-40">
        <div className="fp-hero-band fp-mesh top-[-140px]! h-[520px]! sm:h-[560px]! lg:h-[640px]!" />
        <div className="container-fp relative grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div className="fp-enter">
            <p className="eyebrow mb-5">{hero.eyebrow}</p>
            <h1 className="text-[2.6rem] leading-[1.04] font-bold tracking-[-0.03em] sm:text-6xl lg:text-[4.4rem]">
              {hero.title}{" "}
              <span className="box-decoration-clone bg-linear-to-r from-brand-purple to-[#7b4aa6] bg-clip-text pb-[0.12em] text-transparent">
                {hero.highlight}
              </span>
            </h1>
            <p className="lead mt-6 max-w-xl">{hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SmartLink href={links.demo} className="btn-primary">
                {hero.primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SmartLink>
              <SmartLink href={links.app} className="btn-secondary">
                {hero.secondary.label}
              </SmartLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {hero.badges.map((badge) => (
                <li key={badge} className="flex items-center gap-2 text-sm font-medium text-brand-ink/70">
                  <Check className="h-4 w-4 text-brand-gold" aria-hidden="true" />
                  {badge}
                </li>
              ))}
            </ul>
          </div>
          <div className="fp-enter fp-delay-1 relative mx-auto w-full max-w-xl lg:max-w-none">
            <DashboardView />
            <ProgressCard className="absolute -top-10 -right-3 z-10 hidden sm:block lg:-right-8" />
            <SignedCard className="absolute -bottom-12 -left-3 z-10 sm:-left-8" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-fp pb-12">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="card-s card-s-hover h-full p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-purple-soft text-brand-purple">
                  <Icon name={v.icon} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/65">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Analysis */}
      <section id="analyse" className="fp-slant scroll-mt-16 bg-brand-mist">
        <div className="container-fp grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHead eyebrow={analysis.eyebrow} title={analysis.title} text={analysis.text} />
            <ul className="mt-8 space-y-5">
              {analysis.points.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gold text-brand-ink">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm text-brand-ink/65">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <AnalysisExplorer start="versicherungen" id="home" />
          </Reveal>
        </div>
      </section>

      {/* Signature */}
      <section id="unterschrift" className="container-fp scroll-mt-24 py-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <MandateView />
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <SectionHead eyebrow={signature.eyebrow} title={signature.title} text={signature.text} />
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {signature.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-brand-purple/10 bg-white p-5">
                  <span className="text-sm font-bold text-brand-gold">0{i + 1}</span>
                  <h3 className="mt-1 font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-brand-ink/65">{s.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Journey */}
      <section id="ablauf" className="fp-slant fp-lines-dark scroll-mt-16 bg-brand-purple text-white">
        <div className="container-fp">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-brand-gold!">{journey.eyebrow}</p>
              <h2 className="h-section mt-4 text-white!">{journey.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">{journey.text}</p>
            </div>
          </Reveal>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {journey.steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.06} className="relative h-full rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold text-brand-ink">
                      <Icon name={s.icon} />
                    </span>
                    <span className="text-xs font-semibold text-white/40">{i + 1} / {journey.steps.length}</span>
                  </div>
                  <h3 className="mt-4 font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section id="funktionen" className="container-fp scroll-mt-24 py-20">
        <Reveal>
          <SectionHead eyebrow={features.eyebrow} title={features.title} text={features.text} />
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <KanbanView />
            <Link href="/funktionen" className="btn-primary mt-8">
              {features.more} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {features.items.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={i * 0.05} className="h-full">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple-soft text-brand-purple">
                    <Icon name={f.icon} />
                  </span>
                  <h3 className="mt-3 font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-ink/65">{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Practice */}
      <section id="praxis" className="fp-slant scroll-mt-16 bg-brand-mist">
        <div className="container-fp grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <Reveal>
            <SectionHead eyebrow={practice.eyebrow} title={practice.title} text={practice.text} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {practice.points.map((p) => (
                <li key={p.title} className="rounded-2xl bg-white p-5 shadow-sm">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-brand-ink/65">{p.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl p-8 text-brand-ink">
              <div className="fp-mesh absolute inset-0 -z-10" />
              <span className="fl-chip bg-white/80 text-brand-purple">
                <Sparkles className="h-3 w-3" aria-hidden="true" /> {practice.partner.badge}
              </span>
              <h3 className="mt-4 text-2xl font-bold">{practice.partner.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink/80">{practice.partner.text}</p>
              <SmartLink href={practice.partner.href} className="btn-primary mt-6">
                {practice.partner.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SmartLink>
            </div>
          </Reveal>
        </div>
      </section>

      <AiSection id="ki" ctaHref="/partner" />

      {/* Security */}
      <section id="sicherheit" className="container-fp scroll-mt-24 py-20">
        <Reveal>
          <SectionHead eyebrow={security.eyebrow} title={security.title} text={security.text} center />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {security.items.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="card-s h-full p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold-soft text-brand-purple">
                  <Icon name={s.icon} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/65">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="preise" className="fp-slant scroll-mt-16 bg-brand-mist">
        <div className="container-fp">
          <Reveal>
            <SectionHead eyebrow={pricing.eyebrow} title={pricing.title} text={pricing.text} center />
          </Reveal>
          <div className="mx-auto mt-8 max-w-xl">
            <Todo>{pricing.todo}</Todo>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
            {pricing.plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.08}>
                <div
                  className={
                    plan.highlight
                      ? "relative h-full rounded-2xl bg-brand-purple p-7 text-white shadow-2xl shadow-brand-purple/30"
                      : "card-s h-full p-7"
                  }
                >
                  {plan.highlight && (
                    <span className="fl-chip absolute -top-3 left-7 bg-brand-gold text-brand-ink">Empfohlen</span>
                  )}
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
                  <SmartLink href={links.offer} className={plan.highlight ? "btn-gold mt-7 w-full" : "btn-secondary mt-7 w-full"}>
                    Offerte anfragen
                  </SmartLink>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-brand-ink/55">{pricing.note}</p>

          <div className="mx-auto mt-10 max-w-5xl">
            <h3 className="text-center text-xl font-bold">{pricing.addons.title}</h3>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {pricing.addons.items.map((a) => (
                <li key={a.name} className="card-s flex flex-wrap items-center justify-between gap-4 p-6">
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 font-semibold">
                      {a.name}
                      {a.badge && <span className="fl-chip bg-brand-gold-soft text-brand-ink">{a.badge}</span>}
                    </p>
                    <p className="mt-1 text-sm text-brand-ink/65">{a.text}</p>
                  </div>
                  {a.price === "TODO" ? (
                    <p className="text-right">
                      <span className="block font-bold">Preis folgt</span>
                      <span className="block text-xs font-semibold text-red-700">TODO: Preis festlegen</span>
                    </p>
                  ) : (
                    <p className="text-right whitespace-nowrap">
                      <span className="text-sm font-semibold">CHF </span>
                      <span className="text-2xl font-bold">{a.price}</span>
                      <span className="block text-xs text-brand-ink/55">{a.unit}</span>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <Reveal>
            <div className="mx-auto mt-14 max-w-5xl rounded-[2rem] border-2 border-dashed border-brand-purple/20 bg-white p-7 sm:p-9">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold">{pricing.services.title}</h3>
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
                    <h4 className="mt-3 font-semibold">{item.title}</h4>
                    <p className="mt-1 text-sm text-brand-ink/65">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Onboarding */}
      <section id="start" className="container-fp scroll-mt-24 py-20">
        <Reveal>
          <SectionHead eyebrow={onboarding.eyebrow} title={onboarding.title} />
        </Reveal>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {onboarding.steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.06} className="h-full border-t-2 border-brand-gold pt-5">
                <span className="text-3xl font-bold text-brand-purple/20">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-brand-ink/65">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-fp scroll-mt-24 pb-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow={faq.eyebrow} title={faq.title} />
          <div className="divide-y divide-brand-purple/10 border-y border-brand-purple/10">
            {faq.items.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-brand-purple transition group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-brand-ink/70">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-fp pb-28">
        <div className="relative overflow-hidden rounded-3xl px-8 py-14 text-center sm:px-16">
          <div className="fp-mesh absolute inset-0 -z-10" />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{cta.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-ink/80">{cta.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <SmartLink href={links.demo} className="btn-primary">
              {cta.primary} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SmartLink>
            <SmartLink href={links.app} className="btn-secondary">
              {cta.secondary}
            </SmartLink>
          </div>
        </div>
      </section>
    </>
  );
}
