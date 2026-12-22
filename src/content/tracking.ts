/**
 * Visitor statistics (Google Analytics 4) and the cookie notice of finly.finpath.ch.
 *
 * The IDs are public (they appear in every visitor's browser), so they are not secrets.
 * An empty ID means that service is never loaded. Nothing loads before the visitor
 * clicks "Akzeptieren" in the cookie notice.
 *
 * The notice text below covers Google Analytics only. Before adding an ads ID (Meta, Google Ads),
 * change the text and the privacy policy so they name advertising too, and ask the CTO.
 */
export const tracking = {
  /** Not used on finly.finpath.ch (see above). */
  metaPixelId: "",
  /** Google Analytics 4 measurement ID, "G-XXXXXXX". Property «Finpath», Stream finly.finpath.ch (finpath4@gmail.com). */
  googleTagId: "G-WBHH4XR44F",
  /** Not used on finly.finpath.ch (see above). */
  googleAdsId: "",
  googleAdsLeadLabel: "",
  /**
   * Tags load only on these hosts, never on PR previews, staging or localhost,
   * so test visits never reach the statistics.
   */
  productionHosts: ["finly.finpath.ch"],
  /** On any other host, adding this query parameter shows the notice for review. Tags still never load there. */
  previewParam: "cookie-vorschau",
  /** No contact events on these paths (legal pages). */
  noLeadPaths: ["/impressum", "/agb"],
} as const;

/** True once at least one ID is entered. Without it the notice never shows on the live site. */
export const trackingConfigured = Boolean(tracking.metaPixelId || tracking.googleTagId || tracking.googleAdsId);

/** Raise the version when the purposes change, so every visitor is asked again. */
export const consentStorageKey = "finly-consent-v1";
/** Ask again after this many days. */
export const consentMaxAgeDays = 365;

export const consentBanner = {
  title: "Darf Finly die Nutzung der Website messen?",
  text: "Mit deiner Zustimmung setzt Google Analytics Cookies. So sehen wir, wie viele Personen unsere Website besuchen und welche Seiten sie nutzen. Google kann die Daten auch in den USA bearbeiten. Ohne Zustimmung laden wir Google Analytics nicht. Du kannst deine Wahl jederzeit unter «Cookie-Einstellungen» unten auf jeder Seite ändern.",
  privacyLabel: "Mehr in der Datenschutzerklärung",
  privacyHref: "https://finpath.ch/datenschutz#ziffer-8",
  accept: "Akzeptieren",
  reject: "Ablehnen",
  settingsLabel: "Cookie-Einstellungen",
} as const;
