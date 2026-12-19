import { LegalPage } from "@/components/ui/LegalPage";
import { SmartLink } from "@/components/ui/SmartLink";
import { impressumMeta, impressumNote, impressumRows } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(impressumMeta, "/impressum");

export default function ImpressumPage() {
  return (
    <LegalPage eyebrow="Rechtliches" title="Impressum">
      <dl>
        {impressumRows.map((row) => {
          const value = row.lines.flatMap((line, i) => (i === 0 ? [line] : [<br key={i} />, line]));
          return (
            <div key={row.label} className="grid gap-1 border-b border-brand-purple/10 py-4 sm:grid-cols-[240px_1fr]">
              <dt className="text-sm font-semibold text-brand-ink/60">{row.label}</dt>
              <dd>
                {row.href ? (
                  <SmartLink href={row.href} className="text-brand-purple">
                    {value}
                  </SmartLink>
                ) : (
                  value
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-10 text-sm text-brand-ink/60">{impressumNote}</p>
    </LegalPage>
  );
}
