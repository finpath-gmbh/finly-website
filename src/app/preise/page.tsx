import { ArrowRight } from "lucide-react";
import { PricingPlans, PricingServices } from "@/components/sections/Pricing";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, SectionHead } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import { pricing } from "@/content/home";
import { pricingMeta } from "@/content/pages";
import { links } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pricingMeta, "/preise");

export default function PricingPage() {
  const s = pricing.setup;
  return (
    <>
      <PageHero eyebrow={pricing.eyebrow} title={pricing.title} text={pricing.text} />

      <section className="container-fp pb-20">
        <PricingPlans />
      </section>

      <section className="fp-slant bg-brand-mist">
        <div className="container-fp">
          <Reveal>
            <SectionHead eyebrow={s.eyebrow} title={s.title} text={s.text} />
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {s.items.map((item, i) => (
              <li key={item.title} className={s.items.length % 2 === 1 && i === s.items.length - 1 ? "sm:col-span-2" : undefined}>
                <Reveal delay={(i % 2) * 0.06} className="h-full">
                  <div className="card-s h-full p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold-soft text-brand-purple">
                      <Icon name={item.icon} />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-brand-purple">{item.price}</p>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-brand-ink/55">Alle Preise in CHF, exkl. MWST.</p>
        </div>
      </section>

      <section className="container-fp py-20">
        <PricingServices />
      </section>

      <section className="container-fp pb-28">
        <div className="fp-lines-dark rounded-[2rem] bg-brand-purple p-8 text-center text-white sm:p-12">
          <h2 className="text-3xl font-bold tracking-tight">Starte gratis</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/75">Du kannst jederzeit auf eine Lizenz mit Support wechseln.</p>
          <SmartLink href={links.start} className="btn-gold mt-7">
            Kostenlos starten <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </SmartLink>
        </div>
      </section>
    </>
  );
}
