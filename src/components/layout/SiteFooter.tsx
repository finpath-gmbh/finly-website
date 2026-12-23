import { cacheLife } from "next/cache";
import { SmartLink } from "@/components/ui/SmartLink";
import { company, footer } from "@/content/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { CookieSettingsButton } from "@/components/consent/CookieConsent";

/** The year is cached for a day, so prerendered pages stay static and still show the current year. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="fp-lines fp-lines-dark relative bg-brand-ink pt-16 text-white">
      <div className="container-fp grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Wordmark tone="light" />
          <p className="mt-4 max-w-sm text-sm text-white/60">{footer.text}</p>
        </div>
        {footer.columns.map((column) => (
          <div key={column.title}>
            <h2 className="mb-4 text-sm font-semibold text-white">{column.title}</h2>
            <ul className="space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <SmartLink href={link.href} className="text-white/60 hover:text-white">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-fp flex flex-wrap items-center justify-between gap-3 py-6 text-xs text-white/45">
          <span>
            Finly – eine Lösung der {company.legalName} · © <CurrentYear /> {company.legalName}
          </span>
          <nav aria-label="Rechtliches" className="flex gap-5">
            {footer.legal.map((link) => (
              <SmartLink key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </SmartLink>
            ))}
            <CookieSettingsButton className="cursor-pointer hover:text-white" />
          </nav>
        </div>
      </div>
    </footer>
  );
}
