"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { SmartLink } from "@/components/ui/SmartLink";
import { cn } from "@/lib/cn";
import { links, mainNav } from "@/content/site";
import wordmark from "../../../public/images/brand/finly-wordmark.png";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function SiteHeader() {
  const pathname = usePathname();
  const menuId = useId();
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 12, () => false);
  // The menu stays open only on the page where it was opened, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const closeMenu = () => setOpenOn(null);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition",
        (scrolled || open) && "bg-brand-paper/85 shadow-[0_1px_0_rgba(81,45,109,0.08)] backdrop-blur-xl",
      )}
    >
      <div className="container-fp flex h-20 items-center gap-4">
        <Link href="/" className="shrink-0" aria-label="Finly – zur Startseite">
          <Image src={wordmark} alt="Finly" loading="eager" className="h-9 w-auto sm:h-10" />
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
        <button
          type="button"
          className="ml-auto rounded-full p-2 text-brand-purple lg:hidden"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Menü schliessen" : "Menü öffnen"}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="container-fp lg:hidden"
          >
            <nav aria-label="Menü" className="glass-card mb-4 space-y-2 p-5">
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
