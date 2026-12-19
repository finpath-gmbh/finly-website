import Link from "next/link";
import { ArrowRight, Check, Minus, X } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import { comparison as c, comparisonMeta } from "@/content/pages";
import { links } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(comparisonMeta, "/vergleich");

const marks = {
  yes: { Icon: Check, label: "Ja", className: "bg-brand-purple text-white" },
  partial: { Icon: Minus, label: "Teilweise", className: "bg-brand-gold-soft text-brand-ink" },
  no: { Icon: X, label: "Nein", className: "bg-brand-ink/5 text-brand-ink/40" },
};

function Mark({ value, note }: { value: keyof typeof marks; note?: string }) {
  const m = marks[value];
  return (
    <span className="flex flex-col items-center gap-1 text-center">
      <span className={`flex h-7 w-7 items-center justify-center rounded-full ${m.className}`}>
        <m.Icon className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">{m.label}</span>
      </span>
      {note && <span className="text-[11px] leading-tight text-brand-ink/50">{note}</span>}
    </span>
  );
}

export default function VergleichPage() {
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} text={c.text} />

      <section className="container-fp pb-16">
        <Reveal>
          <p className="mb-3 text-sm text-brand-ink/55 sm:hidden">Tabelle seitlich wischen für alle Spalten.</p>
          <div className="card-s relative overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">Vergleich Finly, generisches CRM und Excel</caption>
              <thead>
                <tr className="border-b border-brand-purple/10">
                  <th scope="col" className="p-5 text-sm font-medium text-brand-ink/50">
                    Funktion
                  </th>
                  {c.columns.map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={`w-[22%] p-5 text-center ${i === 0 ? "bg-brand-purple-soft text-brand-purple" : ""}`}
                    >
                      <span className="block font-semibold">{col}</span>
                      {c.columnNotes[i] && <span className="mt-1 block text-xs font-normal text-brand-ink/50">{c.columnNotes[i]}</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((row) => (
                  <tr key={row.label} className="border-b border-brand-purple/5 last:border-0">
                    <th scope="row" className="p-5 text-sm font-medium">
                      {row.label}
                    </th>
                    {row.values.map(([value, note], i) => (
                      <td key={i} className={`p-4 ${i === 0 ? "bg-brand-purple-soft/60" : ""}`}>
                        <Mark value={value} note={note} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-brand-ink/55">{c.note}</p>
        </Reveal>
      </section>

      <section className="fp-slant bg-brand-mist">
        <div className="container-fp">
          <h2 className="h-section max-w-2xl">Hier ist Finly stark</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.strengths.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="card-s h-full p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-purple text-white">
                      <Icon name={s.icon} />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink/65">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-fp py-20">
        <div className="grid items-center gap-8 rounded-[2.5rem] bg-linear-to-br from-brand-gold-soft to-white p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{c.branch.title}</h2>
            <p className="mt-3 max-w-2xl text-brand-ink/70">{c.branch.text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SmartLink href={links.demo} className="btn-primary">
              Demo anfragen <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
