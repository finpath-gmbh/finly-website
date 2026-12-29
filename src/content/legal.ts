import { company, links } from "./site";

/**
 * Imprint and terms of the Finly website. The privacy policy is Finpath's: https://finpath.ch/datenschutz
 * The terms are a draft written on 19.12.2026.
 * TODO(Fynn): the terms must be checked legally before go-live.
 */

export const impressumMeta = {
  title: "Impressum",
  description: "Impressum der Finly-Website: Finly ist eine Lösung der Finpath GmbH in Glattbrugg.",
};

export const impressumRows = [
  { label: "Betreiberin von Finly", lines: [company.legalName, company.street, company.city, company.country] },
  { label: "Telefon", lines: [company.phone], href: company.phoneHref },
  { label: "E-Mail", lines: [company.email], href: `mailto:${company.email}` },
  { label: "Vertretungsberechtigte Person", lines: [company.representative] },
  { label: "UID", lines: [company.uid] },
];

export const impressumNote =
  "Für die Inhalte verlinkter Websites sind ausschliesslich deren Betreiber verantwortlich. Alle Bilder der Software zeigen Beispieldaten.";

export const legalDraftNote = "Vorläufige Fassung vom 19.12.2026. Die definitive Fassung folgt.";

/* ------------------------------ AGB ------------------------------ */

export const agbMeta = {
  title: "AGB für das CRM Finly",
  description: "Allgemeine Geschäftsbedingungen der Finpath GmbH für die Nutzung der Software Finly.",
};

export const agbVersion = "Vorläufige Fassung 0.1 · Stand: 19.12.2026";

export const agbSections: { title: string; html: string }[] = [
  {
    title: "1. Geltungsbereich",
    html: `<p>Diese AGB regeln die Nutzung der Software Finly (app.finpath.ch) und der zugehörigen Dienste der ${company.legalName}, ${company.street}, ${company.city} («Finpath»). Finly richtet sich an Unternehmen und selbständig tätige Finanz- und Versicherungsberater («Kunde»), nicht an Konsumenten. Abweichende Bedingungen des Kunden gelten nur, wenn Finpath sie schriftlich bestätigt.</p>`,
  },
  {
    title: "2. Vertragsschluss und Testzugang",
    html: `<p>Der Vertrag kommt mit der Bestätigung von Finpath oder mit der Freischaltung der Lizenzen zustande. Ein Testzugang ist kostenlos und unverbindlich; Finpath kann ihn jederzeit beenden. Die Gratis-Lizenz ist kostenlos und gilt im Umfang der auf der Finly-Website genannten Limiten; Finpath kann diese Limiten mit einer Ankündigungsfrist von mindestens zwei Monaten anpassen.</p>`,
  },
  {
    title: "3. Leistungen",
    html: `<p>Finpath stellt Finly als Software im Browser bereit, im Umfang der gebuchten Lizenzen und gemäss der Beschreibung auf der Finly-Website. Finpath entwickelt Finly laufend weiter und darf Funktionen ändern, solange der Kern der vereinbarten Leistung erhalten bleibt. Zusatzdienste wie Datenübernahme, KI-Einrichtung, Marketing oder Innendienst werden separat offeriert und vereinbart.</p>`,
  },
  {
    title: "4. Preise und Zahlung",
    html: `<p>Lizenzen werden pro Monat und pro Person abgerechnet. Es gelten die Preise gemäss Offerte bzw. Preisliste auf der Finly-Website, in Schweizer Franken und zuzüglich MWST. Rechnungen sind innert 30 Tagen zahlbar. Bei Zahlungsverzug kann Finpath den Zugang nach Mahnung sperren. Preisänderungen kündigt Finpath mindestens zwei Monate im Voraus an; der Kunde kann in diesem Fall auf das Inkrafttreten kündigen.</p>`,
  },
  {
    title: "5. Pflichten des Kunden",
    html: `<ul><li>Der Kunde hält Zugangsdaten geheim und sorgt dafür, dass nur berechtigte Personen Finly nutzen.</li><li>Er stellt sicher, dass er die Daten seiner Kundschaft rechtmässig in Finly bearbeiten darf, insbesondere mit den nötigen Einwilligungen und Informationen (z. B. im Maklermandat).</li><li>Er bleibt für seine eigenen beruflichen und aufsichtsrechtlichen Pflichten verantwortlich, auch wenn Finly ihn dabei unterstützt.</li><li>Er prüft Ergebnisse von KI-Funktionen, bevor er sie verwendet.</li></ul>`,
  },
  {
    title: "6. Daten, Datenschutz und Auftragsbearbeitung",
    html: `<p>Die Daten, die der Kunde in Finly erfasst, gehören dem Kunden. Jeder Kunde verwaltet seine Daten in einem eigenen Arbeitsbereich (Workspace). Finpath nutzt diese Daten nicht für eigene Zwecke und nimmt nur Einsicht, soweit es für den technischen Betrieb, die Wartung und den IT-Support nötig ist. Finpath bearbeitet sie nur zur Erbringung der Leistungen, nach den Weisungen des Kunden und als Auftragsbearbeiterin im Sinne von Art. 9 DSG. Finpath verpflichtet ihre Mitarbeitenden und Unterauftragsbearbeiter zur Vertraulichkeit, trifft angemessene Sicherheitsmassnahmen und informiert den Kunden ohne Verzug über Verletzungen der Datensicherheit. Die eingesetzten Unterauftragsbearbeiter und Bearbeitungsorte stehen in der Datenschutzerklärung der Finpath GmbH (<a href="${links.privacy}">finpath.ch/datenschutz</a>). Auf Wunsch schliessen die Parteien einen separaten Auftragsbearbeitungsvertrag ab.</p>`,
  },
  {
    title: "7. Verfügbarkeit und Support",
    html: `<p>Finpath bemüht sich um eine hohe Verfügbarkeit von Finly, kann einen unterbrechungsfreien Betrieb aber nicht garantieren. Wartungsarbeiten führt Finpath wenn möglich ausserhalb der Bürozeiten durch und kündigt grössere Unterbrüche an. Support erfolgt an Werktagen per E-Mail, Telefon oder WhatsApp.</p>`,
  },
  {
    title: "8. Haftung",
    html: `<p>Finpath haftet für Schäden, die sie vorsätzlich oder grobfahrlässig verursacht. Die Haftung für leichte Fahrlässigkeit, für indirekte Schäden und entgangenen Gewinn ist ausgeschlossen, soweit gesetzlich zulässig. In jedem Fall ist die Haftung auf die Lizenzgebühren der letzten zwölf Monate begrenzt. Für Beratungsergebnisse und Entscheide des Kunden gegenüber seiner Kundschaft haftet Finpath nicht.</p>`,
  },
  {
    title: "9. Laufzeit, Kündigung und Datenexport",
    html: `<p>Der Vertrag läuft auf unbestimmte Zeit und kann von beiden Parteien mit einer Frist von einem Monat auf Ende eines Monats gekündigt werden, sofern nichts anderes vereinbart ist. Nach Vertragsende kann der Kunde seine Daten während 30 Tagen exportieren. Danach löscht Finpath sie, soweit keine gesetzliche Aufbewahrungspflicht besteht.</p>`,
  },
  {
    title: "10. Änderungen der AGB",
    html: `<p>Finpath kann diese AGB anpassen. Änderungen werden dem Kunden mindestens 30 Tage vor Inkrafttreten mitgeteilt. Ist der Kunde nicht einverstanden, kann er auf das Inkrafttreten kündigen.</p>`,
  },
  {
    title: "11. Anwendbares Recht und Gerichtsstand",
    html: `<p>Es gilt Schweizer Recht unter Ausschluss des Wiener Kaufrechts. Gerichtsstand ist der Sitz der ${company.legalName}.</p>`,
  },
];
