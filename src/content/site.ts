/**
 * Company, contact and navigation data for finly.ch.
 * TODO(Fynn): Betreiber, Kontaktadresse und Impressum nach der Übernahme durch Finpath bestätigen.
 */
export const company = {
  product: "Finly",
  /** Current operator according to the old finly.ch imprint. */
  legalName: "InnoPeak GmbH",
  street: "Flaschenbach 21",
  city: "5028 Ueken",
  country: "Schweiz",
  uid: "CHE-226.808.111",
  representative: "Fynn Wünsch, CEO",
  phone: "+41 76 495 31 13",
  phoneHref: "tel:+41764953113",
  /** TODO(Fynn): Eigene Finly-Adresse? Bis dahin landen Anfragen bei Finpath. */
  email: "info@finpath.ch",
  linkedin: "https://www.linkedin.com/company/innopeak-gmbh",
  youtube: "https://www.youtube.com/@Finly-25",
} as const;

export const links = {
  app: "https://app.finly.ch/",
  demo: `mailto:${company.email}?subject=${encodeURIComponent("Finly: Demo anfragen")}`,
  offer: `mailto:${company.email}?subject=${encodeURIComponent("Finly: Offerte für unser Büro")}`,
  finpath: "https://finpath.ch/",
} as const;

export const mainNav = [
  { label: "Beratung", href: "/#analyse" },
  { label: "Funktionen", href: "/#funktionen" },
  { label: "Sicherheit", href: "/#sicherheit" },
  { label: "Preise", href: "/#preise" },
  { label: "FAQ", href: "/#faq" },
];

export const footer = {
  text: "Das CRM für Schweizer Finanz- und Versicherungsberater: von der Bedarfsanalyse bis zur Police an einem Ort.",
  columns: [
    {
      title: "Produkt",
      links: [
        { label: "Bedarfsanalyse", href: "/#analyse" },
        { label: "Mandat & Unterschrift", href: "/#unterschrift" },
        { label: "Funktionen", href: "/#funktionen" },
        { label: "Preise", href: "/#preise" },
      ],
    },
    {
      title: "Finly",
      links: [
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
        { label: "YouTube", href: company.youtube },
        { label: "Finpath", href: links.finpath },
      ],
    },
  ],
  legal: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
    { label: "AGB", href: "/agb" },
  ],
};
