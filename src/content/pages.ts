/**
 * Texts for /vergleich, /roadmap, /partner and the AI section.
 * Facts: Finly changelog, the live app, Finpath's own workflows. Planned items are marked as such.
 */

/* ------------------------------ Vergleich ------------------------------ */

export const comparisonMeta = {
  title: "Finly im Vergleich",
  description:
    "Finly, generische CRM-Systeme oder Excel? Wo Finly für Schweizer Finanz- und Versicherungsberater stark ist, ehrlich verglichen.",
};

export const comparison = {
  eyebrow: "Vergleich",
  title: "Warum Berater zu Finly wechseln",
  text: "Ein CRM für alle ist nicht automatisch ein CRM für Finanzberater. Hier siehst du, wo Finly gegenüber generischen Systemen und Excel-Listen stark ist.",
  columns: ["Finly", "Generisches CRM", "Excel & Eigenbau"],
  columnNotes: ["", "z. B. HubSpot, Monday, Asana, Odoo", "Listen, Ordner, eigene Tools"],
  /** yes | partial | no, with a short note where it helps. */
  rows: [
    { label: "Für Schweizer Finanz- und Versicherungsberater gebaut", values: [["yes"], ["no", "selbst aufbauen"], ["no"]] },
    { label: "Geführte Bedarfsanalyse mit Grafiken", values: [["yes"], ["no"], ["no"]] },
    { label: "Policen mit Ablauf, Kündigungsrecht und Prämie", values: [["yes"], ["partial", "eigene Felder nötig"], ["partial", "manuell"]] },
    { label: "Maklermandat digital unterschreiben", values: [["yes"], ["partial", "Zusatztool"], ["no"]] },
    { label: "Ausschreibungen und Offertvergleich", values: [["yes"], ["no"], ["partial", "manuell"]] },
    { label: "Fristen werden automatisch zu Aufgaben", values: [["yes"], ["partial", "eigene Automationen"], ["no"]] },
    { label: "Courtagen pro Berater und Rolle aufgeteilt", values: [["yes"], ["no", "selbst bauen"], ["partial", "manuell"]] },
    { label: "Zahlen für das FINMA-Reporting", values: [["yes"], ["no"], ["partial", "manuell"]] },
    { label: "Honorare per QR-Rechnung", values: [["yes"], ["partial", "Zusatztool"], ["partial", "separat"]] },
    { label: "Startklar ohne Einrichtungsprojekt", values: [["yes"], ["no", "aufwendig"], ["yes"]] },
    { label: "Support aus der Schweiz, von Beratern", values: [["yes"], ["no", "global"], ["no"]] },
  ] as { label: string; values: [("yes" | "partial" | "no"), string?][] }[],
  note: "Stand Dezember 2026. Generische Systeme lassen sich vieles beibringen, mit Einrichtungsaufwand, Zusatztools oder Entwicklern.",
  strengths: [
    { icon: "ClipboardList", title: "Die Beratung im Zentrum", text: "Andere Systeme verwalten Kontakte und Deals. Finly führt dich durch das Beratungsgespräch und füllt dabei das CRM." },
    { icon: "ShieldCheck", title: "Branchenlogik eingebaut", text: "Policen, Mandate, Kündigungsfristen und Vorsorge sind von Anfang an da, nicht erst nach Wochen Einrichtung." },
    { icon: "Users", title: "Ein System statt fünf", text: "Analyse, CRM, Unterschrift, Aufgaben, Dokumente und Rechnungen an einem Ort, ohne Zusatztools." },
    { icon: "BadgeCheck", title: "Von Beratern für Berater", text: "Finly ist bei Finpath täglich im Einsatz. Was dort fehlt, wird gebaut." },
  ],
  branch: {
    title: "Und andere Branchenlösungen?",
    text: "Es gibt weitere CRM-Systeme für Broker in der Schweiz. Jedes hat seine Stärken. Wir zeigen dir in einer Demo gern an deinen eigenen Abläufen, wo Finly für dich besser passt und wo nicht.",
  },
};

/* ------------------------------ Roadmap ------------------------------ */

export const roadmapMeta = {
  title: "Roadmap",
  description: "Wo Finly heute steht und was als Nächstes kommt: alle Neuerungen seit dem Start und die geplanten Funktionen.",
};

export const roadmap = {
  eyebrow: "Roadmap",
  title: "Wo wir stehen und was kommt",
  text: "Finly wächst mit den Beratern, die es täglich nutzen. Hier siehst du, was seit dem Start dazugekommen ist und woran wir arbeiten.",
  done: [
    { date: "Juni 2025", title: "Finly ist öffentlich verfügbar", text: "Eigene Analyse-Präsentationen, Notizvorlagen und ein Onboarding mit Beispielvorlagen." },
    { date: "Juli 2025", title: "Potenziale und Mandatsprivilegien", text: "Umsatzchancen pro Kunde und Einwilligungen pro Versicherer strukturiert erfasst." },
    { date: "August 2025", title: "Empfehlungsprogramm", text: "Finly weiterempfehlen und dafür belohnt werden." },
    { date: "September 2025", title: "Firmenkunden, Notizen, Policenvorschläge", text: "Firmen zentral verwalten, Beratungsnotizen strukturieren, passende Policen vorgeschlagen bekommen." },
    { date: "Oktober 2025", title: "Digitales Mandat und Ausschreibungen", text: "Maklermandat digital unterschreiben und Motorfahrzeug-Ausschreibungen direkt aus der Analyse." },
    { date: "Januar 2026", title: "Reporting, Kanban und Anbieter", text: "Analyse-Badges für Datenqualität, Kanban-Boards, Reports und erweiterte Verwaltung der Versicherer-Kontakte." },
    { date: "Mai 2026", title: "Anträge, Vorlagen und QR-Rechnungen", text: "Antragsmanagement mit KI-Unterstützung, eigene PDF-Vorlagen und Honorarabrechnung per QR-Rechnung." },
    { date: "Heute verfügbar", title: "Courtagenmanagement und FINMA-Reporting", text: "Courtagen pro Police und Berater aufgeteilt, Zahlen für das FINMA-Reporting direkt aus Finly." },
  ],
  now: [
    "KI im Antragsmanagement: Police und Antrag in einem Schritt, auch für ganze Familien",
    "Vollständigere KI-Auswertung von Antrags- und Policendokumenten",
    "Beratungsprotokolle und Kündigungen direkt aus Finly signieren lassen",
    "Neues Beratungstool mit KI",
  ],
  later: [
    "Kontaktbuch",
    "Kundenübergreifende Potenziale, Policen und Dokumente",
    "Familienverknüpfungen mit Verlauf",
    "Kommentare mit Absender (Gesellschaft oder Kunde)",
    "Ersatzprodukte schliessen Ablaufaufgaben automatisch",
    "Aufgabenvorlagen und automatische Titel bei Anträgen",
    "Mehrere Potenziale pro Aufgabe",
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
  text: "Finpath arbeitet seit Jahren mit Finly, KI und einem eingespielten Back-Office. Dieses Modell öffnen wir für unabhängige Broker: Du konzentrierst dich auf die Beratung, wir bringen System, Marketing und Automatisierung.",
  blocks: [
    { icon: "LayoutDashboard", title: "System", text: "Finly als CRM, eingerichtet mit deinen Vorlagen, Abläufen und Daten." },
    { icon: "Megaphone", title: "Marketing as a Service", text: "Auftritt, Inhalte und Kampagnen für dein Büro, ohne eigene Marketingabteilung." },
    { icon: "Sparkles", title: "KI-Einrichtung", text: "Claude für dein Büro eingerichtet: datenschutzkonform, mit allen Anweisungen und Abläufen als Lernpaket für dein Team." },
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
    { icon: "FileSignature", title: "Anträge erfassen", text: "Unterschriebener Antrag rein, Claude legt ihn in Finly ab, ergänzt die Daten und erstellt die Aufgabe für den Innendienst." },
    { icon: "Receipt", title: "Abos und Rechnungen", text: "Neue Kundenabos werden angelegt und in der Finly-Aufgabe protokolliert." },
    { icon: "Mail", title: "Mails und Nachrichten", text: "Antworten werden als Entwurf vorbereitet. Gesendet wird nur vom Menschen." },
    { icon: "Mic", title: "Sprachnachrichten", text: "Werden lokal auf dem eigenen Computer in Text umgewandelt, ohne Cloud." },
    { icon: "FileText", title: "Unterlagen und Website", text: "Factsheets, Präsentationen und Änderungen an der Website entstehen im Gespräch mit Claude." },
  ],
  privacy: {
    title: "Datenschutzkonform eingerichtet",
    points: [
      "KI-Einsatz in der Datenschutzerklärung offengelegt",
      "Anbieter als Auftragsbearbeiter vertraglich eingebunden",
      "Interne Weisung: was die KI darf und was nicht",
      "Nichts wird ohne Freigabe versendet",
    ],
  },
  cta: "Das richten wir auch für dein Büro ein",
};
