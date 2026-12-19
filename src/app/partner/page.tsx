import { ArrowRight, Plus } from "lucide-react";
import { AiSection } from "@/components/sections/AiSection";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import { partner as p, partnerMeta } from "@/content/pages";
import { links } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(partnerMeta, "/partner");

const brick = "flex flex-col items-center justify-center gap-2 rounded-2xl p-4 text-center text-sm font-semibold sm:h-28";

/** Building blocks stacked on the broker's office like bricks, topped by a dashed "more to follow" slot. */
function BlocksGraphic() {
  const [system, marketing, ki, innendienst, datenschutz] = p.blocks;
  const solid = (b: (typeof p.blocks)[number], dark: boolean, extra = "") => (
    <div
      className={`${brick} ${extra} ${
        dark
          ? "bg-brand-purple text-white shadow-[0_6px_0_var(--color-brand-purple-dark)]"
          : "bg-white text-brand-ink shadow-[0_6px_0_rgba(84,39,120,0.18)] ring-1 ring-brand-purple/15"
      }`}
    >
      <Icon name={b.icon} className={`h-6 w-6 ${dark ? "text-brand-gold" : "text-brand-purple"}`} />
      {b.title}
    </div>
  );
  return (
    <div className="relative mx-auto max-w-3xl" aria-hidden="true">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-4">
        <div className={`${brick} border-2 border-dashed border-brand-purple/25 text-brand-ink/60 sm:col-span-2 sm:col-start-2`}>
          <Icon name={p.later.icon} className="h-6 w-6" />
          {p.later.title}
          <span className="text-xs font-medium text-brand-ink/45">später</span>
        </div>
        <div className={`${brick} border-2 border-dashed border-brand-gold bg-brand-gold-soft/70 text-brand-ink sm:col-span-2`}>
          <Plus className="fl-pulse h-6 w-6 text-brand-purple" />
          {p.more}
        </div>
        {solid(marketing, false, "sm:col-span-2")}
        {solid(ki, true, "sm:col-span-2")}
        {solid(innendienst, false, "sm:col-span-2")}
        {solid(system, true, "col-span-2 max-sm:order-last sm:col-span-4")}
        {solid(datenschutz, false, "sm:col-span-2")}
      </div>
      <div className="mt-5 flex items-center justify-center gap-3 rounded-2xl bg-brand-ink p-5 text-white">
        <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
        <span className="font-semibold">Dein Beratungsbüro</span>
      </div>
    </div>
  );
}

export default function PartnerPage() {
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text}>
        <span className="mt-6 inline-flex rounded-full bg-brand-gold px-4 py-1.5 text-sm font-semibold text-brand-ink">{p.badge}</span>
      </PageHero>

      <section className="container-fp pb-20">
        <Reveal>
          <BlocksGraphic />
        </Reveal>
      </section>

      <section className="fp-slant bg-brand-mist">
        <div className="container-fp">
          <h2 className="h-section max-w-2xl">Die Bausteine</h2>
          <p className="lead mt-5 max-w-2xl">Du wählst, was du brauchst. Alles baut auf dem auf, was bei Finpath täglich läuft.</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.blocks.map((b, i) => (
              <li key={b.title}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <div className="card-s h-full p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-purple text-white">
                      <Icon name={b.icon} />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink/65">{b.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
            <li>
              <Reveal delay={0.12} className="h-full">
                <div className="h-full rounded-[1.75rem] border-2 border-dashed border-brand-purple/25 p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold-soft text-brand-purple">
                    <Icon name={p.later.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{p.later.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink/65">{p.later.text}</p>
                  <p className="mt-4 text-sm font-semibold text-brand-purple">{p.more} …</p>
                </div>
              </Reveal>
            </li>
          </ul>
        </div>
      </section>

      <AiSection ctaHref={links.partner} />

      <section className="container-fp py-20">
        <div className="relative overflow-hidden rounded-[2.5rem] p-10 text-center sm:p-14">
          <div className="fp-mesh absolute inset-0 -z-10" />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Interesse?</h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-ink/80">{p.ctaNote}</p>
          <SmartLink href={links.partner} className="btn-primary mt-8">
            {p.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </SmartLink>
        </div>
      </section>
    </>
  );
}
