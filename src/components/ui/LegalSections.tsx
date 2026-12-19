/** Styles for legal texts, which come as plain HTML from src/content/legal.ts. */
const legalText =
  "text-[0.95rem] leading-relaxed text-brand-ink/80 [&_a]:font-medium [&_a]:text-brand-purple [&_a]:underline [&_a]:underline-offset-2 [&_b]:font-semibold [&_b]:text-brand-ink [&_li]:mt-1.5 [&_p]:mt-3 [&_table]:mt-4 [&_table]:w-full [&_table]:text-left [&_table]:text-sm [&_td]:border-b [&_td]:border-brand-purple/10 [&_td]:py-2.5 [&_td]:pr-3 [&_td]:align-top [&_th]:border-b [&_th]:border-brand-purple/20 [&_th]:py-2 [&_th]:pr-3 [&_th]:font-semibold [&_th]:text-brand-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5";

/** Table of contents plus numbered sections of a legal text. */
export function LegalSections({ version, sections }: { version: string; sections: { title: string; html: string }[] }) {
  return (
    <>
      <nav aria-label="Inhalt" className="mt-8 rounded-[1.75rem] border border-brand-purple/10 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-wider text-brand-gold uppercase">Inhalt</p>
        <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
          {sections.map((section, i) => (
            <li key={section.title}>
              <a href={`#ziffer-${i + 1}`} className="text-brand-ink/75 hover:text-brand-purple">
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <article className="mt-8 rounded-[1.75rem] border border-brand-purple/10 bg-white p-6 sm:p-10">
        <p className="text-sm text-brand-ink/55">{version}</p>
        {sections.map((section, i) => (
          <section key={section.title} id={`ziffer-${i + 1}`} className="scroll-mt-28 pt-8 first-of-type:pt-4">
            <h2 className="text-xl font-semibold text-brand-ink">{section.title}</h2>
            <div
              className={section.html.includes("<table") ? `${legalText} overflow-x-auto` : legalText}
              dangerouslySetInnerHTML={{ __html: section.html }}
            />
          </section>
        ))}
      </article>
    </>
  );
}
