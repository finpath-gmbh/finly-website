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
  badges: ["Eine Schweizer Lösung", "Täglich im Einsatz bei Brokern und Beratern", "Persönlicher Support"],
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
      title: "Über 400 Datenpunkte, ein Gespräch",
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
    { icon: "FileSignature", title: "Antrag", text: "Offerten, Anträge und Policen verknüpft. KI-Unterstützung im Antragsmanagement in Beta." },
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
    {
      icon: "Presentation",
      title: "Advisely (Beta)",
      text: "Interaktive Beratung statt PDF-Bericht: Vorsorge, Steuern und Vergleiche live im Gespräch. In jeder Lizenz enthalten.",
    },
    {
      icon: "Share2",
      title: "Peerly",
      text: "Deine Kunden empfehlen dich direkt aus dem Beratungsbericht weiter, mit persönlichem Link per WhatsApp oder Mail.",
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
      // Fynn 19.12.2026: Server nur in der Schweiz und der EU. Keine weiteren Aussagen ohne Beleg.
      text: "Die Server von Finly stehen in der Schweiz und in der EU. Details zu den Bearbeitungsorten findest du in der Datenschutzerklärung der Finpath GmbH.",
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
  text: "Starte gratis und für immer. Wenn dein Büro wächst, wählst du die Lizenz mit der Unterstützung, die du brauchst. Advisely ist immer dabei.",
  // Lizenzmodell Fynn 19.12.2026: pro Berater, 10 % Rabatt bei jährlicher Zahlung, Mengenrabatt für mehrere Lizenzen.
  note: "Alle Preise in CHF pro Berater und Monat, exkl. MWST. Gratis-Lizenz ohne Kosten und ohne Ablaufdatum. Monatlich kündbar. Bei jährlicher Zahlung 10 % Rabatt. Mengenrabatt für Büros mit mehreren Beratern auf Anfrage.",
  short: "Pro Berater und Monat, exkl. MWST. Für Support und Support Plus startest du mit einer Einrichtung (Setup-Fee).",
  plans: [
    // Gratis-Lizenz Fynn 19.12.2026: für immer gratis wie bei Asana/Anthropic, Limiten pro Monat.
    {
      name: "Gratis",
      for: "Für Einzelunternehmer",
      price: "0",
      unit: "für immer",
      features: ["1 Berater", "Bis 5 neue Kunden pro Monat", "Bis 10 digitale Signaturen pro Monat", "Bedarfsanalyse, CRM, Mandate und Policen", "Advisely (Beta) inklusive", "Ohne Support und ohne Claude-Anbindung"],
      highlight: false,
    },
    {
      name: "Self-Service",
      for: "Für alle, die selbst starten",
      price: "39",
      unit: "/ Berater / Monat",
      features: ["Alle Funktionen von Finly", "Ohne Monatslimit für Kunden und Signaturen", "Mehrere Berater und Teams", "Anleitungen und Vorlagen", "Ohne persönlichen Support"],
      highlight: false,
    },
    {
      name: "Support",
      for: "Mit persönlicher Hilfe",
      price: "79",
      unit: "/ Berater / Monat",
      features: ["Alles aus Self-Service", "Erste Hilfe per Mail und WhatsApp", "Einrichtung zum Start (Setup-Fee)"],
      highlight: true,
    },
    {
      name: "Support Plus",
      for: "Mit First-Level-Support und KI",
      price: "129",
      unit: "/ Berater / Monat",
      features: [
        "Alles aus Support",
        "First-Level-Support für dein ganzes Team",
        "30 Minuten 1:1 pro Monat",
        "Finly Live, sobald 3 Büros mit Support Plus dabei sind",
        "Alle Claude-Lernpakete, z. B. Beratungsbericht, Vergleiche und Advisely befüllen",
      ],
      highlight: false,
    },
  ],
  // Fynn 19.12.2026: Beratersatz CHF 230/h. Einrichtung mit Setup-Fee, später Gruppen-Bootcamp und monatlich 2 h für alle Plus-Kunden.
  setup: {
    eyebrow: "Einstieg und Weiterbildung",
    title: "Gut gestartet, laufend dazugelernt",
    text: "Damit du Finly schnell im Griff hast, richten wir es mit dir ein. Sobald mehr Büros dabei sind, lernst du zusammen mit ihnen dazu.",
    // Anfangsphase (Fynn 19.12.2026): Standard 1:1, Gruppe erst ab 3 wartenden Büros, Finly Live ab 3 Plus-Kunden.
    items: [
      { icon: "Headset", title: "Einrichtung für dein Büro", price: "CHF 690 einmalig", text: "Drei Stunden 1:1, auf deine Abläufe zugeschnitten. Für Support und Support Plus vorausgesetzt." },
      { icon: "Users", title: "Bootcamp in der Gruppe", price: "CHF 490 pro Büro, Termine auf Anfrage", text: "Ein halber Tag online mit bis zu 8 Büros. Findet statt, sobald mindestens 3 Büros warten, etwa einmal pro Quartal." },
      { icon: "Presentation", title: "Finly Live", price: "In Support Plus inklusive", text: "Zwei Stunden pro Monat: neue Funktionen, Learnings aus dem Alltag bei Finpath und Fragen aus der Runde. Startet, sobald 3 Büros mit Support Plus dabei sind. Bis dahin hast du 30 Minuten 1:1 pro Monat." },
      { icon: "CalendarCheck", title: "Persönliche Unterstützung", price: "CHF 230 pro Stunde", text: "Was über die inklusive Zeit hinausgeht, verrechnen wir in 15-Minuten-Schritten." },
      { icon: "FileText", title: "Video-Bootcamp", price: "Geplant", text: "Die Einrichtung als Videokurs in Pages, zum Nachschauen in deinem Tempo." },
    ],
  },
  included: {
    title: "In jeder Lizenz enthalten",
    name: "Advisely",
    badge: "Beta",
    text: "Interaktive Beratung statt PDF: Vorsorge, Steuern und Vergleiche live im Gespräch. Am meisten bringt Advisely mit den Claude-Lernpaketen aus Support Plus: Dann befüllt Claude Advisely aus den Daten in Finly. Ohne Lernpakete füllst du Advisely selbst aus.",
  },
  services: {
    title: "Zusatzdienste",
    text: "Hier unterstützen wir dich mit dem, was bei Finpath selbst täglich läuft. Preis auf Anfrage.",
    items: [
      { icon: "Send", title: "Datenübernahme", text: "Über Standard-Exporte inklusive. Manueller Umzug nach Aufwand." },
      { icon: "Sparkles", title: "KI-Einrichtung", text: "Claude für dein Büro eingerichtet, mit Datenschutz-Weisung und allen Anweisungen als Lernpaket." },
      { icon: "Megaphone", title: "Marketing as a Service", text: "Website, Inhalte und Kampagnen für dein Büro." },
      { icon: "Headset", title: "Innendienst auf Abruf", text: "Unterstützung bei Anträgen und Administration." },
      {
        icon: "FileText",
        title: "KI-Berichtspaket (Beta)",
        // Fynn 19.12.2026: gelernt aus über 250 Kundenberichten von dipl. Finanzberatern IAF, alle Kundendaten entfernt.
        text: "Deine KI lernt aus über 250 Beratungsberichten von dipl. Finanzberatern IAF, wie ein guter Bericht aufgebaut ist. Alle Kundendaten sind vorher entfernt. Danach erstellt sie Vergleiche und Berichtsentwürfe aus den Daten in Finly. Du prüfst und gibst frei.",
      },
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
      a: "Ja. Über Rollen sieht der Innendienst Leads und Kunden und erledigt Aufgaben, ohne alles ändern zu können.",
    },
    {
      q: "Übernehmt ihr meine bestehenden Daten?",
      a: "Ja. Exporte aus gängigen Systemen (z. B. Excel- oder CSV-Listen) übernehmen wir im Rahmen der Einrichtung. Ist ein Umzug mit viel Handarbeit verbunden, erhältst du vorher eine Offerte nach Aufwand.",
    },
    {
      q: "Setzt Finly künstliche Intelligenz ein?",
      a: "Ja, dort wo sie Arbeit abnimmt, zum Beispiel im Antragsmanagement (in Beta). Auf Wunsch richten wir dir zusätzlich den KI-Assistenten Claude mit Datenschutz-Weisung ein, so wie wir ihn bei Finpath im Alltag nutzen. Entschieden und gesendet wird immer von einem Menschen.",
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

// Fynn 19.12.2026: mit Finly + KI entsteht der ganze Bericht inkl. Vergleichen und Empfehlungen,
// der Berater prüft, gibt frei und erklärt. Keine absoluten Aussagen: Beta, Berater prüft immer.
export const adviceFlow = {
  eyebrow: "Beratung mit Finly und KI",
  title: "Der ganze Bericht entsteht aus der Analyse",
  text: "Mit Finly und KI entsteht der komplette Beratungsbericht von A bis Z: Finanzplan, Vergleiche und Empfehlungen zu jedem Ziel, fachlich fundiert aus den Daten der Analyse.",
  steps: [
    { icon: "ClipboardList", who: "Du", title: "Analyse", text: "Du erfasst im Gespräch Ziele, Situation und bestehende Policen in Finly." },
    { icon: "Sparkles", who: "Finly + KI", title: "Bericht von A bis Z", text: "Finly und KI erstellen den ganzen Bericht in Advisely: Finanzplan, Vergleiche und Empfehlungen." },
    { icon: "BadgeCheck", who: "Du", title: "Prüfen und freigeben", text: "Du prüfst Zahlen und Empfehlungen, passt an, wo nötig, und gibst frei." },
    { icon: "Presentation", who: "Du", title: "Beratung", text: "Du erklärst den Bericht persönlich. Dein Kunde entscheidet." },
    { icon: "FileSignature", who: "Finly + KI", title: "Nach dem Abschluss", text: "Anträge digital unterschreiben, Policen in Finly, Rapport zur Beratung und Weiterempfehlung mit Peerly." },
  ],
  role: {
    title: "Deine Rolle neu",
    points: [
      { title: "Prüfen", text: "Du kontrollierst jede Zahl und jede Empfehlung." },
      { title: "Freigeben", text: "Erst mit deiner Freigabe geht der Bericht an den Kunden." },
      { title: "Menschlich erklären", text: "Du nimmst dir Zeit für Fragen, Sorgen und Entscheide." },
    ],
  },
  note: "Beta. Die KI lernt aus über 250 anonymisierten Beratungsberichten von dipl. Finanzberatern IAF. Voll nutzbar mit den Claude-Lernpaketen aus Support Plus. Die Verantwortung für die Beratung bleibt bei dir.",
};
