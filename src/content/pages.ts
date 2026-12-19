/**
 * Texts for /roadmap, /partner and the AI section.
 * Facts: the Finpath instance of Finly and Finpath's own workflows. Planned items are marked as such.
 */

/* ------------------------------ Roadmap ------------------------------ */

export const roadmapMeta = {
  title: "Roadmap",
  description: "Wo Finly heute steht und was als Nächstes kommt: verfügbare Funktionen, laufende Entwicklung und geplante Erweiterungen.",
};

export const roadmap = {
  eyebrow: "Roadmap",
  title: "Wo wir stehen und was kommt",
  text: "Finly wird von der Finpath GmbH laufend weiterentwickelt. Hier siehst du, was heute verfügbar ist, was in der Beta läuft, woran wir arbeiten und was geplant ist.",
  /** Available today in the Finpath instance. No dates on purpose. */
  done: [
    { title: "Bedarfsanalyse und Kundendossier", text: "Geführte Analyse mit Grafiken, Kunden, Familien und Firmen an einem Ort." },
    { title: "Mandate digital unterschreiben", text: "Maklermandat und Mandatsprivilegien pro Versicherer, digital signiert." },
    { title: "Policen, Anträge und Ausschreibungen", text: "Policen mit Fristen, Antragsmanagement, Ausschreibungen aus der Analyse." },
    { title: "Courtagenmanagement", text: "Courtagen pro Police und pro Berater aufgeteilt, mit allen Beteiligten." },
    { title: "Aufgaben, Kanban und Vorlagen", text: "Fristen werden zu Aufgaben, Boards für Teams, eigene PDF-Vorlagen." },
    { title: "Honorare per QR-Rechnung", text: "Beratungshonorare direkt aus Finly abrechnen." },
    { title: "Globale Suche", text: "Ein Suchfeld für Kunden, Leads, Policen, Anträge, Rechnungen, Aufgaben und Dokumente. Jede Person sieht nur, was sie sehen darf." },
    { title: "Pages und Sammlungen", text: "Eigene Wissensdatenbank mit Editor, Tabellen, Bildern und Dateien." },
    { title: "Rechnungen und Zahlungsreporting", text: "Courtagenrechnungen aus Police und Antrag, Zahlungseingang, Durchlaufzeit, Stornoanteile und Cashflow." },
    { title: "Unterschreiben auf dem Handy", text: "Analyse und Mandat bequem auf dem Handy unterschreiben, Link per SMS und Mail." },
    { title: "Leads nach Quelle", text: "Leads nach Quelle, Kampagne oder empfehlendem Kontakt filtern, als Ansicht speicherbar." },
    { title: "Peerly", text: "Persönliche Empfehlungslinks mit Erklärvideos." },
  ],
  /** In testing with Finpath, shown as «Beta» (decision Fynn 19.12.2026). */
  beta: [
    "Advisely: interaktive Beratung statt PDF-Bericht",
    "KI im Antragsmanagement: Police und Antrag aus Dokumenten erfassen, auch für ganze Familien",
    "KI-Berichte: Vergleiche und Berichtsentwürfe aus den Kundendaten in Finly",
  ],
  now: [
    "Signaturen aus Finly für weitere Dokumente wie Beratungsprotokolle und Kündigungen",
    "FINMA-Reporting: Zahlen für die jährliche Meldung direkt aus Finly",
  ],
  later: [
    "Neues Beratungstool mit KI",
    "Kontaktbuch",
    "Kundenübergreifende Potenziale, Policen und Dokumente",
    "Familienverknüpfungen mit Verlauf",
    "Kommentare mit Absender (Gesellschaft oder Kunde)",
    "Ersatzprodukte schliessen Ablaufaufgaben automatisch",
    "Aufgabenvorlagen und automatische Titel bei Anträgen",
    "Aufgaben miteinander verknüpfen",
    "Ablaufende Policen direkt an den zuständigen Berater",
    "Ordnerstruktur mit Unterordnern und Tabellenansicht",
    "Bessere Dokumentenvorschau",
    "Abos im Kundenprofil und Rechnungen daraus",
    "Anpassbare Honorarrechnungen",
    "Bankangaben im Kundenprofil",
    "Monatliche Prämie bei Anträgen",
    "Kündigungsvorlagen mit Versichereradresse",
    "Netto-Rente in der Vorsorgeprojektion",
    "Kombiprodukte und Leistungsübersichten mit KI-Fragen zu den AVB",
    "KI-Dokumente wie Kündigungen und Beratungsschreiben",
    "Verbesserte Ausschreibungen",
    "Tabellen einfacher anpassen",
    "App mit Finly-Anbindung für mehr Automatisierung",
  ],
};

/* ------------------------------ Partner ------------------------------ */

export const partnerMeta = {
  title: "Partnerprogramm",
  description:
    "Das Finpath-Partnerprogramm für unabhängige Broker: System, Marketing, KI-Einrichtung inklusive Datenschutz und Innendienst. In Vorbereitung.",
};

export const partner = {
  badge: "In Vorbereitung",
  eyebrow: "Partnerprogramm",
  title: "Mehr als eine Software",
  text: "Finpath arbeitet täglich mit Finly, KI und einem eingespielten Back-Office. Dieses Modell öffnen wir für unabhängige Broker: Du konzentrierst dich auf die Beratung, wir bringen System, Marketing und Automatisierung.",
  blocks: [
    { icon: "LayoutDashboard", title: "System", text: "Finly als CRM, eingerichtet mit deinen Vorlagen, Abläufen und Daten." },
    { icon: "Megaphone", title: "Marketing as a Service", text: "Auftritt, Inhalte und Kampagnen für dein Büro, ohne eigene Marketingabteilung." },
    { icon: "Sparkles", title: "KI-Einrichtung", text: "Claude für dein Büro eingerichtet: mit Datenschutz-Weisung und allen Anweisungen und Abläufen als Lernpaket für dein Team." },
    { icon: "Headset", title: "Innendienst", text: "Unterstützung bei Anträgen, Policen und Administration, wenn es eng wird." },
    { icon: "Lock", title: "Datenschutz-Know-how", text: "Vorlagen und Erfahrung für DSG, Mandate und den sauberen Einsatz von KI." },
  ],
  more: "Mehr folgt",
  moreText: "Weitere Bausteine sind in Vorbereitung. Wir informieren dich, sobald sie bereit sind.",
  cta: "Interesse anmelden",
  ctaNote: "Wir melden uns, sobald das Programm startet. Unverbindlich.",
};

/* ------------------------------ KI / Claude ------------------------------ */

export const ai = {
  eyebrow: "KI im Alltag",
  title: "So arbeitet Finpath mit Claude",
  text: "Bei Finpath erledigt der KI-Assistent Claude einen grossen Teil der Routinearbeit rund um Finly. Der Mensch entscheidet, Claude bereitet vor.",
  flow: ["Auftrag", "Claude bereitet vor", "Du prüfst und gibst frei", "Abgelegt in Finly"],
  examples: [
    { icon: "ListChecks", key: "aufgabe", title: "Aufgaben an Claude geben", text: "Du gibst eine Aufgabe in Finly an Claude. Claude arbeitet die Punkte ab, schreibt den Stand in die Aktivität und setzt sie auf «Claude Freigabe»." },
    { icon: "FileSignature", key: "antrag", title: "Anträge erfassen", text: "Unterschriebener Antrag rein, Claude legt ihn in Finly ab, ergänzt die Daten und erstellt die Aufgabe für den Innendienst." },
    { icon: "Receipt", key: "abo", title: "Abos und Rechnungen", text: "Neue Kundenabos werden angelegt und in der Finly-Aufgabe protokolliert." },
    { icon: "Mail", key: "mail", title: "Mails und Nachrichten", text: "Antworten werden als Entwurf vorbereitet. Gesendet wird erst nach deiner Freigabe." },
    { icon: "Mic", key: "sprache", title: "Sprachnachrichten", text: "Kommen per WhatsApp oder Mail rein, werden lokal auf dem eigenen Computer in Text umgewandelt und als Notiz abgelegt. Die Antwort geht nach deiner Freigabe auf dem gleichen Weg zurück." },
    { icon: "FileText", key: "unterlagen", title: "Unterlagen und Website", text: "Factsheets, Präsentationen und Änderungen an der Website entstehen im Gespräch mit Claude." },
  ],
  privacy: {
    title: "Mit Blick auf den Datenschutz eingerichtet",
    points: [
      "KI-Einsatz in der Datenschutzerklärung offengelegt",
      "Anbieter als Auftragsbearbeiter vertraglich eingebunden",
      "Interne Weisung: was die KI darf und was nicht",
      "Nichts wird ohne Freigabe versendet",
    ],
  },
  cta: "Das richten wir auch für dein Büro ein",
};
