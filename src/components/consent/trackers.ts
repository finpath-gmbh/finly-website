import { consentMaxAgeDays, consentStorageKey, tracking, trackingConfigured } from "@/content/tracking";

/** Browser-only helpers for the cookie notice and the ad tags. Import them from client components. */

type Gtag = (...args: unknown[]) => void;
type Fbq = ((...args: unknown[]) => void) & { callMethod?: Fbq; queue?: unknown[][]; loaded?: boolean; version?: string; push?: Fbq };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export type ConsentChoice = "granted" | "denied";

export function readConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(consentStorageKey);
    if (!raw) return null;
    const saved = JSON.parse(raw) as { choice?: ConsentChoice; at?: string };
    const age = Date.now() - new Date(saved.at ?? 0).getTime();
    if (!(age >= 0 && age < consentMaxAgeDays * 86_400_000)) return null;
    return saved.choice === "granted" || saved.choice === "denied" ? saved.choice : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(consentStorageKey, JSON.stringify({ choice, at: new Date().toISOString() }));
  } catch {
    // Storage blocked (private mode): the choice holds for this page view only.
  }
}

function addScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

let loaded = false;

/** The live site with at least one ID: only then may the notice and the tags run. */
export function trackingActiveHere() {
  return trackingConfigured && (tracking.productionHosts as readonly string[]).includes(window.location.hostname);
}

/** Review mode on previews: shows the notice, never loads tags. */
export function noticePreviewHere() {
  return !trackingActiveHere() && new URLSearchParams(window.location.search).has(tracking.previewParam);
}

/** Loads the Google tag (Consent Mode v2, granted) and the Meta Pixel. Call only after consent. */
export function loadTrackers() {
  if (loaded || !trackingActiveHere()) return;
  loaded = true;

  const googleIds = [tracking.googleTagId, tracking.googleAdsId].filter(Boolean);
  if (googleIds.length > 0) {
    window.dataLayer = window.dataLayer || [];
    // gtag must push the arguments object itself, not an array.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    // Ad storage is granted only when an ads service is configured; the notice then has to name ads too.
    const ads = tracking.googleAdsId || tracking.metaPixelId ? "granted" : "denied";
    window.gtag("consent", "update", {
      ad_storage: ads,
      ad_user_data: ads,
      ad_personalization: ads,
      analytics_storage: "granted",
    });
    window.gtag("js", new Date());
    for (const id of googleIds) window.gtag("config", id);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleIds[0])}`);
  }

  if (tracking.metaPixelId && !window.fbq) {
    // Official Meta Pixel base code, written out.
    const fbq = ((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    }) as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", tracking.metaPixelId);
    fbq("track", "PageView");
  }
}

export function trackersLoaded() {
  return loaded;
}

/** Page view after a client-side navigation. Google counts these itself (enhanced measurement). */
export function trackPageView() {
  if (loaded) window.fbq?.("track", "PageView");
}

export type LeadKind = "booking" | "phone" | "email" | "whatsapp";

export function trackLead(kind: LeadKind) {
  if (!loaded) return;
  if (kind === "booking") {
    window.fbq?.("track", "Lead", { content_name: "Erstgespräch buchen" });
    window.gtag?.("event", "generate_lead", { method: "booking" });
    if (tracking.googleAdsId && tracking.googleAdsLeadLabel) {
      window.gtag?.("event", "conversion", { send_to: `${tracking.googleAdsId}/${tracking.googleAdsLeadLabel}` });
    }
  } else {
    window.fbq?.("track", "Contact", { content_name: kind });
    window.gtag?.("event", "contact", { method: kind });
  }
}

/** Removes the cookies the tags set on finpath.ch. Cookies on meta/google domains stay there. */
export function clearTrackerCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0]?.trim();
    if (!name || !/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}
