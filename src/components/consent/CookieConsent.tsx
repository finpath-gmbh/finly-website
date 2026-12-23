"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { consentBanner, tracking } from "@/content/tracking";
import {
  clearTrackerCookies,
  loadTrackers,
  noticePreviewHere,
  readConsent,
  saveConsent,
  trackersLoaded,
  trackingActiveHere,
  trackLead,
  trackPageView,
  type ConsentChoice,
  type LeadKind,
} from "./trackers";

/** Fired by the "Cookie-Einstellungen" button in the footer. */
export const openCookieSettingsEvent = "fp:cookie-settings";

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function leadKind(href: string): LeadKind | null {
  const path = window.location.pathname;
  if (tracking.noLeadPaths.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) return null;
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return /bewerbung/i.test(safeDecode(href)) ? null : "email";
  if (/wa\.me\/|whatsapp\.com\//.test(href)) return "whatsapp";
  if (href.includes("outlook.office.com/book/")) return "booking";
  return null;
}

/**
 * Cookie notice: Meta Pixel and Google tag load only after "Akzeptieren", and only on the live site
 * with at least one ID (see src/content/tracking.ts). On previews, "?cookie-vorschau" shows it for review.
 * Also reports clicks on booking, phone, e-mail and WhatsApp links as leads (only with consent).
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  /** The footer button that opened the notice; focus goes back there on close. */
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const active = trackingActiveHere();
    const preview = noticePreviewHere();
    if (!active && !preview) return;

    const saved = preview ? null : readConsent();
    // Reading localStorage and the host is only possible after mount, so the notice opens here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(saved);
    if (saved === "granted") loadTrackers();
    else if (saved === null) setOpen(true);

    const reopen = (event: Event) => {
      openerRef.current = (event as CustomEvent<HTMLElement | null>).detail ?? null;
      setOpen(true);
    };
    window.addEventListener(openCookieSettingsEvent, reopen);

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      const href = anchor?.getAttribute("href");
      const kind = href ? leadKind(href) : null;
      if (kind) trackLead(kind);
    };
    document.addEventListener("click", onClick, { capture: true });

    return () => {
      window.removeEventListener(openCookieSettingsEvent, reopen);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);

  useEffect(() => {
    // Take focus only when the visitor opened the notice on purpose, not on first load.
    if (open && openerRef.current) dialogRef.current?.focus();
  }, [open]);

  const decide = (next: ConsentChoice) => {
    if (noticePreviewHere()) {
      setOpen(false);
      return;
    }
    saveConsent(next);
    setChoice(next);
    setOpen(false);
    openerRef.current?.focus();
    openerRef.current = null;
    if (next === "granted") {
      loadTrackers();
    } else if (trackersLoaded()) {
      // Withdrawn after the tags were running: stop them by reloading without them.
      window.gtag?.("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      });
      window.fbq?.("consent", "revoke");
      clearTrackerCookies();
      window.location.reload();
    } else {
      clearTrackerCookies();
    }
  };

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      tabIndex={-1}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-xl rounded-3xl border border-brand-purple/10 bg-white p-4 text-brand-ink shadow-2xl shadow-brand-purple/20 outline-none sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <h2 id="cookie-title" className="text-base font-semibold">
        {consentBanner.title}
      </h2>
      <p id="cookie-text" className="mt-1.5 text-[13px] leading-relaxed text-brand-ink/70 sm:mt-2 sm:text-sm">
        {consentBanner.text}{" "}
        <a href={consentBanner.privacyHref} className="font-semibold text-brand-purple underline underline-offset-2">
          {consentBanner.privacyLabel}
        </a>
      </p>
      {choice && (
        <p className="mt-2 text-xs text-brand-ink/55">
          Deine aktuelle Wahl: {choice === "granted" ? "zugestimmt" : "abgelehnt"}.
        </p>
      )}
      <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4">
        <button type="button" onClick={() => decide("denied")} className="btn-primary w-full px-4 py-2.5 sm:py-3">
          {consentBanner.reject}
        </button>
        <button type="button" onClick={() => decide("granted")} className="btn-primary w-full px-4 py-2.5 sm:py-3">
          {consentBanner.accept}
        </button>
      </div>
    </div>
  );
}

/** Sends a Meta page view after each client-side navigation (only with consent). */
export function TrackPageViews() {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackPageView();
  }, [pathname]);
  return null;
}

/** Footer button that reopens the cookie notice. Shown only where the notice can appear. */
export function CookieSettingsButton({ className }: { className?: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    // The host is only known in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(trackingActiveHere() || noticePreviewHere());
  }, []);
  if (!visible) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={(event) => window.dispatchEvent(new CustomEvent(openCookieSettingsEvent, { detail: event.currentTarget }))}
    >
      {consentBanner.settingsLabel}
    </button>
  );
}
