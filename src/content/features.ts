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
    short: "Ein geführtes Gespräch in 10 Schritten. Was ihr erfasst, landet direkt im Kundendossier.",
    intro:
      "Die Bedarfsanalyse führt dich und deine Kundin durch das ganze Gespräch: von den Erwartungen über Budget, Vorsorge und Versicherungen bis zur Checkliste mit den nächsten Schritten. Über 400 Datenpunkte pro Kunde, ohne Papier und ohne doppelte Eingabe.",
    view: "expectations",
    explorer: true,
    points: [
      { title: "10 klare Schritte", text: "Erwartungen, Personalien, Ziele und Wünsche, Budget, Vermögen und Schulden, Versicherungen, Gesundheitsvorsorge, Erwerbsausfall, Kindervorsorge und Checkliste." },
      { title: "Bilder statt Fachsprache", text: "Die Kundin wählt ihre Erwartungen auf Karten aus. Das öffnet das Gespräch und zeigt sofort, worum es ihr geht." },
      { title: "Anlegerprofil inklusive", text: "Risikobereitschaft, Kenntnisse und Präferenzen wie Schweiz, global oder nachhaltig werden im gleichen Ablauf erfasst." },
      { title: "Lücken sichtbar machen", text: "Budget und Erwerbsausfall erscheinen als Grafik. So versteht die Kundin, wo Handlungsbedarf besteht." },
    ],
    example: {
      title: "Beispiel: Erstberatung Familie Steiner",
      steps: [
        "Die Familie wählt «Ruhestand vorsorgen» und «Einkommen absichern».",
        "Budget und Vermögen werden im Gespräch erfasst, die Grafik zeigt eine Lücke bei Erwerbsunfähigkeit.",
        "Das Mandat wird am Ende digital unterschrieben.",
        "Die Checkliste erzeugt die Aufgaben für die nächsten Schritte.",
      ],
    },
  },
  {
    slug: "kundendossier",
    icon: "Users",
    group: "Beraten",
    title: "Kundendossier",
    short: "Alles über eine Kundin an einem Ort: Profil, Produkte, Zahlen, Ziele, Dokumente und Analysen.",
    intro:
      "Das Kundendossier bündelt, was du über eine Kundin oder einen Haushalt weisst. Von KVG und VVG über Wohnsitz und Fahrzeuge bis zur Kindervorsorge und zu den Mandaten.",
    view: "dossier",
    flow: "dossier",
    points: [
      { title: "Übersicht auf einen Blick", text: "Profil, geplante Interaktionen, Potenzial und Notizen auf der ersten Seite." },
      { title: "Alle Lebensbereiche", text: "KVG & VVG, Wohnsitz, Fahrzeuge, Investieren, Kindervorsorge, Ausbildung & Arbeit und Mandatsprivilegien." },
      { title: "Privat- und Firmenkunden", text: "Haushalte und Firmen mit ihren Beziehungen verwalten." },
      { title: "Interaktionen planen", text: "Anruf, Termin oder Nachricht direkt im Dossier einplanen und protokollieren." },
    ],
    example: {
      title: "Beispiel: Vor dem Jahresgespräch",
      steps: [
        "Du öffnest das Dossier und siehst offene Aufgaben und das Potenzial.",
        "Unter «Produkte» sind alle Policen mit Ablaufdatum sichtbar.",
        "Die letzte Analyse ist mit einem Klick offen.",
      ],
    },
  },
  {
    slug: "leads",
    icon: "UserPlus",
    group: "Beraten",
    title: "Leads",
    short: "Interessenten mit Quelle erfassen, zuweisen und nachfassen, auch unterwegs auf dem Handy.",
    intro:
      "Jeder Kontakt wird zum Lead mit Quelle, Status und zuständigem Berater. Auf dem Handy rufst du direkt aus Finly an. Wird ein Lead zum Kunden, wandern alle Angaben mit.",
    view: "leads",
    flow: "leads",
    points: [
      { title: "Quelle und Status", text: "Empfehlung, Website, Event: du siehst, woher deine Kunden kommen." },
      { title: "Absagegründe festhalten", text: "Wer nicht will, bekommt einen Grund. So lernst du aus jedem Gespräch." },
      { title: "Anruf per Klick", text: "Auf dem Handy direkt anrufen und das Gespräch erfassen." },
      { title: "Lead wird Kunde", text: "Mit einem Klick zum Kunden machen, ohne neu zu erfassen." },
    ],
    example: {
      title: "Beispiel: Empfehlung nach einer Beratung",
      steps: [
        "Im Schritt «Empfehlungen» nennt die Kundin zwei Bekannte.",
        "Beide erscheinen als Lead mit Quelle «Empfehlung».",
        "Am nächsten Morgen rufst du sie aus der Lead-Liste an.",
      ],
    },
  },
  {
    slug: "advisely",
    icon: "Presentation",
    group: "Beraten",
    title: "Advisely",
    status: "Beta · in jeder Lizenz",
    short: "Interaktive Beratung mit automatischen Vergleichen für Krankenzusatz (VVG) und Vorsorgepolicen (3a/3b).",
    intro:
      "Advisely ist das Beratungstool, mit dem Finpath selbst berät. Im Kunden-Dossier erfasst du Person, Vermögen und Ziele und siehst sofort, wie realistisch sie sind. Herzstück sind die Vergleiche: Für die Krankenzusatzversicherung wählst du Versicherer und Bausteine oder liest die Offerte als PDF ein, Advisely stellt die Leistungen nebeneinander, markiert die Bestwerte und rechnet aus, was nach den Rückerstattungen netto bleibt. Für Vorsorgepolicen (Säule 3a/3b) liest Advisely die Offerten ein und vergleicht Fondsperformance, Kosten, Risikoschutz und Szenarien. Die Vergleiche fliessen automatisch in den Bericht. Rechner für Säule 3a, Hypothek und Invalidität zeigst du live im Gespräch, danach präsentierst du die Kundenansicht und erstellst den Bericht als PDF. Advisely ist in der Beta-Phase und in jeder Finly-Lizenz enthalten. Am meisten bringt es mit den Claude-Lernpaketen aus Support Plus, weil Claude Advisely dann aus den Daten in Finly befüllt.",
    view: "advisely",
    flow: "advisely",
    points: [
      { title: "Krankenkassen-Vergleich (VVG)", text: "Versicherer und Bausteine wählen oder Offerte als PDF einlesen. Leistungen nebeneinander, Bestwerte in Gold, genutzte Leistungen mit ★ und Netto-Kosten nach Rückerstattung." },
      { title: "Vorsorge-Vergleich (3a/3b)", text: "Offerten einlesen und Fondsperformance, Kosten, Prämienbefreiung, Erwerbsunfähigkeit und Szenarien vergleichen." },
      { title: "Automatisch im Bericht", text: "Die gespeicherten Vergleiche erscheinen im Bericht bei Krankheit und Krankenkasse sowie bei den Vorsorge-Vergleichen." },
      { title: "Kunden-Dossier mit Zielen", text: "Eigenheim, Wunschpension oder Notreserve: Du siehst sofort, welche Ziele realistisch sind und wo eine Lücke bleibt." },
      { title: "Rechner im Gespräch", text: "Säule 3a, Hypothek, Invalidität und mehr, verständlich als Grafik statt als Tabelle." },
      { title: "Präsentation und Bericht", text: "Massnahmen aus dem Katalog wählen, der Kundin präsentieren und als PDF-Bericht abgeben." },
      { title: "Mit Finly verbunden", text: "Die Daten aus der Bedarfsanalyse bilden die Grundlage für die Beratung." },
    ],
    example: {
      title: "Beispiel: Vorsorgeberatung",
      steps: [
        "Die Bedarfsanalyse in Finly ist abgeschlossen.",
        "Du liest die Offerten für die Zusatzversicherung und die Säule 3a ein, Advisely vergleicht sie automatisch.",
        "Im Gespräch zeigst du, welche Lösung nach Rückerstattungen und Kosten am meisten bringt.",
        "Du hältst die Massnahmen fest und gibst den Bericht als PDF ab.",
      ],
    },
  },
  {
    slug: "peerly",
    icon: "Share2",
    group: "Beraten",
    title: "Peerly: Empfehlungen",
    // Fynn 19.12.2026: Peerly ist für Lizenznehmer verfügbar.
    short: "Deine Kunden empfehlen dich direkt aus dem Beratungsbericht weiter, per WhatsApp oder Mail.",
    intro:
      "Zufriedene Kunden empfehlen gern weiter, wenn es einfach ist. Peerly ist der Empfehlungsteil von Advisely: Am Ende des Beratungsberichts klickt deine Kundin auf «Empfehlen», gibt den Vornamen der Person ein und teilt einen persönlichen Link per WhatsApp oder Mail. Wer den Link öffnet, sieht eine persönliche Begrüssung, ein kurzes Video zu deiner Beratung und kann ein Erstgespräch anfragen. Finpath nutzt Peerly selbst.",
    view: "peerly",
    flow: "peerly",
    points: [
      { title: "Direkt aus dem Bericht", text: "Die Empfehlung beginnt dort, wo die Kundin den Nutzen deiner Beratung gerade gesehen hat." },
      { title: "In drei Schritten", text: "Eigene Angaben, Vorname der Person, Link erstellen. Fertig in rund einer Minute." },
      { title: "Persönliche Nachricht", text: "Vorschlag auf Hochdeutsch oder Schweizerdeutsch, anpassbar, per WhatsApp, Mail oder zum Kopieren." },
      { title: "Persönliche Seite", text: "Die empfohlene Person wird mit Namen begrüsst und kann direkt ein Erstgespräch anfragen." },
    ],
    example: {
      title: "Beispiel: Empfehlung nach der Beratung",
      steps: [
        "Anna sieht in ihrem Bericht, was die Beratung gebracht hat, und klickt auf «Empfehlen».",
        "Sie gibt ihre Angaben und den Vornamen ihrer Freundin Lara ein und erstellt den Link.",
        "Sie schickt Lara die vorgeschlagene Nachricht per WhatsApp.",
        "Lara öffnet den Link, schaut das Video und fragt ein Erstgespräch an.",
      ],
    },
  },
  {
    slug: "mandate",
    icon: "FileSignature",
    group: "Verwalten",
    title: "Mandate und digitale Unterschrift",
    short: "Maklermandat digital unterschreiben und Mandatsprivilegien pro Versicherer festhalten.",
    intro:
      "Das Maklermandat ist Teil der Analyse. Nach dem Abschluss erhält die Kundin einen Link per SMS und Mail. Sie bestätigt ihre Identität mit einem 5-stelligen Code, sieht Mandat, Vollmacht und Informationsblatt nach VAG 45 ein und unterschreibt auf dem Handy. Die Analyse ist danach signiert, die Dokumente liegen im Dossier. Pro Versicherer hältst du fest, wofür die Einwilligung gilt.",
    view: "mandate",
    flow: "mandate",
    points: [
      { title: "Digital unterschreiben", text: "Ohne Ausdruck, Scan und Nachfassen." },
      { title: "Mandatsprivilegien", text: "Einwilligungen pro Versicherer strukturiert und nachvollziehbar." },
      { title: "Sofort im Dossier", text: "Das signierte PDF ist für dich und dein Team abrufbar." },
      { title: "Auch auf dem Handy", text: "Der ganze Ablauf funktioniert auf dem Handy, mit Zoom in der PDF-Vorschau. Der Link kommt per SMS und zusätzlich per Mail." },
    ],
    example: {
      title: "Beispiel: Abschluss der Erstberatung",
      steps: [
        "Nach der Analyse wählt die Kundin die Versicherer aus.",
        "Sie bestätigt ihre Identität mit einem Code und unterschreibt auf ihrem Handy.",
        "Finly legt das signierte Mandat, die Vollmacht und die Informationen nach Art. 45 VAG im Dossier ab, mit Vorschau direkt im Tool.",
      ],
    },
  },
  {
    slug: "ausschreibungen",
    icon: "Send",
    group: "Verwalten",
    title: "Ausschreibungen und Offerten",
    short: "Aus den Analysedaten eine Ausschreibung machen, Offerten vergleichen und den Antrag stellen.",
    intro:
      "Was in der Analyse steht, musst du nicht noch einmal abtippen. Finly erstellt daraus die Ausschreibung, zum Beispiel für die Motorfahrzeugversicherung, und stellt die Offerten nebeneinander.",
    view: "tender",
    flow: "ausschreibung",
    points: [
      { title: "Daten aus der Analyse", text: "Fahrzeug, Lenker und Deckungswunsch sind schon erfasst." },
      { title: "Offerten vergleichen", text: "Prämie und Selbstbehalt nebeneinander, die günstigste Offerte markiert." },
      { title: "Weiter zum Antrag", text: "Aus der gewählten Offerte wird der Antrag." },
    ],
    example: {
      title: "Beispiel: Autoversicherung wechseln",
      steps: [
        "Die Analyse zeigt eine teure Teilkasko.",
        "Du schreibst bei drei Versicherern aus.",
        "Die günstigste Offerte geht direkt in den Antrag.",
      ],
    },
  },
  {
    slug: "antraege-policen",
    icon: "ShieldCheck",
    group: "Verwalten",
    title: "Anträge und Policen",
    status: "KI-Unterstützung in Beta",
    short: "Anträge und Policen mit Ablauf, Kündigungsrecht und Prämie, mit automatischen Aufgaben. KI-Unterstützung in Beta.",
    intro:
      "Unter «Verwaltung» findest du alle Anträge und Policen deines Büros: Sparte, Anbieter, Beginn, Ablauf, Kündigungsrecht und Jahresprämie. Fristen werden zu Aufgaben, bevor sie ablaufen.",
    view: "policies",
    flow: "policen",
    demo: true,
    points: [
      { title: "Antragsmanagement mit KI (Beta)", text: "Die KI hilft beim Erfassen von Anträgen, du prüfst und gibst frei." },
      { title: "Fristen im Griff", text: "Ablauf und jährliches Kündigungsrecht erzeugen rechtzeitig eine Aufgabe." },
      { title: "Offerte, Antrag, Police", text: "Alles ist miteinander und mit dem Kunden verknüpft." },
      { title: "Policenvorschläge", text: "Finly schlägt passende Policen vor und hilft, Lücken früh zu sehen." },
    ],
    example: {
      title: "Beispiel: Kündigungsfrist Rechtsschutz",
      steps: [
        "Die Police läuft in drei Monaten ab.",
        "Finly erstellt die Aufgabe «Kündigen oder verlängern?».",
        "Du besprichst es im nächsten Termin mit der Kundin.",
      ],
    },
  },
  {
    slug: "aufgaben",
    icon: "SquareKanban",
    group: "Organisieren",
    title: "Aufgaben",
    short: "Persönliche und Team-Aufgaben als Tabelle oder Kanban-Board, mit gespeicherten Ansichten.",
    intro:
      "Offerten, Unterlagen, Rückrufe: alles wird zur Aufgabe, verknüpft mit Kunde und Berater. Arbeite in der Tabelle oder auf dem Kanban-Board, gruppiere nach Fälligkeit oder Priorität und speichere deine Ansicht.",
    view: "kanban",
    flow: "aufgaben",
    points: [
      { title: "Tabelle oder Kanban", text: "Wechsle mit einem Klick zwischen Liste und Board." },
      { title: "Persönlich und Team", text: "Eigene Aufgaben, Team-Aufgaben und Kundenaufgaben getrennt oder zusammen." },
      { title: "Gespeicherte Ansichten", text: "Gruppieren, filtern und als Voreinstellung speichern." },
    ],
    example: {
      title: "Beispiel: Montagmorgen",
      steps: [
        "Deine Ansicht zeigt alles Fällige, gruppiert nach Priorität.",
        "Der Innendienst zieht die Anträge auf «In Bearbeitung».",
        "Erledigtes verschwindet aus deiner Liste.",
      ],
    },
  },
  {
    slug: "dokumente-vorlagen",
    icon: "FolderOpen",
    group: "Organisieren",
    title: "Dokumente und Vorlagen",
    short: "Dateien pro Kunde in Ordnern, dazu eigene PDF-Vorlagen, vorausgefüllt mit Kundendaten.",
    intro:
      "Jeder Kunde hat seine Ablage, so einfach wie ein Cloud-Laufwerk, aber direkt im CRM. Mit eigenen Vorlagen erstellst du Mandate, Protokolle oder Briefe, bereits ausgefüllt.",
    view: "documents",
    flow: "dokumente",
    points: [
      { title: "Ordner pro Kunde", text: "Policen, Anträge, Steuern und Ausweise sauber abgelegt." },
      { title: "Eigene PDF-Vorlagen", text: "Vorlagen gestalten und mit Kundendaten füllen lassen." },
      { title: "Alles auffindbar", text: "Dokumente hängen am Kunden und an der Police." },
      { title: "Suche über alle Kunden", text: "Ein Stichwort genügt: Die Suche findet Dateien, Dokumente, Aufgaben und Kunden. Mit den Pfeiltasten wählen, mit Enter öffnen." },
      { title: "Vorschau ohne Download", text: "Das PDF öffnet sich direkt in Finly, mit Zoom, Tags, Teilen und Herunterladen." },
    ],
    example: {
      title: "Beispiel: Kündigungsschreiben",
      steps: [
        "Du wählst die Vorlage «Kündigung».",
        "Name, Adresse und Policennummer sind schon eingesetzt.",
        "Das PDF liegt danach im Ordner «Policen».",
      ],
    },
  },
  {
    slug: "provisionen-courtagen",
    icon: "Coins",
    group: "Verwalten",
    title: "Provisionen und Courtagen",
    short: "Courtagen pro Police erwartet und erhalten, sauber aufgeteilt auf jeden Berater und jede Rolle.",
    intro:
      "Für jede Police und jeden Antrag hältst du fest, welche Vergütung erwartet wird, in welchem Rhythmus sie kommt und wer daran beteiligt ist. So weiss jeder Berater, was ihm zusteht, und das Büro sieht, was noch offen ist.",
    view: "commission",
    flow: "courtagen",
    points: [
      { title: "Beteiligte pro Police", text: "Berater, Teamleiter, Begleiter, Experte, Tippgeber oder Telefonist: jede Rolle mit ihrem Anteil." },
      { title: "Erwartet und erhalten", text: "Art und Rhythmus der Vergütung pro Produkt. Finly zeigt, welche Courtage als Nächstes fällig ist." },
      { title: "Pro Berater sauber geführt", text: "Jeder sieht seine eigenen Anteile, das Büro die Gesamtsicht mit Pool und Rückstellungen." },
      { title: "Direkt aus dem Antrag", text: "Die Aufteilung wird schon beim Antrag erfasst und geht mit der Police mit." },
    ],
    example: {
      title: "Beispiel: Neuer Hausratvertrag",
      steps: [
        "Beim Antrag erfasst der Berater sich, seinen Teamleiter und die Tippgeberin als Beteiligte.",
        "Nach der Policierung erscheint die erwartete Courtage mit Datum.",
        "Trifft die Abrechnung ein, wird sie als erhalten markiert.",
        "Jeder Beteiligte sieht seinen Anteil, ohne Excel-Liste.",
      ],
    },
  },
  {
    slug: "reporting-finma",
    icon: "BarChart3",
    group: "Verwalten",
    title: "Reporting und FINMA",
    short: "FINMA-Bericht als Entwurf, dazu Auswertungen zu Kunden, Policen und Einnahmen.",
    intro:
      "Finly wertet aus, was ohnehin im System steht: Kunden, Policen nach Sparte und Provisionen. Der FINMA-Bericht fasst die meldepflichtigen Verträge und Provisionen für einen Zeitraum zusammen, getrennt nach Privatpersonen und Unternehmen. Er ist als Entwurf gekennzeichnet und nicht rechtsverbindlich: Du prüfst die Zahlen vor der Meldung.",
    view: "reporting",
    flow: "reporting",
    points: [
      { title: "FINMA-Bericht (Entwurf)", text: "Bestehende und neue Policen, Lebens-, Kranken- und Schadenversicherungen, Abschluss- und Bestandesprovisionen für den gewählten Zeitraum." },
      { title: "Privatpersonen und Unternehmen", text: "Beide Kundengruppen getrennt ausgewertet, mit Vergleich zur Vorperiode." },
      { title: "Nach Kategorie", text: "Leben, Gesundheit und Schaden im Vergleich und als Verteilung." },
      { title: "Pro Berater und Team", text: "Wie entwickeln sich Abschlüsse und Einnahmen im Team?" },
    ],
    example: {
      title: "Beispiel: Jahresabschluss",
      steps: [
        "Im Januar öffnest du den FINMA-Bericht und wählst «Letztes Jahr».",
        "Verträge und Provisionen stehen nach Kategorie bereit, für Privatpersonen und Unternehmen.",
        "Du prüfst den Entwurf und übernimmst die Zahlen für deine Meldung.",
      ],
    },
  },
  {
    slug: "einnahmen-abrechnung",
    icon: "Receipt",
    group: "Organisieren",
    title: "Einnahmen und Abrechnung",
    short: "Honorare per QR-Rechnung, Einnahmen im Blick und erwartete Abrechnungen pro Police.",
    intro:
      "Finly zeigt dir, welche Einnahmen geflossen sind, welche erwartet werden und welchem Kunden oder welcher Police sie gehören. Honorare stellst du direkt als QR-Rechnung, auf Wunsch erstellt die KI sie für dich und gleicht monatlich mit deinem E-Banking ab, was bezahlt ist.",
    view: "revenue",
    flow: "einnahmen",
    points: [
      { title: "QR-Rechnungen", text: "Honorare direkt aus Finly in Rechnung stellen." },
      { title: "Rechnungen mit KI", text: "Die KI erstellt die Rechnung direkt in Finly, zum Beispiel nach einem Beratungstermin. Du prüfst und gibst frei." },
      { title: "Monatlicher Abgleich mit dem E-Banking", text: "Mit einer Verbindung zu deinem E-Banking gleicht die KI jeden Monat ab, welche Rechnungen bezahlt sind und welche noch offen." },
      { title: "Erwartete Abrechnungen", text: "Pro Police siehst du die letzte und die nächste erwartete Abrechnung." },
      { title: "Pool und Beteiligungen", text: "Rechnungen mit Aufteilung auf Beteiligte, Pool und Rückstellungen." },
      { title: "Einnahmen pro Monat", text: "Wie sich dein Geschäft entwickelt, auf einen Blick." },
      { title: "Courtagenrechnungen aus Police und Antrag", text: "Die Rechnung entsteht direkt aus der Police oder dem Antrag." },
      { title: "Zahlungsreporting", text: "Fällig, eingegangen und offen. Zahlungseingang, Durchlaufzeit, Stornoanteile und Cashflow nach pünktlich, verspätet und früh." },
    ],
    example: {
      title: "Beispiel: Honorarberatung",
      steps: [
        "Nach dem Termin erstellt die KI die Honorarrechnung, du prüfst und gibst sie frei.",
        "Die Kundin zahlt per QR-Code.",
        "Beim monatlichen Abgleich mit dem E-Banking erkennt die KI die Zahlung und markiert die Rechnung als bezahlt.",
        "Die Zahlung erscheint unter «Einnahmen», offene Rechnungen bleiben sichtbar.",
      ],
    },
  },
  {
    slug: "teams-rollen",
    icon: "Lock",
    group: "Organisieren",
    title: "Teams und Rollen",
    short: "Ein Arbeitsbereich pro Büro, Teams und Unterteams, Rollen für Berater und Innendienst.",
    intro:
      "Bilde dein Büro in Finly ab: Teams, Unterteams und Rollen. Jede Person sieht, was sie für ihre Arbeit braucht. Der Innendienst arbeitet mit, ohne alles ändern zu können.",
    view: "teams",
    flow: "teams",
    points: [
      { title: "Teams und Unterteams", text: "Privatkunden, KMU, Innendienst: so, wie dein Büro arbeitet." },
      { title: "Rollen", text: "Inhaber, Administratoren, Berater und Backoffice mit passenden Rechten." },
      { title: "Gemeinsame Aufgaben", text: "Aufgaben einem Team zuweisen statt einer einzelnen Person." },
      { title: "Wer was sieht", text: "Ein Berater sieht nur seine eigenen Kunden. Du als Inhaber siehst alle Kunden, Policen und Aufgaben im Arbeitsbereich." },
    ],
    example: {
      title: "Beispiel: Neuer Berater startet",
      steps: [
        "Du lädst ihn in den Arbeitsbereich ein.",
        "Er kommt ins Team «Privatkunden» mit der Rolle Berater.",
        "Er sieht ab dem ersten Tag seine eigenen Kunden und die Team-Aufgaben, aber nicht deine Kunden.",
        "Du als Inhaber siehst umgekehrt alle seine Kunden, Policen und Aufgaben.",
      ],
    },
  },
  {
    slug: "pages",
    icon: "SquarePen",
    group: "Organisieren",
    title: "Pages: euer Büro-Wiki",
    short: "Abläufe, Checklisten und Vorlagen für das Team direkt in Finly festhalten.",
    intro:
      "Mit Pages schreibt ihr eure Abläufe und Regeln dort auf, wo ihr arbeitet. Neue Mitarbeitende finden alles an einem Ort.",
    view: "pages",
    flow: "pages",
    points: [
      { title: "Schnell geschrieben", text: "Seiten mit Überschriften, Listen und Links." },
      { title: "Geordnet", text: "Seiten in der Seitenleiste per Drag & Drop sortieren." },
      { title: "Entwurf oder veröffentlicht", text: "Erst schreiben, dann für das Team freigeben." },
    ],
    example: {
      title: "Beispiel: Einarbeitung",
      steps: [
        "Die Page «Ablauf Neukunde» beschreibt jeden Schritt.",
        "Neue Berater lesen sie in der ersten Woche.",
        "Änderungen sind sofort für alle sichtbar.",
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
  title: "Funktionen",
  description:
    "Alle Funktionen von Finly im Überblick: Bedarfsanalyse, Advisely, Peerly, Kundendossier, Leads, Mandate, Ausschreibungen, Policen, Courtagen, Reporting, Aufgaben, Dokumente und Teams.",
};

export const featuresHero = {
  eyebrow: "Funktionen",
  title: "Alles, was dein Beratungsbüro braucht",
  text: "Finly deckt den ganzen Beratungsalltag ab. Hier findest du jede Funktion einzeln erklärt, mit Beispielen aus der Praxis. Alle Bilder zeigen Beispieldaten.",
};
