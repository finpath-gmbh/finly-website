import type { ReactNode } from "react";

/** Simple text page for imprint, privacy policy and terms. */
export function LegalPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="container-fp max-w-3xl pt-36 pb-24">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight [overflow-wrap:anywhere] hyphens-auto sm:text-5xl">{title}</h1>
      <div className="mt-10">{children}</div>
    </section>
  );
}

/** Highlighted note above a legal text, e.g. that it is a preliminary version. */
export function Notice({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border border-brand-gold bg-brand-gold-soft p-5 text-sm font-medium">{children}</p>;
}
