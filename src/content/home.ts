/**
 * All texts of the Finly home page.
 * Facts come from the Finly app and from Finpath. No texts or images from the old website (rule Fynn 19.12.2026).
 * Never invent figures, customers or testimonials here. Missing facts stay a visible TODO.
 */

export const homeMeta = {
  title: "Finly – das CRM für Schweizer Finanz- und Versicherungsberater",
  description:
    "Bedarfsanalyse, Kundendossier, Mandate, Aufgaben und Abrechnung in einem System. Finly nimmt dir die Administration ab, damit du mehr Zeit für deine Kundinnen und Kunden hast.",
};

export const hero = {
  eyebrow: "Das CRM für Finanzberater in der Schweiz",
  title: "Weniger Admin.",
  highlight: "Mehr Beratung.",
  text: "Finly begleitet dich durch den ganzen Beratungsprozess: vom ersten Lead über die Bedarfsanalyse und das Mandat bis zur Police und zur Abrechnung. Du erfasst alles einmal, und es steht überall dort, wo du es brauchst.",
  primary: { label: "Demo anfragen" },
  secondary: { label: "Zur App" },
  badges: ["Eine Lösung der Finpath GmbH", "Täglich im Einsatz bei Finpath", "Persönlicher Support"],
};

export const values = [
  {
    icon: "MapPin",
    title: "Arbeite, wo du willst",
    text: "Im Büro, beim Kunden oder unterwegs: Kundendaten, Aufgaben und Dokumente sind im Browser und auf dem Handy griffbereit.",
  },
  {
    icon: "LayoutDashboard",
    title: "Sieh, was ansteht",
    text: "Pendenzen, Erinnerungen und offene Potenziale an einem Ort. Nichts geht zwischen Excel, Ordnern und Notizzetteln verloren.",
  },
  {
    icon: "Sparkles",
    title: "Berate persönlicher",
    text: "Was du im Gespräch erfasst, wird ausgewertet und für die nächsten Schritte vorbereitet. So bleibt mehr Zeit für das, was zählt.",
  },
];

export const analysis = {
  eyebrow: "Bedarfsanalyse",
  title: "Die Analyse, die dein CRM gleich mitfüllt",
  text: "Führe deine Kundinnen und Kunden Schritt für Schritt durch ein Gespräch, das zu deinem Beratungsstil passt. Was ihr erfasst, landet direkt im Kundendossier, ohne doppelte Eingabe.",
  points: [
    {
      title: "Über 100 Datenpunkte, ein Gespräch",
      text: "Personalien, Einkommen, Budget, Vermögen, Vorsorge und bestehende Versicherungen in einem geführten Ablauf.",
    },
    {
      title: "Klare Grafiken statt Zahlenkolonnen",
      text: "Budget, Deckungen und Vorsorgelücken auf einen Blick, direkt im Termin mit dem Kunden.",
    },
    {
      title: "Deine Vorlagen, deine Präsentation",
      text: "Analyse-Vorlagen und Präsentationen passt du an. Notizvorlagen sorgen für strukturierte Gespräche.",
    },
  ],
  steps: ["Personalien", "Einkommen & Budget", "Vermögen", "Vorsorge", "Versicherungen", "Empfehlung"],
};

export const signature = {
  eyebrow: "Mandat & Unterschrift",
  title: "Unterschreiben ohne Papierstapel",
  text: "Das Maklermandat unterschreibt deine Kundin digital, direkt am Ende des Gesprächs. Das signierte Dokument liegt sofort im Kundendossier.",
  steps: [
    { title: "Gespräch abschliessen", text: "Die Analyse ist erfasst, die Empfehlung besprochen." },
    { title: "Mandat digital unterschreiben", text: "Auf dem Tablet oder Handy, ohne Ausdruck und Scan." },
    { title: "Mandatsprivilegien erfassen", text: "Pro Versicherer sauber dokumentiert und nachvollziehbar." },
    { title: "Alles im Dossier", text: "Das signierte PDF liegt beim Kunden, für dich und dein Team." },
  ],
};

export const journey = {
  eyebrow: "Ein durchgängiger Ablauf",
  title: "Vom Lead bis zur Abrechnung in einem System",
  text: "Jeder Schritt baut auf dem vorherigen auf. Daten, die einmal erfasst sind, wandern mit.",
  steps: [
    { icon: "UserPlus", title: "Lead", text: "Kontakte mit Quelle erfassen, zuweisen und nachfassen, auf dem Handy mit Anruf per Klick." },
    { icon: "ClipboardList", title: "Analyse", text: "Bedarf im Gespräch erfassen und Lücken sichtbar machen." },
    { icon: "Send", title: "Ausschreibung", text: "Aus den Analysedaten eine Ausschreibung erstellen, zum Beispiel für die Motorfahrzeugversicherung." },
    { icon: "FileSignature", title: "Antrag", text: "Offerten, Anträge und Policen verknüpft, mit KI-Unterstützung im Antragsmanagement." },
    { icon: "ShieldCheck", title: "Police", text: "Policen mit Versicherer, Prämie und Dokumenten direkt beim Kunden." },
    { icon: "Receipt", title: "Abrechnung", text: "Courtagen pro Berater aufteilen, Honorare per QR-Rechnung abrechnen. FINMA-Reporting in Entwicklung." },
  ],
};

export const features = {
  eyebrow: "Das ganze CRM",
  title: "Alles über deine Kunden an einem Ort",
  text: "Finly ersetzt Excel-Listen, Ordner auf dem Laufwerk und verstreute Notizen.",
  more: "Alle Funktionen einzeln erklärt",
  items: [
    {
      icon: "Users",
      title: "Kundendossier",
      text: "Haushalt, Firmenkunden, Policen, Dokumente, Notizen und offene Aufgaben in einer Ansicht.",
    },
    {
      icon: "SquareKanban",
      title: "Aufgaben auf Boards",
      text: "Kanban-Boards für dich und dein Team. Aufgaben zuweisen, priorisieren und mit dem Kunden verknüpfen.",
    },
    {
      icon: "FolderOpen",
      title: "Dokumente pro Kunde",
      text: "So einfach wie ein Cloud-Laufwerk, aber direkt im CRM. Dazu eigene PDF-Vorlagen, vorausgefüllt mit Kundendaten.",
    },
    {
      icon: "Coins",
      title: "Provisionen und Courtagen",
      text: "Pro Police erwartet und erhalten, sauber aufgeteilt auf jeden Berater, Teamleiter und Tippgeber.",
    },
    {
      icon: "Lightbulb",
      title: "Policenvorschläge",
      text: "Finly schlägt passende Policen vor und hilft dir, Lücken beim Kunden früh zu erkennen.",
    },
    {
      icon: "BarChart3",
      title: "Reporting und FINMA",
      text: "Auswertungen nach Sparte, Versicherer und Berater. Das FINMA-Reporting ist in Entwicklung.",
    },
  ],
};

export const practice = {
  eyebrow: "Aus der Praxis",
  title: "Gebaut mit Beratern, im Alltag erprobt",
  text: "Finly ist das System, mit dem Finpath, ein unabhängiger Finanz- und Versicherungsbroker aus Glattbrugg, jeden Tag berät. Was sich im Beratungsalltag bewährt, fliesst direkt in die Weiterentwicklung ein.",
  points: [
    { title: "Aus dem Alltag", text: "Funktionen entstehen dort, wo Berater Zeit verlieren." },
    { title: "Ohne Ballast", text: "Die Abläufe, die du jeden Tag brauchst, ohne Umwege." },
    { title: "Kurzer Draht", text: "Fragen und Wünsche besprichst du direkt mit uns, nicht mit einem Callcenter." },
  ],
  partner: {
    href: "/partner",
    badge: "In Vorbereitung",
    title: "Mehr als eine Software",
    text: "Finpath bietet Beratungsbüros bald ein Partnerprogramm an: System, Marketing, KI-Automatisierung inklusive Datenschutz-Know-how und Unterstützung im Innendienst.",
    cta: "Interesse anmelden",
  },
};

export const security = {
  eyebrow: "Datenschutz & Sicherheit",
  title: "So geht Finly mit Kundendaten um",
  text: "Finanzdaten sind sensibel. Mit Rollen und Berechtigungen legst du fest, wer was sieht und bearbeitet.",
  items: [
    {
      icon: "Lock",
      title: "Rollen und Berechtigungen",
      text: "Jedes Büro verwaltet seine Daten in einem eigenen Arbeitsbereich, mit Teams und Rollen. Der Innendienst arbeitet mit, ohne alles ändern zu können.",
    },
    {
      icon: "ShieldCheck",
      title: "Deine Daten bleiben deine",
      text: "Die Finpath GmbH nutzt die Daten in deinem Arbeitsbereich nicht für eigene Zwecke. Einsicht nimmt sie nur, soweit es für Betrieb und IT-Support nötig ist.",
    },
    {
      icon: "Server",
      title: "Datenstandort",
      // TODO(Fynn): Serverstandort, Verschlüsselung und Sicherung von Afraz bestätigen lassen (mit Beleg). Keine absoluten Aussagen.
      text: "Finly läuft auf Servern in der EU. Details zu Bearbeitungsorten findest du in der Datenschutzerklärung der Finpath GmbH. TODO: Serverstandort bestätigen.",
    },
    {
      icon: "BadgeCheck",
      title: "Finpath GmbH als Ansprechpartnerin",
      text: "Finly ist eine Lösung der Finpath GmbH in Glattbrugg. Support von Leuten, die den Schweizer Beratungsmarkt kennen.",
    },
  ],
};

export const pricing = {
  eyebrow: "Preise",
  title: "Faire Lizenzen. Hilfe, wenn du sie willst.",
  text: "Die Software kostet wenig. Wo du mehr Unterstützung möchtest, buchst du sie dazu.",
  // TODO(Fynn): Preisvorschlag vom 19.12.2026, noch nicht freigegeben.
  todo: "Preisvorschlag vom 19.12.2026, noch nicht freigegeben.",
  note: "Alle Preise in CHF pro Monat, exkl. MWST. Monatlich kündbar.",
  plans: [
    {
      name: "Solo",
      for: "Für Einzelberater",
      price: "39",
      unit: "/ Monat",
      features: ["1 Berater", "Alle Funktionen inklusive", "Bedarfsanalyse, CRM, Mandate und Policen", "Support per WhatsApp und Mail"],
      highlight: false,
    },
    {
      name: "Büro",
      for: "Für Teams",
      price: "89",
      unit: "/ Monat",
      sub: "inkl. 3 Berater, jeder weitere CHF 25",
      features: ["Alles aus Solo", "Teams, Rollen und Berechtigungen", "Gemeinsame Vorlagen und Pages", "Einnahmen, Aufteilung und Reporting"],
      highlight: true,
    },
    {
      name: "Innendienst",
      for: "Zusatz zu Solo oder Büro",
      price: "19",
      unit: "/ Person / Monat",
      features: ["Zugriff auf Kunden, Leads und Aufgaben", "Anträge und Policen bearbeiten", "Ohne eigene Kundenerfassung"],
      highlight: false,
    },
  ],
  services: {
    title: "Zusatzdienste",
    text: "Hier unterstützen wir dich mit dem, was bei Finpath selbst täglich läuft. Preis auf Anfrage.",
    items: [
      { icon: "Send", title: "Datenübernahme", text: "Über Standard-Exporte inklusive. Manueller Umzug nach Aufwand." },
      { icon: "Sparkles", title: "KI-Einrichtung", text: "Claude für dein Büro eingerichtet, mit Datenschutz-Weisung und allen Anweisungen als Lernpaket." },
      { icon: "Megaphone", title: "Marketing as a Service", text: "Website, Inhalte und Kampagnen für dein Büro." },
      { icon: "Headset", title: "Innendienst auf Abruf", text: "Unterstützung bei Anträgen und Administration." },
    ],
  },
};

export const onboarding = {
  eyebrow: "So startest du",
  title: "In vier Schritten zu Finly",
  steps: [
    { title: "Kennenlernen", text: "Du erzählst uns, wie du heute arbeitest und was dich bremst." },
    { title: "Demo", text: "Wir zeigen dir Finly an deinen eigenen Abläufen." },
    { title: "Testzugang", text: "Du testest Finly in Ruhe mit deinem Team." },
    { title: "Einrichtung", text: "Wir richten deinen Arbeitsbereich ein und übernehmen deine Daten aus Standard-Exporten. Manueller Umzug nach Offerte." },
  ],
};

export const faq = {
  eyebrow: "Häufige Fragen",
  title: "Kurz und klar beantwortet",
  items: [
    {
      q: "Für wen ist Finly gedacht?",
      a: "Für unabhängige Finanz- und Versicherungsberater in der Schweiz, vom Einzelunternehmer bis zum Büro mit Innendienst und mehreren Teams.",
    },
    {
      q: "Brauche ich eine Installation?",
      a: "Nein. Finly läuft im Browser auf Computer, Tablet und Handy. Du meldest dich unter app.finpath.ch an.",
    },
    {
      q: "Kann ich die Bedarfsanalyse an meinen Beratungsstil anpassen?",
      a: "Ja. Analyse-Vorlagen, Präsentationen und Notizvorlagen passt du selbst an. Was du erfasst, landet automatisch im Kundendossier.",
    },
    {
      q: "Kann mein Innendienst mitarbeiten?",
      a: "Ja. Mit der Innendienst-Lizenz sieht der Innendienst Leads und Kunden und erledigt Aufgaben, ohne selbst neue Leads oder Kunden anzulegen.",
    },
    {
      q: "Übernehmt ihr meine bestehenden Daten?",
      a: "Ja. Exporte aus gängigen Systemen (z. B. Excel- oder CSV-Listen) übernehmen wir im Rahmen der Einrichtung. Ist ein Umzug mit viel Handarbeit verbunden, erhältst du vorher eine Offerte nach Aufwand.",
    },
    {
      q: "Setzt Finly künstliche Intelligenz ein?",
      a: "Ja, dort wo sie Arbeit abnimmt, zum Beispiel im Antragsmanagement. Auf Wunsch richten wir dir zusätzlich den KI-Assistenten Claude mit Datenschutz-Weisung ein, so wie wir ihn bei Finpath im Alltag nutzen. Entschieden und gesendet wird immer von einem Menschen.",
    },
    {
      q: "Wer steht hinter Finly?",
      a: "Finly ist eine Lösung der Finpath GmbH, eines unabhängigen Finanz- und Versicherungsbrokers aus Glattbrugg. Finpath entwickelt Finly weiter und berät seine eigenen Kunden jeden Tag damit.",
    },
    {
      q: "Wie starte ich?",
      a: "Frag eine Demo an. Wir zeigen dir Finly an deinen Abläufen und richten danach einen Testzugang für dich ein.",
    },
  ],
};

export const cta = {
  title: "Mehr Zeit für deine Kunden?",
  text: "Lass dir Finly in einem kurzen Gespräch zeigen. Unverbindlich und an deinen eigenen Abläufen.",
  primary: "Demo anfragen",
  secondary: "Zur App",
};
