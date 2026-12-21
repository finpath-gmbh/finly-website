import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AiDemo } from "@/components/mockups/AiDemo";
import { FeatureFlow } from "@/components/mockups/FeatureFlow";
import { AdviceFlowSection } from "@/components/sections/AdviceFlowSection";
import { AnalysisExplorer } from "@/components/mockups/AnalysisExplorer";
import { View } from "@/components/mockups/FinlyUI";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { features, getFeature, relatedFeatures } from "@/content/features";
import { links } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbGraph } from "@/lib/structuredData";

/** Every feature page is fully prerendered; unknown addresses get the 404 page. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/funktionen/[slug]">) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) return {};
  return pageMetadata({ title: `${feature.title} in Finly`, description: feature.short }, `/funktionen/${feature.slug}`);
}

export default async function FeaturePage({ params }: PageProps<"/funktionen/[slug]">) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) notFound();
  const related = relatedFeatures(feature);

  return (
    <div className="pb-20">
      <JsonLd
        data={breadcrumbGraph([
          { name: "Startseite", path: "/" },
          { name: "Funktionen", path: "/funktionen" },
          { name: feature.title, path: `/funktionen/${feature.slug}` },
        ])}
      />
      <section className="relative overflow-hidden pt-32 pb-14 sm:pt-40">
        <div className="pointer-events-none absolute -top-40 -right-40 h-[30rem] w-[30rem] rounded-full bg-brand-gold/20 blur-3xl" />
        <div className="container-fp relative">
          <Link href="/funktionen" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-brand-ink/60 hover:text-brand-purple">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Alle Funktionen
          </Link>
          <div className="grid items-center gap-12 [&>*]:min-w-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="fp-enter">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-purple text-white">
                <Icon name={feature.icon} className="h-6 w-6" />
              </span>
              <p className="eyebrow mt-6">{feature.group}</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{feature.title}</h1>
              {feature.status && (
                <span className="mt-4 inline-block rounded-full bg-brand-gold-soft px-3 py-1 text-sm font-semibold text-brand-ink">
                  {feature.status}
                </span>
              )}
              <p className="lead mt-5 max-w-2xl">{feature.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <SmartLink href={links.demo} className="btn-primary">
                  Demo anfragen <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SmartLink>
                <Link href="/preise" className="btn-secondary">
                  Preise ansehen
                </Link>
              </div>
            </div>
            <div className="fp-enter fp-delay-1">
              {feature.explorer ? (
                <AnalysisExplorer id="feature" />
              ) : feature.flow ? (
                <FeatureFlow flow={feature.flow} />
              ) : (
                <View name={feature.view} />
              )}
              <p className="mt-3 text-center text-xs text-brand-ink/45">Vereinfachte Ansicht mit Beispieldaten, keine echten Kunden.</p>
            </div>
          </div>
        </div>
      </section>

      {feature.slug === "advisely" && <AdviceFlowSection id="ablauf" />}

      <div className="container-fp">
        <h2 className="text-3xl font-bold tracking-tight">
          So hilft dir <span className="text-brand-gold">Finly</span>
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {feature.points.map((point, i) => (
            <li key={point.title}>
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <div className="h-full rounded-[1.75rem] border border-brand-purple/10 bg-white p-7">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gold-soft text-brand-purple">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{point.title}</h3>
                  <p className="mt-2 text-brand-ink/70">{point.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className="fp-lines-dark mt-14 rounded-[2rem] bg-brand-purple p-8 text-white sm:p-10">
            <p className="eyebrow text-brand-gold!">So läuft es ab</p>
            <h2 className="mt-3 text-2xl font-bold">{feature.example.title}</h2>
            <ol className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {feature.example.steps.map((step, i) => (
                <li key={step} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
                  <span className="text-2xl font-bold text-brand-gold" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {feature.demo && (
          <div className="mt-16 grid items-center gap-10 [&>*]:min-w-0 xl:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">KI im Alltag</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">So erfasst Claude einen Antrag</h2>
              <p className="lead mt-4">
                Der unterschriebene Antrag kommt rein, Claude füllt die Angaben in Finly aus und erstellt die Aufgabe für den
                Innendienst. Du prüfst und gibst frei.
              </p>
            </div>
            <AiDemo id="feature-ai" only="antrag" />
          </div>
        )}

        <h2 className="mt-16 text-2xl font-bold">Passt gut dazu</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/funktionen/${r.slug}`} className="card-s card-s-hover group flex h-full gap-4 p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-purple-soft text-brand-purple">
                  <Icon name={r.icon} />
                </span>
                <span>
                  <span className="block font-semibold">{r.title}</span>
                  <span className="mt-1 block text-sm text-brand-ink/65">{r.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
