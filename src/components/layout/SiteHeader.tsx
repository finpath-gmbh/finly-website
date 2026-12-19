"use client";

import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { Menu, X } from "lucide-react";
import { SmartLink } from "@/components/ui/SmartLink";
import { cn } from "@/lib/cn";
import { links, mainNav } from "@/content/site";
import { Wordmark } from "@/components/brand/Wordmark";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function SiteHeader() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 12, () => false);
  // Close the menu after a link is clicked (client-side navigation keeps the header mounted).
  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  return (
    <header
      className={cn(
        "fp-header fixed inset-x-0 top-0 z-50 transition has-[details[open]]:bg-brand-paper/95 has-[details[open]]:backdrop-blur-xl",
        scrolled && "bg-brand-paper/85 shadow-[0_1px_0_rgba(81,45,109,0.08)] backdrop-blur-xl",
      )}
    >
      <div className="container-fp flex h-20 items-center gap-4">
        <Link href="/" className="shrink-0" aria-label="Finly – eine Lösung der Finpath GmbH, zur Startseite">
          <Wordmark />
        </Link>
        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Hauptnavigation">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap text-brand-ink/70 transition hover:text-brand-purple"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 whitespace-nowrap lg:ml-2 lg:flex">
          <SmartLink href={links.app} className="btn-secondary px-5! py-2.5!">
            Anmelden
          </SmartLink>
          <SmartLink href={links.demo} className="btn-primary px-5! py-2.5!">
            Demo anfragen
          </SmartLink>
        </div>
        {/* <details> opens and closes without JavaScript, so the menu also works in static previews. */}
        <details ref={menuRef} className="group ml-auto lg:hidden">
          <summary
            className="cursor-pointer list-none rounded-full p-2 text-brand-purple [&::-webkit-details-marker]:hidden"
            aria-label="Menü öffnen oder schliessen"
          >
            <Menu aria-hidden="true" className="group-open:hidden" />
            <X aria-hidden="true" className="hidden group-open:block" />
          </summary>
          <div className="container-fp absolute inset-x-0 top-20">
            <nav aria-label="Menü" className="glass-card mb-4 space-y-2 bg-white! p-5 shadow-xl">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="block w-full rounded-2xl px-4 py-3 text-left font-medium hover:bg-brand-purple-soft"
                >
                  {item.label}
                </Link>
              ))}
              <div className="grid gap-2 pt-2 sm:grid-cols-2">
                <SmartLink href={links.app} className="btn-secondary w-full">
                  Anmelden
                </SmartLink>
                <SmartLink href={links.demo} className="btn-primary w-full">
                  Demo anfragen
                </SmartLink>
              </div>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
