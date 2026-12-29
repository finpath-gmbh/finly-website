import type { FlowKey } from "@/components/mockups/FeatureFlow";
import type { ViewName } from "@/components/mockups/FinlyUI";

/**
 * Every Finly feature with its own page under /funktionen/<slug>.
 * Sources: the live Finly app (modules, analysis steps, customer file). No texts from the old website.
 * Only features that exist today. Anything in development carries a `status` and is on the roadmap (src/content/pages.ts).
 */
export interface Feature {
  slug: string;
  icon: string;
  group: "Beraten" | "Verwalten" | "Organisieren";
  title: string;
  /** Page title for search engines: says what it is and for whom, also without the context of the site. */
  metaTitle: string;
  short: string;
  intro: string;
  view: ViewName;
  /** Show the clickable analysis preview instead of a single view. */
  explorer?: boolean;
  /** Show a looping walkthrough (FeatureFlow) in the hero instead of the still view. */
  flow?: FlowKey;
  /** Show the animated AI demo (Claude records an application). */
  demo?: boolean;
  /** Visible label for parts that are not available yet, e.g. "In Entwicklung". */
  status?: string;
  points: { title: string; text: string }[];
  example: { title: string; steps: string[] };
}

export const features: Feature[] = [
  {
    slug: "bedarfsanalyse",
    icon: "ClipboardList",
    group: "Beraten",
    title: "Bedarfsanalyse",
    metaTitle: "Digitale Bedarfsanalyse für Finanzberater",
    short: "Ein geführtes Gespräch in 10 Schritten. Was ihr erfasst, landet direkt im Kundendossier.",
    intro:
      "Die Bedarfsanalyse führt dich Schritt für Schritt durch das Kundengespräch, ohne Papier und ohne doppelte Eingabe.",
    view: "expectations",
    explorer: true,
    points: [
      { title: "10 klare Schritte", text: "Von den Erwartungen bis zur Checkliste." },
      { title: "Verständlich für Kunden", text: "Bilder statt Fachsprache." },
      { title: "Lücken sichtbar", text: "Wo Vorsorge oder Absicherung fehlt." },
    ],
    example: {
      title: "Beispiel: Erstberatung Familie Steiner",
      steps: [
        "Ihr geht die Analyse gemeinsam durch.",
        "Finly zeigt die Lücken.",
        "Die Checkliste hält die nächsten Schritte fest.",
      ],
    },
  },
  {
    slug: "kundendossier",
    icon: "Users",
    group: "Beraten",
    title: "Kundendossier",
    metaTitle: "Digitales Kundendossier für Versicherungsbroker",
    short: "Alles über eine Kundin an einem Ort: Profil, Produkte, Zahlen, Ziele, Dokumente und Analysen.",
    intro:
      "Alles zu einer Kundin oder einem Haushalt an einem Ort, von der Krankenkasse bis zum Mandat.",
    view: "dossier",
    flow: "dossier",
    points: [
      { title: "Übersicht auf einen Blick", text: "Das Wichtigste zuoberst." },
      { title: "Alle Lebensbereiche", text: "KVG, VVG, Wohnen, Fahrzeuge, Vorsorge." },
      { title: "Privat- und Firmenkunden", text: "Beides im gleichen System." },
    ],
    example: {
      title: "Beispiel: Vor dem Jahresgespräch",
      steps: [
        "Du öffnest das Dossier.",
        "Du siehst Policen, Aufgaben und Dokumente.",
        "Du planst das nächste Gespräch.",
      ],
    },
  },
  {
    slug: "leads",
    icon: "UserPlus",
    group: "Beraten",
    title: "Leads",
    metaTitle: "Leads verwalten für Finanz- und Versicherungsberater",
    short: "Interessenten mit Quelle erfassen, zuweisen und nachfassen, auch unterwegs auf dem Handy.",
    intro:
      "Jeder Kontakt wird zum Lead mit Status und zuständigem Berater. Wird er Kunde, wandern alle Angaben mit.",
    view: "leads",
    flow: "leads",
    points: [
      { title: "Quelle und Status", text: "Woher der Lead kommt und wo er steht." },
      { title: "Anruf per Klick", text: "Auf dem Handy direkt aus Finly." },
      { title: "Lead wird Kunde", text: "Ohne neue Eingabe." },
    ],
    example: {
      title: "Beispiel: Empfehlung nach einer Beratung",
      steps: [
        "Ein neuer Kontakt kommt rein.",
        "Du rufst an und setzt den Status.",
        "Nach dem Abschluss ist er Kunde.",
      ],
    },
  },
  {
    slug: "advisely",
    icon: "Presentation",
    group: "Beraten",
    title: "Advisely",
    metaTitle: "Advisely: VVG- und Vorsorgevergleiche für Berater",
    status: "Beta · in jeder Lizenz",
    short: "Interaktive Beratung mit automatischen Vergleichen für Krankenzusatz (VVG) und Vorsorgepolicen (3a/3b).",
    intro:
      "Das Beratungstool mit automatischen Vergleichen für Krankenzusatz (VVG) und Vorsorgepolicen (3a/3b), bis in den Bericht. In der Beta und in jeder Lizenz enthalten.",
    view: "advisely",
    flow: "advisely",
    points: [
      { title: "Vergleiche automatisch", text: "Offerten einlesen, Advisely vergleicht." },
      { title: "Präsentation im Gespräch", text: "Die Kundenansicht zeigt alles verständlich." },
      { title: "Bericht als PDF", text: "Vergleiche und Massnahmen inklusive." },
    ],
    example: {
      title: "Beispiel: Vorsorgeberatung",
      steps: [
        "Du liest die Offerten ein.",
        "Du präsentierst die Ergebnisse.",
        "Du gibst den Bericht ab.",
      ],
    },
  },
  {
    slug: "peerly",
    icon: "Share2",
    group: "Beraten",
    title: "Peerly: Empfehlungen",
    metaTitle: "Peerly: Kundenempfehlungen für Finanzberater",
    // Fynn 19.12.2026: Peerly ist für Lizenznehmer verfügbar.
    short: "Deine Kunden empfehlen dich direkt aus dem Beratungsbericht weiter, per WhatsApp oder Mail.",
    intro:
      "Zufriedene Kunden empfehlen dich direkt aus dem Beratungsbericht weiter, mit einem persönlichen Link.",
    view: "peerly",
    flow: "peerly",
    points: [
      { title: "Direkt aus dem Bericht", text: "Ein Klick auf «Empfehlen»." },
      { title: "Per WhatsApp oder Mail", text: "Der Link ist in Sekunden geteilt." },
      { title: "Persönliche Seite", text: "Die empfohlene Person fragt ein Gespräch an." },
    ],
    example: {
      title: "Beispiel: Empfehlung nach der Beratung",
      steps: [
        "Die Kundin klickt auf «Empfehlen».",
        "Sie teilt den Link.",
        "Die neue Person meldet sich bei dir.",
      ],
    },
  },
  {
    slug: "mandate",
    icon: "FileSignature",
    group: "Verwalten",
    title: "Mandate und digitale Unterschrift",
    metaTitle: "Maklermandat digital unterschreiben",
    short: "Maklermandat digital unterschreiben und Mandatsprivilegien pro Versicherer festhalten.",
    intro:
      "Das Maklermandat ist Teil der Analyse. Die Kundin unterschreibt auf dem Handy, die Dokumente liegen danach im Dossier.",
    view: "mandate",
    flow: "mandate",
    points: [
      { title: "Digital unterschreiben", text: "Mit Code und Unterschrift auf dem Handy." },
      { title: "Mandatsprivilegien", text: "Pro Versicherer festgelegt." },
      { title: "Sofort im Dossier", text: "Mit Vorschau direkt im Tool." },
    ],
    example: {
      title: "Beispiel: Abschluss der Erstberatung",
      steps: [
        "Du beendest die Analyse.",
        "Die Kundin unterschreibt auf dem Handy.",
        "Das Mandat liegt im Dossier.",
      ],
    },
  },
  {
    slug: "ausschreibungen",
    icon: "Send",
    group: "Verwalten",
    title: "Ausschreibungen und Offerten",
    metaTitle: "Ausschreibungen und Offerten für Versicherungsbroker",
    short: "Ausschreibung aus dem Dossier, Offerten direkt von den Versicherern, dann der Antrag.",
    intro:
      "Finly füllt die Ausschreibung aus dem Dossier aus. Die Versicherer erhalten einen Link und laden ihre Offerte direkt hoch.",
    view: "tender",
    flow: "ausschreibung",
    points: [
      { title: "Daten aus dem Dossier", text: "Kein erneutes Abtippen." },
      { title: "Versicherer laden direkt hoch", text: "Offerten landen im Dossier, nicht im Postfach." },
      { title: "Weiter zum Antrag", text: "Mit der gewählten Offerte." },
    ],
    example: {
      title: "Beispiel: Autoversicherung wechseln",
      steps: [
        "Du wählst Auto, Deckung und Versicherer.",
        "Die Versicherer laden ihre Offerte hoch.",
        "Du gehst mit der besten weiter.",
      ],
    },
  },
  {
    slug: "antraege-policen",
    icon: "ShieldCheck",
    group: "Verwalten",
    title: "Anträge und Policen",
    metaTitle: "Anträge und Policen verwalten für Versicherungsbroker",
    status: "KI-Unterstützung in Beta",
    short: "Anträge und Policen mit Ablauf, Kündigungsrecht und Prämie, mit automatischen Aufgaben. KI-Unterstützung in Beta.",
    intro:
      "Alle Anträge und Policen deines Büros an einem Ort. Fristen werden zu Aufgaben, bevor sie ablaufen.",
    view: "policies",
    flow: "policen",
    demo: true,
    points: [
      { title: "Antragsmanagement mit KI (Beta)", text: "Die KI liest Anträge und Policen aus dem PDF." },
      { title: "Fristen im Griff", text: "Ablauf und Kündigung rechtzeitig sehen." },
      { title: "Offerte, Antrag, Police", text: "Ein durchgehender Ablauf." },
    ],
    example: {
      title: "Beispiel: Kündigungsfrist Rechtsschutz",
      steps: [
        "Du lädst den Antrag hoch.",
        "Die KI füllt die Daten aus.",
        "Fristen erscheinen rechtzeitig als Aufgabe.",
      ],
    },
  },
  {
    slug: "aufgaben",
    icon: "SquareKanban",
    group: "Organisieren",
    title: "Aufgaben",
    metaTitle: "Aufgaben und Kanban-Board für Beratungsbüros",
    short: "Persönliche und Team-Aufgaben als Tabelle oder Kanban-Board, mit gespeicherten Ansichten.",
    intro:
      "Alles wird zur Aufgabe, verknüpft mit Kunde und Berater, als Tabelle oder Kanban.",
    view: "kanban",
    flow: "aufgaben",
    points: [
      { title: "Tabelle oder Kanban", text: "Wie du lieber arbeitest." },
      { title: "Zusammenarbeit", text: "Erwähnen, antworten, weitergeben." },
      { title: "Gespeicherte Ansichten", text: "Deine Filter bleiben." },
    ],
    example: {
      title: "Beispiel: Montagmorgen",
      steps: [
        "Sara erstellt eine Aufgabe für Marco.",
        "Marco antwortet und gibt sie zurück.",
        "Sara prüft und schliesst ab.",
      ],
    },
  },
  {
    slug: "dokumente-vorlagen",
    icon: "FolderOpen",
    group: "Organisieren",
    title: "Dokumente und Vorlagen",
    metaTitle: "Kundendokumente und PDF-Vorlagen für Broker",
    short: "Dateien pro Kunde in Ordnern, dazu eigene PDF-Vorlagen, vorausgefüllt mit Kundendaten.",
    intro:
      "Jeder Kunde hat seine Ablage direkt im CRM. Die Suche findet jedes Dokument, die Vorschau öffnet es sofort.",
    view: "documents",
    flow: "dokumente",
    points: [
      { title: "Ordner pro Kunde", text: "Sauber abgelegt." },
      { title: "Suche und Vorschau", text: "Finden und öffnen ohne Download." },
      { title: "Eigene PDF-Vorlagen", text: "Mit Kundendaten ausgefüllt." },
    ],
    example: {
      title: "Beispiel: Kündigungsschreiben",
      steps: [
        "Du suchst ein Stichwort.",
        "Du öffnest das Dokument in der Vorschau.",
        "Du teilst oder lädst es herunter.",
      ],
    },
  },
  {
    slug: "provisionen-courtagen",
    icon: "Coins",
    group: "Verwalten",
    title: "Provisionen und Courtagen",
    metaTitle: "Courtagen und Provisionen pro Berater abrechnen",
    short: "Courtagen pro Police erwartet und erhalten, sauber aufgeteilt auf jeden Berater und jede Rolle.",
    intro:
      "Pro Police siehst du, welche Vergütung erwartet wird und wer beteiligt ist. Das Reporting zeigt das ganze Unternehmen.",
    view: "commission",
    flow: "courtagen",
    points: [
      { title: "Beteiligte pro Police", text: "Jede Rolle mit ihrem Anteil." },
      { title: "Erwartet und erhalten", text: "Was offen ist, siehst du sofort." },
      { title: "Reporting", text: "Einnahmen, Zahlungseingang und Potenzial." },
    ],
    example: {
      title: "Beispiel: Neuer Hausratvertrag",
      steps: [
        "Beim Antrag erfasst du die Beteiligten.",
        "Die Courtage trifft ein.",
        "Jeder sieht seinen Anteil.",
      ],
    },
  },
  {
    slug: "reporting-finma",
    icon: "BarChart3",
    group: "Verwalten",
    title: "Reporting und FINMA",
    metaTitle: "Reporting und FINMA-Bericht für Broker",
    short: "FINMA-Bericht als Entwurf, dazu Auswertungen zu Kunden, Policen und Einnahmen.",
    intro:
      "Auswertungen aus deinen Daten in Finly, dazu der FINMA-Bericht als Entwurf. Du prüfst die Zahlen vor der Meldung.",
    view: "reporting",
    flow: "reporting",
    points: [
      { title: "FINMA-Bericht (Entwurf)", text: "Meldepflichtige Verträge und Provisionen." },
      { title: "Privat und Unternehmen", text: "Getrennt ausgewertet." },
      { title: "Pro Berater und Team", text: "Wie sich das Geschäft entwickelt." },
    ],
    example: {
      title: "Beispiel: Jahresabschluss",
      steps: [
        "Du wählst den Zeitraum.",
        "Finly fasst die Zahlen zusammen.",
        "Du prüfst den Entwurf.",
      ],
    },
  },
  {
    slug: "einnahmen-abrechnung",
    icon: "Receipt",
    group: "Organisieren",
    title: "Einnahmen und Abrechnung",
    metaTitle: "Honorare und QR-Rechnungen für Finanzberater",
    short: "Honorare per QR-Rechnung, Einnahmen im Blick und erwartete Abrechnungen pro Police.",
    intro:
      "Einnahmen, Rechnungen und erwartete Abrechnungen im Blick. Die KI erstellt Rechnungen und gleicht monatlich mit dem E-Banking ab.",
    view: "revenue",
    flow: "einnahmen",
    points: [
      { title: "QR-Rechnungen", text: "Honorare direkt aus Finly." },
      { title: "KI und E-Banking", text: "Rechnungen erstellen, Zahlungen abgleichen." },
      { title: "Zahlungsreporting", text: "Bezahlt, offen und überfällig." },
    ],
    example: {
      title: "Beispiel: Honorarberatung",
      steps: [
        "Die KI erstellt die Rechnung.",
        "Die Kundin zahlt per QR-Code.",
        "Der Abgleich markiert sie als bezahlt.",
      ],
    },
  },
  {
    slug: "teams-rollen",
    icon: "Lock",
    group: "Organisieren",
    title: "Teams und Rollen",
    metaTitle: "Teams, Rollen und Rechte im Beratungsbüro",
    short: "Ein Arbeitsbereich pro Büro, Teams und Unterteams, Rollen für Berater und Innendienst.",
    intro:
      "Bilde dein Büro mit Teams und Rollen ab. Jede Person sieht, was sie für ihre Arbeit braucht.",
    view: "teams",
    flow: "teams",
    points: [
      { title: "Teams und Unterteams", text: "So, wie dein Büro arbeitet." },
      { title: "Rollen", text: "Inhaber, Berater, Backoffice." },
      { title: "Wer was sieht", text: "Berater sehen ihre Kunden, du siehst alle." },
    ],
    example: {
      title: "Beispiel: Neuer Berater startet",
      steps: [
        "Du lädst den Berater ein.",
        "Er sieht seine eigenen Kunden.",
        "Du siehst alles.",
      ],
    },
  },
  {
    slug: "pages",
    icon: "SquarePen",
    group: "Organisieren",
    title: "Pages: euer Büro-Wiki",
    metaTitle: "Pages: das Wiki für dein Beratungsbüro",
    short: "Abläufe, Checklisten und Vorlagen für das Team direkt in Finly festhalten.",
    intro:
      "Abläufe und Regeln dort aufschreiben, wo ihr arbeitet.",
    view: "pages",
    flow: "pages",
    points: [
      { title: "Schnell geschrieben", text: "Wie ein Dokument." },
      { title: "Geordnet", text: "Alles an einem Ort." },
      { title: "Entwurf oder veröffentlicht", text: "Du entscheidest." },
    ],
    example: {
      title: "Beispiel: Einarbeitung",
      steps: [
        "Du schreibst einen Ablauf.",
        "Du veröffentlichst ihn.",
        "Das Team findet ihn sofort.",
      ],
    },
  },
];

export const featureGroups: Feature["group"][] = ["Beraten", "Verwalten", "Organisieren"];

export const groupTexts: Record<Feature["group"], string> = {
  Beraten: "Vom ersten Kontakt bis zum unterschriebenen Mandat: alles, was du im Gespräch mit deinen Kunden brauchst.",
  Verwalten: "Policen, Anträge, Dokumente und Honorare sauber an einem Ort, mit Fristen, die du nicht mehr verpasst.",
  Organisieren: "Aufgaben, Teams und euer Wissen: damit das ganze Büro gleich arbeitet.",
};

export function getFeature(slug: string) {
  return features.find((f) => f.slug === slug);
}

/** Three other features, preferring the same group. */
export function relatedFeatures(feature: Feature) {
  const same = features.filter((f) => f.group === feature.group && f.slug !== feature.slug);
  const other = features.filter((f) => f.group !== feature.group);
  return [...same, ...other].slice(0, 3);
}

export const featuresMeta = {
  title: "Funktionen: CRM für Finanz- und Versicherungsberater",
  description:
    "Alle Funktionen von Finly im Überblick: Bedarfsanalyse, Advisely, Peerly, Kundendossier, Leads, Mandate, Ausschreibungen, Policen, Courtagen, Reporting, Aufgaben, Dokumente und Teams.",
};

export const featuresHero = {
  eyebrow: "Funktionen",
  title: "Alles, was dein Beratungsbüro braucht",
  text: "Finly deckt den ganzen Beratungsalltag ab. Hier findest du jede Funktion einzeln erklärt, mit Beispielen aus der Praxis. Alle Bilder zeigen Beispieldaten.",
};
