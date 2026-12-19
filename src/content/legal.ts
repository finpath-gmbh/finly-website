import { company } from "./site";

/**
 * Imprint, privacy policy and terms of finly.ch.
 * Privacy policy and terms are drafts written on 19.12.2026 (based on Finpath's privacy policy 2.1).
 * TODO(Fynn): both drafts must be checked legally before go-live.
 */

export const impressumMeta = {
  title: "Impressum",
  description: "Impressum von finly.ch: Finly ist ein Angebot der Finpath GmbH in Glattbrugg.",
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

export const legalDraftNote = "Entwurf vom 19.12.2026. Vor der Veröffentlichung rechtlich prüfen lassen.";

const mail = `<a href="mailto:${company.email}">${company.email}</a>`;

/* ------------------------------ Datenschutz ------------------------------ */

export const datenschutzMeta = {
  title: "Datenschutz",
  description: "Datenschutzerklärung von Finly: welche Daten die Finpath GmbH bei der Nutzung von finly.ch und der Finly-App bearbeitet.",
};

export const datenschutzVersion = "Entwurf 0.1 · Stand: 19.12.2026";

export const datenschutzSections: { title: string; html: string }[] = [
  {
    title: "1. Wer wir sind",
    html: `<p>Finly ist eine Software für Finanz- und Versicherungsberater. Verantwortlich für die Bearbeitung von Personendaten nach dieser Erklärung ist:</p><p>${company.legalName}<br>${company.street}<br>${company.city}<br>E-Mail: ${mail}</p><p>Diese Erklärung gilt für die Website finly.ch, die Anwendung unter app.finly.ch sowie für Anfragen, Support und Verträge rund um Finly. Wir bearbeiten Personendaten nach dem Bundesgesetz über den Datenschutz (DSG) und der Datenschutzverordnung (DSV). Soweit die EU-Datenschutz-Grundverordnung (DSGVO) anwendbar ist, stützen wir uns auf die Vertragserfüllung, rechtliche Pflichten, unsere berechtigten Interessen oder deine Einwilligung.</p>`,
  },
  {
    title: "2. Zwei Rollen: verantwortlich und Auftragsbearbeiterin",
    html: `<p><b>Daten deiner Kundinnen und Kunden:</b> Wenn du in Finly Daten über deine Kundschaft erfasst (z. B. Bedarfsanalysen, Policen, Dokumente), bist du bzw. dein Unternehmen dafür verantwortlich. Wir bearbeiten diese Daten nur in deinem Auftrag und nach deinen Weisungen als Auftragsbearbeiterin. Die Einzelheiten regeln die AGB (Ziffer Datenschutz und Auftragsbearbeitung).</p><p><b>Deine eigenen Daten:</b> Für Daten, die wir über dich als Nutzerin oder Nutzer, Interessentin oder Interessent oder Vertragspartner bearbeiten, sind wir verantwortlich. Darum geht es in dieser Erklärung.</p>`,
  },
  {
    title: "3. Welche Daten wir bearbeiten",
    html: `<ul><li><b>Website:</b> Beim Aufruf von finly.ch speichert unser Server technische Angaben wie IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und verweisende Website. Wir setzen auf finly.ch keine Tracking- oder Werbe-Cookies ein.</li><li><b>Anfragen:</b> Wenn du uns per E-Mail, Telefon oder WhatsApp kontaktierst, z. B. für eine Demo, bearbeiten wir deine Kontaktdaten und den Inhalt der Anfrage.</li><li><b>Konto und Nutzung:</b> Name, geschäftliche Kontaktdaten, Unternehmen, Rolle, Anmeldedaten, Lizenzen sowie Protokolldaten der Anwendung (z. B. Anmeldungen, Änderungen, Fehlermeldungen).</li><li><b>Vertrag und Abrechnung:</b> Rechnungsadresse, gebuchte Lizenzen und Dienste, Zahlungsangaben und Korrespondenz.</li><li><b>Support:</b> Inhalte von Support-Anfragen. Für die Fehlersuche greifen wir nur im nötigen Umfang und wenn möglich mit deiner Zustimmung auf deinen Arbeitsbereich zu.</li></ul>`,
  },
  {
    title: "4. Zwecke",
    html: `<ul><li>Bereitstellung, Betrieb, Sicherheit und Weiterentwicklung von Finly</li><li>Abschluss und Abwicklung von Verträgen, Abrechnung und Inkasso</li><li>Beantwortung von Anfragen, Demos, Einrichtung und Support</li><li>Information über Neuerungen von Finly und Angebote der Finpath GmbH an bestehende Kunden; du kannst dem jederzeit widersprechen</li><li>Erfüllung gesetzlicher Pflichten, z. B. Aufbewahrungspflichten</li><li>Durchsetzung und Abwehr von Rechtsansprüchen</li></ul>`,
  },
  {
    title: "5. Dienstleister und Empfänger",
    html: `<p>Wir verkaufen keine Personendaten. Wir setzen Dienstleister als Auftragsbearbeiter ein, die Daten nur in unserem Auftrag bearbeiten und vertraglich zu Vertraulichkeit und Datenschutz verpflichtet sind:</p><ul><li>Hosting und Betrieb der Website und der Anwendung</li><li>Softwareentwicklung, Wartung und technischer Support</li><li>Anmeldung und Benutzerverwaltung</li><li>elektronische Signatur, inkl. SMS-Versand von Bestätigungscodes</li><li>E-Mail, Büro- und Kommunikationsdienste</li><li>Zahlungsabwicklung, Buchhaltung und Treuhand</li><li>KI-gestützte Funktionen (siehe Ziffer 6)</li></ul><p>Behörden und Gerichten geben wir Daten nur bekannt, wenn wir dazu verpflichtet sind.</p>`,
  },
  {
    title: "6. Künstliche Intelligenz",
    html: `<p>Einzelne Funktionen von Finly nutzen KI, z. B. das Antragsmanagement, das Angaben aus Antragsdokumenten ausliest. Zudem setzen wir intern und auf Wunsch unserer Kunden KI-Assistenten ein, derzeit Claude der Anthropic Ireland, Limited bzw. Anthropic, PBC.</p><ul><li>Die Anbieter bearbeiten Daten nur in unserem Auftrag und verwenden sie nicht zum Training ihrer KI-Modelle.</li><li>Ergebnisse der KI sind Vorschläge. Entscheide und Nachrichten an Kundinnen und Kunden werden von einem Menschen geprüft und freigegeben. Es finden keine automatisierten Einzelentscheidungen im Sinne von Art. 21 DSG statt.</li></ul>`,
  },
  {
    title: "7. Bearbeitungsort und Bekanntgabe ins Ausland",
    html: `<p>Die Server von Finly stehen in der EU. Einzelne Dienstleister bearbeiten Daten auch in anderen Staaten:</p><table><thead><tr><th>Staat</th><th>Zweck</th><th>Garantie</th></tr></thead><tbody><tr><td>EU / EWR</td><td>Hosting, KI-Funktionen, Büro- und Kommunikationsdienste</td><td>vom Bundesrat anerkanntes angemessenes Datenschutzniveau</td></tr><tr><td>USA</td><td>KI-Funktionen, Kommunikationsdienste, SMS-Versand</td><td>Swiss-U.S. Data Privacy Framework, sofern der Empfänger zertifiziert ist; sonst vom EDÖB anerkannte Standardvertragsklauseln</td></tr><tr><td>Pakistan</td><td>Softwareentwicklung und technischer Support</td><td>vom EDÖB anerkannte Standardvertragsklauseln und zusätzliche technische Massnahmen (eingeschränkte und protokollierte Zugriffe, Zugriff auf Kundendaten nur im technisch nötigen Einzelfall)</td></tr></tbody></table><p>Eine Kopie der jeweiligen Garantien kannst du bei uns anfordern.</p>`,
  },
  {
    title: "8. Aufbewahrung und Löschung",
    html: `<p>Wir bewahren Personendaten so lange auf, wie es für die genannten Zwecke nötig ist oder das Gesetz es verlangt, z. B. Buchhaltungsunterlagen während zehn Jahren. Server-Protokolle der Website löschen wir nach kurzer Zeit. Nach Vertragsende kannst du die Daten deines Arbeitsbereichs exportieren; danach löschen wir sie gemäss den AGB.</p>`,
  },
  {
    title: "9. Datensicherheit",
    html: `<p>Wir schützen Personendaten mit angemessenen technischen und organisatorischen Massnahmen, z. B. verschlüsselter Übertragung, Rollen und Berechtigungen, Protokollierung von Zugriffen und regelmässigen Datensicherungen. Eine absolute Sicherheit kann niemand garantieren.</p>`,
  },
  {
    title: "10. Deine Rechte",
    html: `<p>Du kannst Auskunft über deine Personendaten verlangen, unrichtige Daten berichtigen und Daten löschen lassen, der Bearbeitung widersprechen und die Herausgabe oder Übertragung deiner Daten verlangen, soweit das Gesetz dies vorsieht. Schreib uns dazu an ${mail}. Du kannst dich ausserdem beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) beschweren.</p><p>Geht es um Daten, die ein Berater über dich in Finly erfasst hat, wende dich bitte direkt an diesen Berater. Er ist dafür verantwortlich.</p>`,
  },
  {
    title: "11. Änderungen",
    html: `<p>Wir können diese Datenschutzerklärung anpassen. Es gilt die auf finly.ch veröffentlichte Fassung.</p>`,
  },
];

/* ------------------------------ AGB ------------------------------ */

export const agbMeta = {
  title: "AGB",
  description: "Allgemeine Geschäftsbedingungen der Finpath GmbH für die Nutzung der Software Finly.",
};

export const agbVersion = "Entwurf 0.1 · Stand: 19.12.2026";

export const agbSections: { title: string; html: string }[] = [
  {
    title: "1. Geltungsbereich",
    html: `<p>Diese AGB regeln die Nutzung der Software Finly (app.finly.ch) und der zugehörigen Dienste der ${company.legalName}, ${company.street}, ${company.city} («Finpath»). Finly richtet sich an Unternehmen und selbständig tätige Finanz- und Versicherungsberater («Kunde»), nicht an Konsumenten. Abweichende Bedingungen des Kunden gelten nur, wenn Finpath sie schriftlich bestätigt.</p>`,
  },
  {
    title: "2. Vertragsschluss und Testzugang",
    html: `<p>Der Vertrag kommt mit der Bestätigung von Finpath oder mit der Freischaltung der Lizenzen zustande. Ein Testzugang ist kostenlos und unverbindlich; Finpath kann ihn jederzeit beenden.</p>`,
  },
  {
    title: "3. Leistungen",
    html: `<p>Finpath stellt Finly als Software im Browser bereit, im Umfang der gebuchten Lizenzen und gemäss der Beschreibung auf finly.ch. Finpath entwickelt Finly laufend weiter und darf Funktionen ändern, solange der Kern der vereinbarten Leistung erhalten bleibt. Zusatzdienste wie Datenübernahme, KI-Einrichtung, Marketing oder Innendienst werden separat offeriert und vereinbart.</p>`,
  },
  {
    title: "4. Preise und Zahlung",
    html: `<p>Lizenzen werden pro Monat und pro Person abgerechnet. Es gelten die Preise gemäss Offerte bzw. Preisliste auf finly.ch, in Schweizer Franken und zuzüglich MWST. Rechnungen sind innert 30 Tagen zahlbar. Bei Zahlungsverzug kann Finpath den Zugang nach Mahnung sperren. Preisänderungen kündigt Finpath mindestens zwei Monate im Voraus an; der Kunde kann in diesem Fall auf das Inkrafttreten kündigen.</p>`,
  },
  {
    title: "5. Pflichten des Kunden",
    html: `<ul><li>Der Kunde hält Zugangsdaten geheim und sorgt dafür, dass nur berechtigte Personen Finly nutzen.</li><li>Er stellt sicher, dass er die Daten seiner Kundschaft rechtmässig in Finly bearbeiten darf, insbesondere mit den nötigen Einwilligungen und Informationen (z. B. im Maklermandat).</li><li>Er bleibt für seine eigenen beruflichen und aufsichtsrechtlichen Pflichten verantwortlich, auch wenn Finly ihn dabei unterstützt.</li><li>Er prüft Ergebnisse von KI-Funktionen, bevor er sie verwendet.</li></ul>`,
  },
  {
    title: "6. Daten, Datenschutz und Auftragsbearbeitung",
    html: `<p>Die Daten, die der Kunde in Finly erfasst, gehören dem Kunden. Finpath bearbeitet sie nur zur Erbringung der Leistungen, nach den Weisungen des Kunden und als Auftragsbearbeiterin im Sinne von Art. 9 DSG. Finpath verpflichtet ihre Mitarbeitenden und Unterauftragsbearbeiter zur Vertraulichkeit, trifft angemessene Sicherheitsmassnahmen und informiert den Kunden ohne Verzug über Verletzungen der Datensicherheit. Die eingesetzten Unterauftragsbearbeiter und Bearbeitungsorte stehen in der Datenschutzerklärung auf finly.ch. Auf Wunsch schliessen die Parteien einen separaten Auftragsbearbeitungsvertrag ab.</p>`,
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
