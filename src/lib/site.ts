/** Site-wide constants. The canonical domain is always the production one. */
export const site = {
  name: "Finly",
  // Fynn 19.12.2026: Finly runs on finly.finpath.ch (name use agreed with InnoPeak until 31.01.2027 at the latest).
  url: "https://finly.finpath.ch",
  locale: "de_CH",
  description:
    "Finly ist das CRM für Schweizer Finanz- und Versicherungsberater: Bedarfsanalyse, Kundendossier, Mandate, Aufgaben und Abrechnung in einem System.",
} as const;
