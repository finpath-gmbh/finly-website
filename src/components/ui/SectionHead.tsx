/** Eyebrow, section title and lead text used by every section. */
export function SectionHead({
  eyebrow,
  title,
  text,
  center = false,
  as: Heading = "h2",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading className={Heading === "h1" ? "mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl" : "h-section mt-4"}>
        {title}
      </Heading>
      {text && <p className="lead mt-5">{text}</p>}
    </div>
  );
}

/** Top of a sub page: animated gold/violet band behind eyebrow, h1 and lead. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
      <div className="pointer-events-none absolute -top-40 -right-40 h-[30rem] w-[30rem] rounded-full bg-brand-gold/20 blur-3xl" />
      <div className="pointer-events-none absolute -top-20 -left-40 h-[26rem] w-[26rem] rounded-full bg-brand-purple/10 blur-3xl" />
      <div className="container-fp fp-enter relative">
        <SectionHead eyebrow={eyebrow} title={title} text={text} as="h1" />
        {children}
      </div>
    </section>
  );
}
