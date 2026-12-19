import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Hammer } from "lucide-react";
import { Todo } from "@/components/ui/LegalPage";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import { roadmap as r, roadmapMeta } from "@/content/pages";
import { links } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(roadmapMeta, "/roadmap");

export default function RoadmapPage() {
  return (
    <>
      <PageHero eyebrow={r.eyebrow} title={r.title} text={r.text} />

      <section className="container-fp pb-20">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="flex items-center gap-3 text-2xl font-bold">
              <CheckCircle2 className="h-6 w-6 text-brand-purple" aria-hidden="true" /> Bereits umgesetzt
            </h2>
            <ol className="relative mt-8 space-y-6 border-l-2 border-dashed border-brand-purple/20 pl-8">
              {r.done.map((item, i) => (
                <li key={item.title} className="relative">
                  <span className="absolute top-1.5 -left-[2.4rem] h-4 w-4 rounded-full border-4 border-white bg-brand-purple ring-2 ring-brand-purple/20" />
                  <Reveal delay={i * 0.03}>
                    <p className="text-sm font-semibold text-brand-gold">{item.date}</p>
                    <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 text-brand-ink/65">{item.text}</p>
                  </Reveal>
                </li>
              ))}
              <li className="relative">
                <span className="fl-pulse absolute top-1.5 -left-[2.4rem] h-4 w-4 rounded-full border-4 border-white bg-brand-gold ring-2 ring-brand-gold/40" />
                <p className="text-sm font-semibold text-brand-gold">Heute</p>
                <h3 className="mt-1 text-lg font-semibold">Du bist hier</h3>
              </li>
            </ol>
          </div>

          <div className="space-y-6">
            <Reveal>
              <div className="fp-lines-dark rounded-[2rem] bg-brand-purple p-8 text-white">
                <h2 className="flex items-center gap-3 text-2xl font-bold">
                  <Hammer className="h-6 w-6 text-brand-gold" aria-hidden="true" /> In Arbeit
                </h2>
                <ul className="mt-6 space-y-4">
                  {r.now.map((item) => (
                    <li key={item.title} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-white/75">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[2rem] border-2 border-dashed border-brand-purple/20 bg-white p-8">
                <h2 className="flex items-center gap-3 text-2xl font-bold">
                  <Clock className="h-6 w-6 text-brand-purple" aria-hidden="true" /> Geplant
                </h2>
                <ul className="mt-6 space-y-4">
                  {r.later.map((item) => (
                    <li key={item.title} className="rounded-2xl bg-brand-mist p-5">
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-brand-ink/65">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Todo>{r.todo}</Todo>
          </div>
        </div>
      </section>

      <section className="container-fp pb-20">
        <div className="grid items-center gap-8 rounded-[2.5rem] bg-linear-to-br from-brand-gold-soft to-white p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Dir fehlt etwas?</h2>
            <p className="mt-3 max-w-2xl text-brand-ink/70">
              Die meisten Neuerungen kommen aus Wünschen unserer Nutzer. Sag uns, was dir im Alltag fehlt.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SmartLink href={links.feedback} className="btn-primary">
              Wunsch melden <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SmartLink>
            <Link href="/funktionen" className="btn-secondary">
              Alle Funktionen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
