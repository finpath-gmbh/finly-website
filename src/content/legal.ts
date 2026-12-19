import { company } from "./site";

export const impressumMeta = {
  title: "Impressum",
  description: "Impressum von finly.ch: verantwortliches Unternehmen, Kontakt und vertretungsberechtigte Person.",
};

export const impressumRows = [
  { label: "Verantwortlich für den Inhalt", lines: [company.legalName, company.street, company.city, company.country] },
  { label: "Telefon", lines: [company.phone], href: company.phoneHref },
  { label: "E-Mail", lines: [company.email], href: `mailto:${company.email}` },
  { label: "Vertretungsberechtigte Person", lines: [company.representative] },
  { label: "UID", lines: [company.uid] },
];

export const impressumTodo =
  "Angaben aus dem bisherigen Impressum von finly.ch übernommen (E-Mail vorläufig info@finpath.ch). Nach der Übernahme durch Finpath Betreiber und Adresse anpassen.";

export const datenschutzMeta = {
  title: "Datenschutz",
  description: "Datenschutzerklärung von finly.ch: wie Finly personenbezogene Daten bearbeitet und welche Rechte du hast.",
};

export const datenschutzTodo =
  "Neue Datenschutzerklärung für Finly einsetzen (Vorlage: Datenschutzerklärung 2.1 von Finpath). Die bisherige Erklärung nennt noch die Dikurium Swiss Consulting GmbH als Anbieterin.";

export const agbMeta = {
  title: "AGB",
  description: "Allgemeine Geschäftsbedingungen für die Nutzung von Finly.",
};

export const agbTodo =
  "Neue AGB für Finly einsetzen. Die bisherigen AGB nennen noch die Dikurium Swiss Consulting GmbH als Anbieterin.";
