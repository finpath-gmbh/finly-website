import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { View } from "@/components/mockups/FinlyUI";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, SectionHead } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import { featureGroups, features, featuresHero, featuresMeta, groupTexts } from "@/content/features";
import { links } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(featuresMeta, "/funktionen");

export default function FunktionenPage() {
  return (
    <>
      <PageHero eyebrow={featuresHero.eyebrow} title={featuresHero.title} text={featuresHero.text}>
        <nav aria-label="Funktionsgruppen" className="mt-8 flex flex-wrap gap-2">
          {featureGroups.map((group) => (
            <a key={group} href={`#${group.toLowerCase()}`} className="rounded-full border border-brand-purple/15 bg-white px-4 py-2 text-sm font-semibold text-brand-purple hover:bg-brand-purple-soft">
              {group}
            </a>
          ))}
        </nav>
      </PageHero>

      {featureGroups.map((group, gi) => (
        <section
          key={group}
          id={group.toLowerCase()}
          className={gi % 2 === 0 ? "scroll-mt-20 py-16" : "fp-slant scroll-mt-16 bg-brand-mist"}
        >
          <div className="container-fp">
            <SectionHead eyebrow={`${gi + 1} / ${featureGroups.length}`} title={group} text={groupTexts[group]} />
            <ul className="mt-12 grid gap-8 lg:grid-cols-2">
              {features
                .filter((f) => f.group === group)
                .map((f, i) => (
                  <li key={f.slug} className="min-w-0">
                    <Reveal delay={(i % 2) * 0.08} className="h-full">
                      <Link
                        href={`/funktionen/${f.slug}`}
                        className="card-s card-s-hover group flex h-full flex-col overflow-hidden"
                      >
                        <div className="pointer-events-none relative h-64 overflow-hidden bg-linear-to-br from-finly-lilac/60 to-white px-6 pt-6 sm:h-72">
                          <div className="origin-top-left scale-[0.82] sm:scale-90">
                            <View name={f.view} />
                          </div>
                          <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent" />
                        </div>
                        <div className="flex flex-1 flex-col p-7">
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple text-white">
                              <Icon name={f.icon} />
                            </span>
                            <h3 className="text-xl font-semibold">{f.title}</h3>
                          </div>
                          {f.status && (
                            <span className="mt-3 w-fit rounded-full bg-brand-gold-soft px-3 py-1 text-xs font-semibold text-brand-ink">
                              {f.status}
                            </span>
                          )}
                          <p className="mt-3 flex-1 text-brand-ink/70">{f.short}</p>
                          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-purple">
                            Mehr erfahren
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="container-fp py-20">
        <div className="relative overflow-hidden rounded-[2.5rem] p-10 text-center sm:p-14">
          <div className="fp-mesh absolute inset-0 -z-10" />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Am besten siehst du es live</h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-ink/80">
            In einer Demo zeigen wir dir Finly an deinen eigenen Abläufen. Kostenlos und unverbindlich.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <SmartLink href={links.demo} className="btn-primary">
              Demo anfragen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SmartLink>
            <Link href="/roadmap" className="btn-secondary">
              Zur Roadmap
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
