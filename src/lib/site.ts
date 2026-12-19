/** Site-wide constants. The canonical domain is always the production one. */
export const site = {
  name: "Finly",
  // Fynn 19.12.2026: Finly runs on finly.finpath.ch (name use agreed with InnoPeak until 31.01.2027 at the latest).
  url: "https://finly.finpath.ch",
  locale: "de_CH",
  description:
    "Finly ist das CRM für Schweizer Finanz- und Versicherungsberater: Bedarfsanalyse, Kundendossier, Mandate, Aufgaben und Abrechnung in einem System.",
} as const;

/**
 * Link preview picture (Open Graph) for every page, shown when a link is shared
 * on LinkedIn, WhatsApp or by mail. File: public/images/og/finly.png.
 */
export const ogImage = {
  url: "/images/og/finly.png",
  width: 1200,
  height: 630,
  alt: "Finly | Weniger Admin. Mehr Beratung. Das CRM für Schweizer Finanz- und Versicherungsberater",
};
