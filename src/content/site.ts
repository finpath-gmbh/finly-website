/**
 * Company, contact and navigation data for the Finly website.
 * Finly is operated by Finpath GmbH (decision Fynn, 19.12.2026).
 */
export const company = {
  product: "Finly",
  legalName: "Finpath GmbH",
  street: "Sägereistrasse 24",
  city: "8152 Glattbrugg",
  country: "Schweiz",
  uid: "CHE-355.569.162",
  representative: "Fynn Wünsch, Geschäftsführer",
  phone: "+41 76 495 31 13",
  phoneHref: "tel:+41764953113",
  /** TODO(Fynn): Eigene Finly-Adresse? Bis dahin landen Anfragen bei Finpath. */
  email: "info@finpath.ch",
  linkedin: "https://www.linkedin.com/company/finpath-gmbh/",
  instagram: "https://www.instagram.com/finpath.ch/",
} as const;

export const links = {
  app: "https://app.finpath.ch/",
  demo: `mailto:${company.email}?subject=${encodeURIComponent("Finly: Demo anfragen")}`,
  offer: `mailto:${company.email}?subject=${encodeURIComponent("Finly: Offerte für unser Büro")}`,
  // TODO: Noch keine Selbst-Registrierung in Finly. Bis dahin richtet Finpath den Zugang nach Mail ein.
  start: `mailto:${company.email}?subject=${encodeURIComponent("Finly: kostenlos starten")}`,
  feedback: `mailto:${company.email}?subject=${encodeURIComponent("Finly: Wunsch für die Roadmap")}`,
  partner: `mailto:${company.email}?subject=${encodeURIComponent("Finly: Interesse am Partnerprogramm")}`,
  finpath: "https://finpath.ch/",
  /** Finly uses Finpath's privacy policy (rule Fynn 19.12.2026). */
  privacy: "https://finpath.ch/datenschutz",
} as const;

export const mainNav = [
  { label: "Funktionen", href: "/funktionen" },
  { label: "Preise", href: "/preise" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Partner", href: "/partner" },
];

export const footer = {
  text: "Das CRM für Schweizer Finanz- und Versicherungsberater: von der Bedarfsanalyse bis zur Police an einem Ort.",
  columns: [
    {
      title: "Produkt",
      links: [
        { label: "Alle Funktionen", href: "/funktionen" },
        { label: "Bedarfsanalyse", href: "/funktionen/bedarfsanalyse" },
        { label: "Preise", href: "/preise" },
        { label: "Roadmap", href: "/roadmap" },
      ],
    },
    {
      title: "Finly",
      links: [
        { label: "KI im Alltag", href: "/#ki" },
        { label: "Partnerprogramm", href: "/partner" },
        { label: "Sicherheit", href: "/#sicherheit" },
        { label: "Häufige Fragen", href: "/#faq" },
        { label: "Demo anfragen", href: links.demo },
        { label: "Zur App", href: links.app },
      ],
    },
    {
      title: "Folge uns",
      links: [
        { label: "LinkedIn", href: company.linkedin },
        { label: "Instagram", href: company.instagram },
        { label: "Finpath", href: links.finpath },
      ],
    },
  ],
  legal: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: links.privacy },
    { label: "AGB", href: "/agb" },
  ],
};
