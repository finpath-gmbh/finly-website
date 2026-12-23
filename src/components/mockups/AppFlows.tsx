import type { ReactNode } from "react";
import {
  Bell, Building2, CalendarDays, Check, ChevronDown, Clock3, Crown, File, FileText, FolderPlus, Lock, Mail, Monitor, PenLine, Pencil,
  Download, Phone, Plus, Search, Settings, Share2, ShieldPlus, SquareCheck, SquareKanban, Star, Table2, Trash2, Upload, User, UserPlus,
  Users, X, Car, CreditCard, Heart, Home, MessageSquare, PawPrint, Plane, Scale, Shield,
} from "lucide-react";
import { cn } from "@/lib/cn";
import {
  AppScreen, Avatar, Badge, type BadgeTone, Card, Drawer, Field, LilacButton, LinkChip, Modal, NavyButton, PageTitle,
  Table, TableRow, TableTools, Tabs, dossierTabs,
} from "./appShell";
import { NextClick, Scene, T } from "./flowParts";

/*
 * Walkthroughs of the Finly modules, five screens each (fl-n5).
 * Built after going through every area of app.finpath.ch on 21.12.2026: same layout, labels,
 * statuses and buttons as in the app, simplified. Names, numbers and companies are made up.
 */

/* --------------------------------- shared --------------------------------- */

const C = "Lea Baumann";

function Click({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <span className={cn("relative", className)}>
      {children}
      <NextClick />
    </span>
  );
}

function Menu({ items, pick, className }: { items: ReactNode[]; pick: number; className?: string }) {
  return (
    <div className={cn("absolute z-10 w-[118px] rounded-[4px] border border-black/10 bg-white py-0.5 text-[7px] shadow-lg", className)}>
      {items.map((it, k) => (
        <T block f={k * 0.5} key={k} className={cn("relative px-1.5 py-[3px]", k === pick && "bg-[#f1f3f5]")}>
          {it}
          {k === pick && <NextClick />}
        </T>
      ))}
    </div>
  );
}

function ViewToggle({ kanban }: { kanban?: boolean }) {
  return (
    <div className="mb-1.5 flex items-center gap-1.5 text-[6.5px]">
      <span className={cn("flex items-center gap-0.5 rounded-[3px] px-1.5 py-0.5", !kanban && "bg-finly-navy text-white")}>
        <Table2 className="h-2.5 w-2.5" /> Tabellenansicht {!kanban && <Lock className="h-2 w-2" />}
      </span>
      <span className={cn("flex items-center gap-0.5 rounded-[3px] px-1.5 py-0.5", kanban && "bg-finly-navy text-white")}>
        <SquareKanban className="h-2.5 w-2.5" /> Kanban-Ansicht {kanban && <Lock className="h-2 w-2" />}
      </span>
    </div>
  );
}

const lanes: Record<string, [string, BadgeTone]> = {
  backlog: ["Backlog", "gray"],
  todo: ["Todo", "lilac"],
  doing: ["In Bearbeitung", "green"],
  done: ["Beendet", "teal"],
};

function Lane({ lane, title, plus, children }: { lane: keyof typeof lanes; title?: string; plus?: boolean; children?: ReactNode }) {
  const [label, tone] = lanes[lane];
  return (
    <div className="min-w-0">
      <p className="mb-1 flex items-center gap-1 text-[7.5px]">
        {title ?? label} <Badge tone={tone}>{label}</Badge>
        {plus && <Plus className="ml-auto h-2.5 w-2.5" />}
      </p>
      <div className="min-h-[150px] space-y-1.5 rounded-lg bg-white p-1 shadow-[0_1px_6px_rgba(0,0,0,0.08)]">{children}</div>
    </div>
  );
}

function TaskCard({
  title, text, who, date, prio, type, chip,
}: { title: string; text?: string; who?: string; date?: string; prio?: "Hoch" | "Mittel"; type?: string; chip?: string }) {
  return (
    <div className="rounded-md border border-black/10 bg-white p-1.5 text-[6.5px] shadow-sm">
      <p className="flex items-center gap-1 text-[7px] font-semibold">
        <SquareCheck className="h-2.5 w-2.5 shrink-0" /> <span className="truncate">{title}</span>
      </p>
      {text && <p className="mt-0.5 line-clamp-2 text-black/70">{text}</p>}
      <p className="mt-0.5 text-finly-navy">Mehr anzeigen</p>
      {(who || chip) && (
        <p className="mt-1 flex items-center gap-1">
          {chip && <LinkChip icon={Users}>{chip}</LinkChip>}
          {who && <Avatar i={who} />}
        </p>
      )}
      {date && <p className="mt-0.5 text-black/50">{date}</p>}
      {(prio || type) && (
        <p className="mt-0.5 flex gap-0.5">
          {prio && <Badge tone={prio === "Hoch" ? "red" : "orange"}>{prio}</Badge>}
          {type && <Badge tone="yellow">{type}</Badge>}
        </p>
      )}
    </div>
  );
}

/** Label/value row as in the task panel and the contract cards. */
function KV({ k, children, className }: { k: string; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("grid grid-cols-[78px_minmax(0,1fr)] items-center gap-1 py-[3px] text-[7px]", className)}>
      <span className="text-black/80">{k}</span>
      <span className="min-w-0 truncate">{children}</span>
    </div>
  );
}

function Toast({ children, f = 3 }: { children: ReactNode; f?: number }) {
  return (
    <T block f={f} className="absolute right-2 bottom-2 z-20 flex items-center gap-1 rounded-[4px] border-l-2 border-[#2b8a3e] bg-white px-2 py-1 text-[7px] shadow-lg">
      <Check className="h-2.5 w-2.5 text-[#2b8a3e]" /> {children}
    </T>
  );
}

/* ------------------------------ Aufgaben ------------------------------- */

function TaskPanelHead({ title }: { title: string }) {
  return (
    <>
      <p className="text-[6px] text-finly-navy">
        {C} / Aufgaben / {title}
      </p>
      <span className="mt-0.5 inline-flex items-center gap-0.5 rounded-full border border-finly-navy px-1 text-[6px] text-finly-navy">
        <Check className="h-2 w-2" /> Als erledigt markieren
      </span>
      <p className="mt-1.5 mb-1 flex items-center justify-between text-[10px] font-semibold">
        {title}
        <span className="flex gap-1 text-black/50">
          <FileText className="h-2.5 w-2.5" />
          <Check className="h-2.5 w-2.5" />
        </span>
      </p>
    </>
  );
}

function DossierKanban({ children }: { children?: ReactNode }) {
  return (
    <>
      <PageTitle title={C} caret right={<Search className="h-3 w-3" />} />
      <ViewToggle kanban />
      <Settings className="mb-1 h-2.5 w-2.5 text-black/50" />
      <div className="grid grid-cols-3 gap-1.5">
        <Lane lane="backlog" plus>
          <TaskCard title="Ablauf Police Hausrat" text="Die Police läuft in sechs Monaten ab. Bitte mit dem Kunden prüfen." who="S" date="01.06.2027" />
        </Lane>
        <Lane lane="todo" title="Aufgabe" plus>
          {children}
        </Lane>
        <Lane lane="doing" plus />
      </div>
    </>
  );
}

function TasksFlow() {
  const shell = (body: ReactNode) => (
    <AppScreen set="customer" active="Kunde" tabs={dossierTabs} tab="Aufgaben">
      {body}
    </AppScreen>
  );
  return (
    <>
      <Scene i={0}>
        {shell(
          <>
            <DossierKanban />
            <Menu
              className="top-[58px] left-[52%]"
              pick={3}
              items={[
                <span key="c" className="flex items-center gap-1">
                  <Plus className="h-2 w-2" /> Erstellen
                </span>,
                "Vorsorge",
                "Gesundheit",
                "Gespräch",
                "Empfehlungsbonus",
                "AM: Sparte / Anbieter",
              ].map((x, k) =>
                typeof x === "string" ? (
                  <span key={k} className="flex items-center gap-1">
                    <Check className="h-2 w-2 rounded-full border border-black/40" /> {x}
                  </span>
                ) : (
                  x
                ),
              )}
            />
          </>,
        )}
      </Scene>

      <Scene i={1}>
        {shell(
          <>
            <DossierKanban />
            <Drawer>
              <TaskPanelHead title="Gespräch" />
              <KV k="Verantwortlicher Benutzer">
                <T className="inline-flex items-center gap-1">
                  <Avatar i="S" /> Sara Keller
                </T>
              </KV>
              <KV k="Verantwortlicher Team">
                <T f={0.7}>Beratung</T>
              </KV>
              <KV k="Fälligkeitsdatum">
                <T f={1.4}>08.01.2027</T>
              </KV>
              <KV k="Umfang">
                <span className="inline-flex overflow-hidden rounded-[3px] bg-black/5 text-[6px]">
                  <span className="bg-black/10 px-1">Kurz</span>
                  <span className="px-1">Lang</span>
                </span>
              </KV>
              <KV k="Priorität">
                <T f={2.1}>
                  <Badge tone="red">Hoch</Badge>
                </T>
              </KV>
              <KV k="Aufgabentypen">
                <Badge tone="yellow">Gespräch</Badge>
              </KV>
              <p className="mt-1 text-[7px]">Beschreibung</p>
              <div className="mt-0.5 space-y-0.5 border-t border-black/15 pt-1 text-[6.5px] text-black/70">
                <p>Aufgaben Berater</p>
                <p>Aufgaben Innendienst</p>
                <p>Aufgaben Kunde</p>
              </div>
              <Click className="absolute top-[38px] right-[14px] h-3 w-3" />
            </Drawer>
          </>,
        )}
      </Scene>

      <Scene i={2}>
        {shell(
          <>
            <DossierKanban>
              <TaskCard title="Gespräch" who="S" date="08.01.2027" prio="Hoch" type="Gespräch" />
            </DossierKanban>
            <Drawer>
              <TaskPanelHead title="Gespräch" />
              <KV k="Verantwortlicher Benutzer">
                <span className="flex items-center justify-between rounded-[3px] border border-finly-navy px-1 py-0.5">
                  <span className="inline-flex items-center gap-1">
                    <Avatar i="S" /> Sara Keller
                  </span>
                  <ChevronDown className="h-2.5 w-2.5" />
                </span>
              </KV>
              <div className="relative ml-[80px] rounded-[4px] border border-black/10 bg-white py-0.5 text-[7px] shadow-lg">
                {[
                  ["S", "Sara Keller", "#8fb8f0"],
                  ["M", "Marco Rossi", "#f0a35e"],
                  ["N", "Nina Frei", "#8fd19e"],
                ].map(([i, n, r], k) => (
                  <T block f={k * 0.5} key={n} className={cn("relative flex items-center gap-1 px-1.5 py-[3px]", k === 1 && "bg-[#f1f3f5]")}>
                    <Avatar i={i} ring={r} /> {n}
                    {k === 1 && <NextClick />}
                  </T>
                ))}
              </div>
              <KV k="Verantwortlicher Team">Beratung</KV>
              <KV k="Fälligkeitsdatum">08.01.2027</KV>
            </Drawer>
          </>,
        )}
      </Scene>

      <Scene i={3}>
        {shell(
          <>
            <DossierKanban>
              <TaskCard title="Gespräch" who="M" date="08.01.2027" prio="Hoch" type="Gespräch" />
            </DossierKanban>
            <Drawer>
              <KV k="Verantwortlicher Benutzer">
                <span className="inline-flex items-center gap-1">
                  <Avatar i="M" ring="#f0a35e" /> Marco Rossi
                </span>
              </KV>
              <p className="mt-1 flex items-center gap-1 text-[7.5px] font-semibold">
                Unteraufgaben <Plus className="h-2.5 w-2.5" />
              </p>
              <p className="mt-1 flex items-center gap-1 border-b border-black/10 pb-1.5 text-[7.5px] font-semibold">
                Verbundene Aufgaben <Plus className="h-2.5 w-2.5" />
              </p>
              <p className="mt-1.5 text-[7.5px] font-semibold">Aktivität</p>
              <div className="mt-1 rounded-[3px] border border-black/15 p-1 text-[7px]">
                <T>
                  <span className="rounded bg-finly-lilac px-0.5 font-medium text-finly-navy">@Marco Rossi</span>
                </T>
                <T f={1}> bitte die Unterlagen bis Freitag prüfen.</T>
                <span className="mt-1 flex justify-end">
                  <span className="rounded-[3px] border border-black/30 px-1.5 py-0.5 text-[6.5px]">Kommentieren</span>
                </span>
              </div>
              <T block f={2.5} className="mt-1.5 flex items-start gap-1 border-l-2 border-[#69db7c] bg-[#ebfbee] p-1 text-[6.5px]">
                <Avatar i="S" />
                <span>
                  <b className="font-semibold">sara@finpath.ch</b>
                  <span className="block text-black/55">Kommentiert · gerade eben</span>
                  <span className="text-finly-navy">@Marco Rossi</span> bitte die Unterlagen bis Freitag prüfen.
                </span>
              </T>
              <div className="mt-1 flex items-start gap-1 border-l-2 border-[#69db7c] bg-[#ebfbee] p-1 text-[6.5px]">
                <Avatar i="S" />
                <span>
                  <b className="font-semibold">sara@finpath.ch</b>
                  <span className="block text-black/55">Erstellt · vor 2 Minuten</span>
                </span>
              </div>
            </Drawer>
          </>,
        )}
      </Scene>

      <Scene i={4}>
        <AppScreen active="Dashboard" user="marco">
          <PageTitle title="Dashboard" />
          <p className="mb-1.5 text-[11px] font-bold">Hello marco@finpath.ch</p>
          <Drawer className="sm:w-[52%]">
            <Notifications>
              <NotifCard kind="mention" from="sara@finpath.ch" quote="@Marco Rossi bitte die Unterlagen bis Freitag prüfen." click />
            </Notifications>
          </Drawer>
        </AppScreen>
      </Scene>

      <Scene i={5}>
        <AppScreen set="customer" active="Kunde" tabs={dossierTabs} tab="Aufgaben" user="marco">
          <DossierKanban>
            <TaskCard title="Gespräch" who="M" date="08.01.2027" prio="Hoch" type="Gespräch" />
          </DossierKanban>
          <Drawer>
            <TaskPanelHead title="Gespräch" />
            <p className="mt-1 text-[7.5px] font-semibold">Aktivität</p>
            <div className="mt-1 rounded-[3px] border border-finly-navy p-1 text-[7px]">
              <T>
                <span className="rounded bg-finly-lilac px-0.5 font-medium text-finly-navy">@Sara Keller</span>
              </T>
              <T f={1}> Unterlagen geprüft, die ID-Kopie fehlt noch. Bitte kontrollieren.</T>
              <span className="mt-1 flex justify-end">
                <Click>
                  <span className="rounded-[3px] bg-finly-navy px-1.5 py-0.5 text-[6.5px] text-white">Kommentieren</span>
                </Click>
              </span>
            </div>
            <Comment who="S" mail="sara@finpath.ch" when="Kommentiert · vor 1 Stunde">
              <span className="text-finly-navy">@Marco Rossi</span> bitte die Unterlagen bis Freitag prüfen.
            </Comment>
          </Drawer>
        </AppScreen>
      </Scene>

      <Scene i={6}>
        <AppScreen set="customer" active="Kunde" tabs={dossierTabs} tab="Aufgaben" user="marco">
          <DossierKanban>
            <TaskCard title="Gespräch" who="M" date="08.01.2027" prio="Hoch" type="Gespräch" />
          </DossierKanban>
          <Drawer>
            <TaskPanelHead title="Gespräch" />
            <KV k="Verantwortlicher Benutzer">
              <span className="flex items-center justify-between rounded-[3px] border border-finly-navy px-1 py-0.5">
                <span className="inline-flex items-center gap-1">
                  <Avatar i="M" ring="#f0a35e" /> Marco Rossi
                </span>
                <ChevronDown className="h-2.5 w-2.5" />
              </span>
            </KV>
            <div className="relative ml-[80px] rounded-[4px] border border-black/10 bg-white py-0.5 text-[7px] shadow-lg">
              {[
                ["S", "Sara Keller", "#8fb8f0"],
                ["M", "Marco Rossi", "#f0a35e"],
                ["N", "Nina Frei", "#8fd19e"],
              ].map(([i, n, r], k) => (
                <T block f={k * 0.5} key={n} className={cn("relative flex items-center gap-1 px-1.5 py-[3px]", k === 0 && "bg-[#f1f3f5]")}>
                  <Avatar i={i} ring={r} /> {n}
                  {k === 0 && <NextClick />}
                </T>
              ))}
            </div>
            <Comment who="M" ring="#f0a35e" mail="marco@finpath.ch" when="Kommentiert · gerade eben">
              <span className="text-finly-navy">@Sara Keller</span> Unterlagen geprüft, die ID-Kopie fehlt noch. Bitte kontrollieren.
            </Comment>
          </Drawer>
        </AppScreen>
      </Scene>

      <Scene i={7}>
        <AppScreen active="Dashboard">
          <PageTitle title="Dashboard" />
          <p className="mb-1.5 text-[11px] font-bold">Hello sara@finpath.ch</p>
          <Drawer className="sm:w-[52%]">
            <Notifications>
              <NotifCard kind="mention" from="marco@finpath.ch" quote="@Sara Keller Unterlagen geprüft, die ID-Kopie fehlt noch. Bitte kontrollieren." click />
            </Notifications>
          </Drawer>
        </AppScreen>
      </Scene>

      <Scene i={8}>
        <AppScreen active="Aufgaben">
          <PageTitle title="Aufgaben" />
          <Tabs items={["Alle Aufgaben", "Persönliche Aufgaben", "Arbeitsbereich Aufgaben"]} active="Persönliche Aufgaben" className="mb-1.5" />
          <ViewToggle />
          <Table
            cols="1.6fr 1.3fr 1.1fr 0.7fr"
            tools={
              <TableTools
                view="Persönliche Ansicht"
                left={
                  <span className="flex items-center gap-0.5 rounded-[3px] bg-finly-lilac px-1 py-0.5 text-[6px] whitespace-nowrap">
                    Gruppiert nach <Badge tone="navy">Fälligkeitsdatum</Badge>, dann nach <Badge tone="navy">Priority</Badge>
                  </span>
                }
              />
            }
            head={["Titel", <><Crown key="c" className="h-2 w-2" /> Prospekt</>, <><CalendarDays key="d" className="h-2 w-2" /> Fälligkeitsdatum</>, <><Clock3 key="p" className="h-2 w-2" /> Priority</>]}
            rows={
              <>
                <TableRow cols="1fr" cells={["Freitag, 08.01.2027 (3)"]} className="bg-finly-lilac pl-[44%] text-[6.5px]" />
                <TableRow cols="1fr" cells={[<Badge key="h" tone="red">Hoch</Badge>]} className="bg-finly-lilac/60 pl-[80%]" />
                {[
                  ["Gespräch", C],
                  ["Rückruf Offerte Hausrat", "Tim Weber"],
                  ["Unterlagen Säule 3a", "Julia Graf"],
                ].map(([t, p], k) => (
                  <T block f={k * 0.8} key={t}>
                    <TableRow cols="1.6fr 1.3fr 1.1fr 0.7fr" cells={[t, <LinkChip key="p">{p}</LinkChip>, "", ""]} />
                  </T>
                ))}
              </>
            }
          />
        </AppScreen>
      </Scene>
    </>
  );
}

/** Notification drawer behind the bell, as in Finly. */
function Notifications({ children }: { children: ReactNode }) {
  return (
    <>
      <p className="mb-1.5 flex items-center justify-between text-[10px] font-semibold">
        Benachrichtigungen <X className="h-2.5 w-2.5 text-black/50" />
      </p>
      <div className="space-y-1.5">{children}</div>
      <span className="mt-2 inline-block rounded-[3px] bg-finly-navy px-1.5 py-0.5 text-[6.5px] font-semibold tracking-wide text-white uppercase">Alle gelesen</span>
    </>
  );
}

function NotifCard({ kind, from, quote, click, old }: { kind: "mention" | "comment"; from: string; quote: string; click?: boolean; old?: boolean }) {
  return (
    <T block className={cn("relative rounded-[4px] border border-black/10 p-1.5 text-[6.5px] shadow-sm", old && "opacity-60")}>
      <span className="flex items-center justify-between">
        <span className="font-semibold">{kind === "mention" ? "@ Erwähnung" : "Kommentar"}</span>
        {!old && <Badge tone="navy">Neu</Badge>}
      </span>
      <span className="mt-0.5 block text-black/70">
        {kind === "mention" ? `Du wurdest von ${from} in einer Aufgabe erwähnt.` : `${from} hat die Aufgabe «Gespräch» geändert.`}
      </span>
      <span className="mt-0.5 block border-l-2 border-black/15 pl-1 italic">{quote}</span>
      <span className="mt-0.5 block text-black/45">21.12.2026</span>
      {click && <NextClick />}
    </T>
  );
}

function Comment({ who, ring, mail, when, children }: { who: string; ring?: string; mail: string; when: string; children: ReactNode }) {
  return (
    <T block f={2} className="mt-1.5 flex items-start gap-1 border-l-2 border-[#69db7c] bg-[#ebfbee] p-1 text-[6.5px]">
      <Avatar i={who} ring={ring} />
      <span>
        <b className="font-semibold">{mail}</b>
        <span className="block text-black/55">{when}</span>
        {children}
      </span>
    </T>
  );
}

/* -------------------------------- Leads -------------------------------- */

function Dashboard({ children }: { children?: ReactNode }) {
  return (
    <AppScreen active="Dashboard">
      <PageTitle title="Dashboard" />
      <p className="mb-1.5 text-[11px] font-bold">Hello sara@finpath.ch</p>
      <div className="grid grid-cols-[1fr_1fr] gap-1.5 sm:grid-cols-[1fr_1fr_1fr]">
        <Card>
          <p className="flex items-center gap-1 border-b border-black/60 pb-1">
            <span className="text-[20px] leading-none font-bold">8.</span>
            <span className="text-[7px] leading-tight">
              2027
              <br />
              <b className="text-[8px]">Januar</b>
            </span>
          </p>
          <span className="mt-1.5 flex items-center justify-between rounded-[3px] bg-finly-navy px-1.5 py-1 text-[6.5px] font-semibold text-white">
            <span className="flex items-center gap-0.5">
              <FileText className="h-2 w-2" /> Analyse starten
            </span>
            <ChevronDown className="h-2 w-2" />
          </span>
          <span className="relative mt-1 flex items-center justify-center gap-0.5 rounded-[3px] bg-finly-lilac px-1.5 py-1 text-[6.5px] font-semibold text-finly-navy">
            Lead erstellen <UserPlus className="h-2 w-2" />
            {children}
          </span>
        </Card>
        <Card className="max-sm:hidden">
          <p className="mb-1 text-center text-[6.5px]">‹ Januar 2027 ›</p>
          <div className="grid grid-cols-7 gap-y-0.5 text-center text-[5.5px]">
            {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((d) => (
              <span key={d} className="text-black/45">
                {d}
              </span>
            ))}
            {Array.from({ length: 35 }, (_, k) => {
              const d = k - 3;
              return (
                <span key={k} className={cn(k % 7 >= 5 && "text-[#e03131]", d === 8 && "rounded-full bg-finly-navy text-white")}>
                  {d >= 1 && d <= 31 ? d : ""}
                </span>
              );
            })}
          </div>
        </Card>
        <Card title="Neue Leads" right={<Badge>Neu</Badge>}>
          <div className="border-t border-black/60 text-[6.5px]">
            {[
              ["Daniel Roth", "Direktkontakt", "violet"],
              ["Anna Muster", "Marketingkampagne", "teal"],
              ["Tim Weber", "Direktkontakt", "violet"],
            ].map(([n, s, t]) => (
              <p key={n} className="flex items-center justify-between gap-1 border-b border-black/5 py-1">
                <span className="truncate">{n}</span> <Badge tone={t as BadgeTone}>{s}</Badge>
              </p>
            ))}
          </div>
        </Card>
      </div>
    </AppScreen>
  );
}

function LeadDetail({ status, children }: { status: ReactNode; children?: ReactNode }) {
  return (
    <AppScreen active="Leads">
      <PageTitle title="Julia Graf" />
      <div className="mb-1.5 flex flex-wrap items-center gap-1 text-[6.5px]">
        Status {status}
        <span className="ml-auto flex gap-1">
          <NavyButton icon={FileText}>Analyse starten</NavyButton>
          <LilacButton icon={UserPlus} className="max-sm:hidden">
            Zu Kunde konvertieren
          </LilacButton>
        </span>
      </div>
      {children}
    </AppScreen>
  );
}

function LeadsFlow() {
  return (
    <>
      <Scene i={0}>
        <Dashboard>
          <NextClick />
        </Dashboard>
      </Scene>

      <Scene i={1}>
        <div className="relative h-full">
          <Dashboard />
          <Modal title="Lead hinzufügen">
            <div className="space-y-1.5">
              <Field label="Vorname *">
                <T>Julia</T>
              </Field>
              <Field label="Nachname *">
                <T f={0.8}>Graf</T>
              </Field>
              <Field label="Template" select />
              <Field label="Quelle *" select>
                <T f={1.6}>Empfehlung</T>
              </Field>
              <p className="flex justify-end">
                <NavyButton click>Erstellen</NavyButton>
              </p>
            </div>
          </Modal>
        </div>
      </Scene>

      <Scene i={2}>
        <LeadDetail status={<Badge>Neu</Badge>}>
          <Card title="Interaktion planen" className="mb-1.5">
            <div className="flex items-center gap-1.5">
              <Field label="Typ" select className="w-20">
                <T>Anruf</T>
              </Field>
              <Field label="Datum" className="w-24">
                <T f={0.8}>11/01/2027 10:00</T>
              </Field>
              <LilacButton className="ml-auto" click>
                Speichern
              </LilacButton>
            </div>
          </Card>
          <div className="grid grid-cols-[1.6fr_1fr] gap-1.5">
            <Card title="Grunddaten">
              <div className="grid grid-cols-3 gap-1 text-[6.5px]">
                <span>
                  <b className="block font-semibold">Vorname</b>Julia
                </span>
                <span>
                  <b className="block font-semibold">Nachname</b>Graf
                </span>
                <span>
                  <b className="block font-semibold">Ansprache</b>-
                </span>
              </div>
              <p className="mt-1 text-[6.5px] font-semibold">Zugewiesen an:</p>
              <p className="flex items-center gap-0.5 text-[6px]">
                <Avatar i="S" className="h-3 w-3" /> SARA@FINPATH.CH
              </p>
            </Card>
            <Card title="Quelle">
              <LinkChip>Anna Muster</LinkChip>
              <p className="mt-1 text-[7px] font-semibold">Kontaktdaten</p>
              <p className="text-[6.5px] text-black/60">julia.graf@example.ch</p>
            </Card>
          </div>
        </LeadDetail>
      </Scene>

      <Scene i={3}>
        <AppScreen active="Leads">
          <PageTitle title="Leads" />
          <p className="mb-1 flex items-center gap-0.5 text-[6.5px]">Filter</p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              ["Neu", "gray", [["Daniel Roth", "Direktkontakt", "S"]]],
              ["Kontakt", "lilac", [["Anna Muster", "Marketingkampagne - 3a", "N"], ["Julia Graf", "Empfehlung", "S"]]],
              ["Abwarten", "orange", [["Tim Weber", "Empfehlung", "M"]]],
            ].map(([col, tone, cards]) => (
              <div key={col as string} className="min-w-0 rounded-lg bg-white p-1 shadow-[0_1px_6px_rgba(0,0,0,0.08)]">
                <Badge tone={tone as BadgeTone} className="mb-1 flex! justify-center">
                  {col as string}
                </Badge>
                <div className="space-y-1">
                  {(cards as string[][]).map(([n, s, w]) => {
                    const card = (
                      <div className="rounded-md border border-black/10 p-1 text-[6.5px]">
                        <p className="mb-0.5 truncate">{n}</p>
                        <p className="flex items-center gap-0.5 truncate">
                          <Mail className="h-2 w-2 shrink-0" /> {s}
                        </p>
                        <p className="mt-0.5 flex items-center gap-0.5">
                          <Avatar i={w} className="h-3 w-3" /> <span className="truncate">{w === "S" ? "sara" : w === "N" ? "nina" : "marco"}@finpath.ch</span>
                        </p>
                      </div>
                    );
                    return n === "Julia Graf" ? (
                      <T block key={n} f={1} className="rounded-md ring-2 ring-finly-navy/40">
                        {card}
                      </T>
                    ) : (
                      <div key={n}>{card}</div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </AppScreen>
      </Scene>

      <Scene i={4}>
        <LeadDetail
          status={
            <span className="relative inline-flex items-center gap-0.5">
              <Badge tone="lilac">Kontakt</Badge> <ChevronDown className="h-2 w-2" />
              <Menu
                className="top-3 left-0 w-[80px]!"
                pick={3}
                items={[
                  <Badge key="a">Neu</Badge>,
                  <Badge key="b" tone="lilac">Kontakt</Badge>,
                  <Badge key="c" tone="orange">Abwarten</Badge>,
                  <Badge key="d" tone="green">Konvertiert</Badge>,
                  <Badge key="e" tone="red">Abgelehnt</Badge>,
                ]}
              />
            </span>
          }
        >
          <Card title="Interaktionen" right={<Plus className="h-2.5 w-2.5" />} className="mt-1 ml-auto w-[62%]">
            <p className="flex items-center gap-1 border-t border-black/10 pt-1 text-[6.5px]">
              <Phone className="h-2.5 w-2.5" /> Anruf · 11.01.2027 10:00
              <span className="ml-auto text-[#2b8a3e]">✓</span>
            </p>
          </Card>
        </LeadDetail>
      </Scene>
    </>
  );
}

/* ------------------------------ Kundendossier --------------------------- */

function Dossier({ tab, active = "Kunde", children, crumb }: { tab: string; active?: string; children: ReactNode; crumb?: string }) {
  return (
    <AppScreen set="customer" active={active} tabs={dossierTabs} tab={tab}>
      <PageTitle title={C} crumb={crumb} caret right={<Search className="h-3 w-3" />} />
      {children}
    </AppScreen>
  );
}

function SourceChip() {
  return (
    <span className="inline-flex items-center gap-0.5 rounded-full border border-[#e9c46a] bg-[#fff9db] px-1 text-[5px] font-semibold text-black/70 uppercase">
      ● Lea Baumann am Montag, 04.01.2027 →
    </span>
  );
}

function DossierFlow() {
  return (
    <>
      <Scene i={0}>
        <AppScreen active="Kunden">
          <PageTitle title="Kunden" />
          <span className="mb-1.5 inline-flex rounded-[3px] bg-black/10 p-0.5 text-[6.5px]">
            <span className="flex items-center gap-0.5 rounded-[2px] bg-white px-1">
              <User className="h-2 w-2" /> Privatkunden
            </span>
            <span className="flex items-center gap-0.5 px-1">
              <Building2 className="h-2 w-2" /> Firmenkunden
            </span>
          </span>
          <Table
            cols="1.3fr 1.3fr 1fr 0.8fr 1.4fr"
            tools={<TableTools view="Allgemeine Ansicht" />}
            head={["Name", "Erstellt am", "Geburtstag", "Geschlecht", "E-Mail"]}
            rows={[
              [<Click key="l">{C}</Click>, "Mo, 04.01.2027", "12.03.1990", "Weiblich", "lea.baumann@example.ch"],
              ["Tim Weber", "Di, 29.12.2026", "02.07.1985", "Männlich", "tim.weber@example.ch"],
              ["Anna Muster", "Mo, 21.12.2026", "18.11.1993", "Weiblich", "anna.muster@example.ch"],
              ["Daniel Roth", "Do, 17.12.2026", "05.05.1978", "Männlich", "daniel.roth@example.ch"],
            ]}
          />
        </AppScreen>
      </Scene>

      <Scene i={1}>
        <Dossier tab="Übersicht">
          <p className="-mt-1 mb-1 flex justify-end">
            <NavyButton icon={FileText}>Analyse starten ▾</NavyButton>
          </p>
          <Card title="Interaktion planen" className="mb-1.5">
            <div className="flex items-center gap-1.5">
              <Field label="Typ" select className="w-20">
                Anruf
              </Field>
              <Field label="Datum" className="w-24">
                08/01/2027 09:30
              </Field>
              <LilacButton className="ml-auto">Speichern</LilacButton>
            </div>
          </Card>
          <div className="grid grid-cols-[1.7fr_1fr] gap-1.5">
            <Card title="Kundenprofil">
              <p className="border-b border-black/20 text-[6.5px] text-black/70">Kundeninformationen</p>
              <div className="mt-1 grid grid-cols-3 gap-1 text-[6px]">
                {[
                  ["Sprachen", "Deutsch"],
                  ["Begrüssung", "Frau"],
                  ["Nachname", "Baumann"],
                  ["Vorname", "Lea"],
                  ["Geburtstag", "12.03.1990"],
                  ["Zivilstand", "Verheiratet"],
                ].map(([k, val], n) => (
                  <T key={k} f={n * 0.4}>
                    <span className="block text-black/55">{k}</span>
                    {val}
                  </T>
                ))}
              </div>
            </Card>
            <Card title="Neue Aufgaben">
              <p className="text-[6.5px] text-finly-navy">Alle Kundenaufgaben</p>
              <T block f={2} className="mt-1">
                <LinkChip icon={SquareCheck}>Gespräch</LinkChip>
              </T>
            </Card>
          </div>
          <Click className="absolute top-[34px] left-[34px] block h-3 w-3 sm:left-[46px]" />
        </Dossier>
      </Scene>

      <Scene i={2}>
        <Dossier tab="" active="KVG & VVG" crumb="Gesundheitsprofil">
          <div className="grid grid-cols-2 gap-1.5">
            <Card title="Generelle Informationen">
              <SourceChip />
              <div className="mt-1 grid grid-cols-3 gap-1 text-[6px]">
                {[
                  ["Lifestyle", "Normal"],
                  ["Grösse", "168 cm"],
                  ["Tabakkonsum", "Nein"],
                ].map(([k, val]) => (
                  <span key={k}>
                    <span className="block text-black/55">{k}</span>
                    {val}
                  </span>
                ))}
              </div>
            </Card>
            <Card title="Angaben zum Arzt">
              <SourceChip />
              <div className="mt-1 grid grid-cols-2 gap-1 text-[6px]">
                <span>
                  <span className="block text-black/55">Hausarzt</span>Praxis Muster
                </span>
                <span>
                  <span className="block text-black/55">Ort</span>Zürich
                </span>
              </div>
            </Card>
            <T block className="col-span-2">
              <Card title="Personalisierung" right={<SourceChip />}>
                <div className="grid grid-cols-3 gap-1 text-[6px]">
                  {[
                    ["Spitalabteilung", "Allgemein"],
                    ["Wunschmodell", "Hausarzt"],
                    ["Wunsch Franchise", "1'500"],
                  ].map(([k, val]) => (
                    <span key={k}>
                      <span className="block text-black/55">{k}</span>
                      {val}
                    </span>
                  ))}
                </div>
              </Card>
            </T>
          </div>
        </Dossier>
      </Scene>

      <Scene i={3}>
        <Dossier tab="Produkte" crumb="Produkte">
          <p className="text-[10px] font-bold">Versicherungen</p>
          <Tabs items={["Ausschreibungen", "Offerten", "Anträge", "Policen"]} active="Policen" className="mb-1.5" />
          <div className="mb-1.5 rounded-[3px] bg-[#fff9db] p-1.5 text-[6.5px]">
            <p className="mb-1 text-[#c48a10]">ⓘ Folgende bestehende Deckungen wurden aus Analysen erkannt. Wollen Sie die Policen hinterlegen?</p>
            {[
              ["Krankenversicherung", "green"],
              ["Haftpflicht", "red"],
              ["Haushalt", "lilac"],
            ].map(([s, t], k) => (
              <T block f={k * 0.7} key={s} className="flex items-center justify-between py-0.5">
                <span className="flex gap-1">
                  <Badge tone={t as BadgeTone}>{s}</Badge> <Badge>Versicherer {"ABC"[k]}</Badge>
                </span>
                <LilacButton icon={FileText} className="px-1! py-px! text-[6px]!">
                  Erstellen
                </LilacButton>
              </T>
            ))}
          </div>
          <Table cols="1fr 1fr 0.8fr 1fr" head={["Name", "Nummer", "Status", "Sparte"]} rows={[["Keine Einträge", "", "", ""]]} />
        </Dossier>
      </Scene>

      <Scene i={4}>
        <Dossier tab="Analysen" crumb="Analysen">
          <Table
            cols="1.3fr 1fr 1.3fr"
            tools={<TableTools left={<LinkChip icon={Check}>{C}</LinkChip>} />}
            head={["Erstellt am", "Status", <><Crown key="c" className="h-2 w-2" /> Berater</>]}
            rows={[
              ["Montag, 04.01.2027", <T key="a"><Badge tone="green">Aktiv</Badge></T>, "sara@finpath.ch"],
              ["Mittwoch, 02.12.2026", <Badge key="b">Signiert</Badge>, "sara@finpath.ch"],
              ["Freitag, 04.07.2025", <Badge key="c" tone="lilac">Abgeschlossen</Badge>, "nina@finpath.ch"],
            ]}
          />
        </Dossier>
      </Scene>
    </>
  );
}

/* -------------------------------- Beratungen ------------------------------ */

function ConsultationsFlow() {
  return (
    <>
      <Scene i={0}>
        <AppScreen active="Beratungen">
          <PageTitle title="Beratungen" />
          <Table
            cols="1.1fr 0.9fr 1fr 1fr 0.9fr 0.9fr"
            tools={<TableTools />}
            head={["Kunde", "Erstellt am", "Geplant um", "Analysestatus", "Berater", "Erinnerungskanal"]}
            rows={[
              [<Click key="l">{C}</Click>, "04.01.2027", "08.01.2027 09:30", <Badge key="s" tone="green">Aktiv</Badge>, "Sara Keller", "E-Mail"],
              ["Tim Weber", "29.12.2026", "12.01.2027 18:00", <Badge key="s">Signiert</Badge>, "Marco Rossi", "SMS"],
              ["Anna Muster", "21.12.2026", "14.01.2027 17:15", <Badge key="s" tone="lilac">Abgeschlossen</Badge>, "Nina Frei", "WhatsApp"],
            ]}
          />
        </AppScreen>
      </Scene>

      <Scene i={1}>
        <AppScreen active="Dashboard">
          <PageTitle title="Dashboard" />
          <div className="grid grid-cols-[1fr_1.5fr] gap-1.5">
            <Card title="Anstehende Interaktionen">
              {[
                ["8", "Januar", `${C} Beratung`, "09:30"],
                ["11", "Januar", "Julia Graf anrufen", "10:00"],
              ].map(([d, m, t, h], k) => (
                <T block f={k} key={t} className="border-b border-black/10 py-1 text-[6.5px]">
                  <p className="flex items-center gap-1">
                    <span className="text-[9px] leading-none">{d}</span>
                    <span className="truncate">{t}</span>
                  </p>
                  <p className="flex items-center gap-1 text-black/55">
                    {m} <Clock3 className="h-2 w-2" /> {h}
                    <Phone className="h-2 w-2" />
                    <span className="ml-auto text-[#2b8a3e]">✓</span>
                    <span className="text-[#e03131]">✕</span>
                  </p>
                </T>
              ))}
            </Card>
            <Card title="Meine Aufgaben">
              {[
                ["Gespräch", "Todo", "lilac", "08.01.2027"],
                ["Unterlagen Säule 3a", "Backlog", "gray", "15.01.2027"],
                ["Ablauf Police Hausrat", "Backlog", "gray", "01.06.2027"],
              ].map(([t, s, tone, d]) => (
                <p key={t} className="flex items-center gap-1 border-b border-black/10 py-1 text-[6.5px]">
                  <Check className="h-2 w-2 rounded-full border border-black/40" /> {t} <Badge tone={tone as BadgeTone}>{s}</Badge>
                  <span className="ml-auto text-black/55">{d}</span>
                </p>
              ))}
            </Card>
          </div>
        </AppScreen>
      </Scene>

      <Scene i={2}>
        <AppScreen set="analysis" active="Erwartungen">
          <PageTitle title="Erwartungen" />
          <div className="grid grid-cols-3 gap-1.5">
            {["Geld für Hobbies", "Höheres Einkommen", "Steuern optimieren", "Ruhestand versorgen", "Einkommen absichern", "Wohneigentum erwerben"].map((t, k) => (
              <div key={t} className="relative rounded-lg border border-black/10 p-1.5 text-center text-[6.5px]">
                <span className="mx-auto mb-1 block h-5 w-8 rounded bg-[linear-gradient(135deg,#f4f4f6,#e9e2c9)]" />
                {t}
                {[0, 2, 4].includes(k) ? (
                  <T f={k / 2} className="absolute top-1 right-1 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-finly-navy text-white">
                    <Check className="h-1.5 w-1.5" />
                  </T>
                ) : (
                  <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full border border-black/40" />
                )}
              </div>
            ))}
          </div>
          <p className="mt-1.5 flex justify-center">
            <span className="rounded-[3px] bg-[#e5b43f] px-2 py-0.5 text-[6.5px] font-semibold text-white">Ein wenig konkreter?</span>
          </p>
          <p className="absolute right-2.5 bottom-2.5">
            <NavyButton click>Next →</NavyButton>
          </p>
        </AppScreen>
      </Scene>

      <Scene i={3}>
        <AppScreen set="analysis" active="Personalien">
          <PageTitle title="Personalien" />
          <div className="mb-2 flex items-center gap-1 text-[6.5px]">
            {["Persona", "Stammdaten", "Erwerbstätigkeit"].map((s, k) => (
              <span key={s} className="flex flex-1 items-center gap-1">
                <span className={cn("flex h-3.5 w-3.5 items-center justify-center rounded-full border", k === 0 ? "border-finly-navy" : "border-black/30")}>
                  <User className="h-2 w-2" />
                </span>
                {s}
                {k < 2 && <span className="h-px flex-1 bg-black/30" />}
              </span>
            ))}
          </div>
          <p className="mb-1 text-[7px] font-semibold">Deine persönlichen Angaben</p>
          <div className="grid grid-cols-3 gap-1.5">
            <Field label="Vorname *">
              <T>Lea</T>
            </Field>
            <Field label="Nachname *">
              <T f={0.7}>Baumann</T>
            </Field>
            <Field label="Geburtsdatum">
              <T f={1.4}>12.03.1990</T>
            </Field>
          </div>
          <p className="mt-1.5 text-[7px] font-semibold">Zivilstand</p>
          <Field label="Zivilstand" select className="mt-1 w-24">
            <T f={2.1}>Verheiratet</T>
          </Field>
          <p className="mt-1.5 text-[7px]">Hast du Kinder?</p>
          <p className="mt-1 flex gap-1.5 text-[6.5px]">
            <T f={2.8} className="rounded-[3px] bg-[#5c4fc4] px-1.5 py-0.5 font-semibold text-white">Ja!</T>
            <span className="rounded-[3px] px-1.5 py-0.5 shadow">Nein!</span>
          </p>
          <p className="absolute right-2.5 bottom-2.5">
            <NavyButton>Next →</NavyButton>
          </p>
        </AppScreen>
      </Scene>

      <Scene i={4}>
        <AppScreen active="Analysen">
          <PageTitle title="Analysen" />
          <Table
            cols="1.2fr 1.3fr 1fr 1.2fr"
            tools={<TableTools view="Voreinstellung" />}
            head={["Kunde", "Erstellt am", "Status", <><Crown key="c" className="h-2 w-2" /> Berater</>]}
            rows={[
              [C, "Freitag, 08.01.2027", <T key="s"><Badge tone="lilac">Abgeschlossen</Badge></T>, "sara@finpath.ch"],
              ["Tim Weber", "Dienstag, 05.01.2027", <Badge key="s">Signiert</Badge>, "marco@finpath.ch"],
              ["Anna Muster", "Montag, 21.12.2026", <Badge key="s" tone="green">Aktiv</Badge>, "nina@finpath.ch"],
            ]}
          />
        </AppScreen>
      </Scene>
    </>
  );
}

/* -------------------------------- Dokumente ------------------------------- */

function DocumentsFlow() {
  return (
    <>
      <Scene i={0}>
        <Dossier tab="Dokumente" crumb="Dokumente">
          <Tabs items={["Dateien", "Dokumente"]} active="Dateien" gold className="mb-1.5 uppercase" />
          <Card>
            <p className="mb-1.5 flex justify-end gap-1 text-black/60">
              <Upload className="h-2.5 w-2.5" />
              <span className="rounded-[2px] bg-black/10 px-0.5">▦</span>
            </p>
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
              {["Antrag_3a.pdf", "Police_Hausrat.pdf", "Lohnausweis_2026.pdf", "Ausweis.pdf"].map((n, k) => (
                <T block f={k * 0.6} key={n} className="rounded-md border border-black/10 p-1.5 text-center text-[6px]">
                  <File className="mx-auto mb-0.5 h-4 w-4 text-[#e03131]" strokeWidth={1.5} />
                  <span className="block truncate">{n}</span>
                </T>
              ))}
            </div>
          </Card>
          <Click className="absolute top-[52px] left-[58px] block h-3 w-3" />
        </Dossier>
      </Scene>

      <Scene i={1}>
        <Dossier tab="Dokumente" crumb="Dokumente">
          <Tabs items={["Dateien", "Dokumente"]} active="Dokumente" gold className="mb-1.5 uppercase" />
          <Table
            cols="1.6fr 0.8fr 1.2fr"
            tools={<TableTools view="Voreinstellung" />}
            head={["Name", "Typ", "Vorlage"]}
            rows={[
              ["lea baumann - mandate", "PDF", "Maklermandat"],
              ["lea baumann - vag45", "PDF", "Informationspflicht Art. 45 VAG"],
              ["lea baumann - power_of_attorney", "PDF", "Vollmacht"],
            ].map((r, k) => r.map((c, n) => (n === 0 ? <T key={n} f={k * 0.7}>{c}</T> : c)))}
          />
        </Dossier>
      </Scene>

      <Scene i={2}>
        <Dossier tab="Produkte" crumb="Antrag">
          <p className="mb-1.5 flex items-center gap-1 text-[6.5px]">
            <Badge>Eingereicht</Badge> <ChevronDown className="h-2 w-2" />
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            <Card title="Entschädigung">
              <KV k="Art">
                <Badge>Provision</Badge>
              </KV>
              <KV k="Anteilshaber">
                <Avatar i="S" />
              </KV>
            </Card>
            <Card title="Dokument">
              <T>
                <LinkChip icon={FileText}>Antrag_Saeule3a_Lea_Baumann.pdf</LinkChip>
              </T>
              <p className="mt-1.5 flex justify-center">
                <LilacButton icon={Upload} click>
                  Neue Datei hochladen
                </LilacButton>
              </p>
            </Card>
          </div>
        </Dossier>
      </Scene>

      <Scene i={3}>
        <AppScreen active="Kunden">
          <PageTitle title="Kunden" />
          <div className="absolute inset-0 z-10 flex items-start justify-center bg-black/35 pt-5">
            <div className="w-[min(270px,94%)] overflow-hidden rounded-md bg-white shadow-xl">
              <p className="flex items-center gap-1 border-b border-black/10 px-2 py-1.5 text-[8px]">
                <Search className="h-2.5 w-2.5 text-black/50" /> <T>Kündigung Hausrat</T>
              </p>
              <div className="px-2 py-1 text-[6.5px]">
                <p className="mt-0.5 text-[5px] font-semibold text-black/50 uppercase">Datei</p>
                {[
                  ["Kuendigung_Hausrat_Baumann_Lea.pdf", C],
                  ["Kuendigung_Hausrat_Weber_Tim.pdf", "Tim Weber"],
                  ["Hausrat_Police_Baumann_Lea.pdf", C],
                  ["Kuendigung_Hausrat_Graf_Julia.pdf", "Julia Graf"],
                ].map(([t, c], k) => (
                  <T block f={1 + k * 0.5} key={t}>
                    <p className={cn("relative mt-0.5 flex items-center gap-1 rounded px-1 py-1", k === 0 && "bg-finly-lilac/70")}>
                      <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-black/5">
                        <File className="h-2 w-2" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[7px]">{t}</span>
                        <span className="block truncate text-black/50">{c}</span>
                      </span>
                      <Badge className="ml-auto">Datei</Badge>
                      {k === 0 && <NextClick />}
                    </p>
                  </T>
                ))}
              </div>
              <p className="flex justify-between border-t border-black/10 bg-black/[0.03] px-2 py-1 text-[5.5px] text-black/55">
                <span>↑ ↓ navigieren · ↵ öffnen · esc schliessen</span>
                <span>4 Ergebnisse</span>
              </p>
            </div>
          </div>
        </AppScreen>
      </Scene>

      <Scene i={4}>
        <Dossier tab="Dokumente" crumb="Dokumente">
          <Tabs items={["Dateien", "Dokumente"]} active="Dateien" gold className="mb-1.5 uppercase" />
          <Drawer className="w-[86%] sm:w-[64%]">
            <p className="mb-1 flex items-center justify-between text-[8px] font-semibold">
              Kuendigung_Hausrat_Baumann_Lea.pdf
              <X className="h-2.5 w-2.5 rounded border border-finly-navy text-finly-navy" />
            </p>
            <div className="grid grid-cols-[1.1fr_1fr] gap-2">
              <div className="bg-black/5 p-1.5">
                <T block className="space-y-[3px] bg-white p-1.5 text-[4.5px] leading-tight shadow-sm">
                  <span className="block">Lea Baumann<br />Musterweg 5<br />8000 Zürich</span>
                  <span className="block pl-[55%]">Versicherer A<br />Postfach<br />8000 Zürich</span>
                  <span className="block font-semibold">Kündigung Police-Nr. 12.345.678</span>
                  <span className="block">Sehr geehrte Damen und Herren</span>
                  <span className="block">Ich kündige die genannte Police per 31.12.2026.</span>
                  <span className="block h-px bg-black/20" />
                  <span className="block h-px w-3/4 bg-black/20" />
                  <span className="block">Freundliche Grüsse</span>
                </T>
                <p className="mt-1 flex justify-center gap-1 text-black/50">
                  <span className="rounded bg-black/10 px-1 text-[6px]">−</span>
                  <span className="rounded bg-black/10 px-1 text-[6px]">↺</span>
                  <span className="rounded px-1 text-[6px]">+</span>
                </p>
              </div>
              <div className="text-[6.5px]">
                <Field label="Tags" select>
                  <T f={1.5}>
                    <Badge tone="lilac">Kündigung</Badge>
                  </T>
                </Field>
                <p className="mt-1.5 flex gap-1">
                  <LilacButton icon={Share2}>Teilen</LilacButton>
                  <LilacButton icon={Download}>Herunterladen</LilacButton>
                </p>
                <p className="mt-1.5 mb-0.5 font-semibold">Details</p>
                {[
                  ["Typ", "application/pdf"],
                  ["Grösse", "164 kB"],
                  ["Pfad", <LinkChip key="p" icon={User}>{C}</LinkChip>],
                  ["Erstellt am", "15.12.2026"],
                ].map(([k, v]) => (
                  <p key={k as string} className="flex justify-between py-[2px]">
                    <span>{k}</span>
                    <span>{v}</span>
                  </p>
                ))}
              </div>
            </div>
          </Drawer>
        </Dossier>
      </Scene>

      <Scene i={5}>
        <Dossier tab="Dokumente" crumb="Dokumente">
          <Tabs items={["Dateien", "Dokumente"]} active="Dokumente" gold className="mb-1.5 uppercase" />
          <Table
            cols="1.6fr 0.8fr 1.2fr"
            tools={<TableTools view="Voreinstellung" />}
            head={["Name", "Typ", "Vorlage"]}
            rows={
              <>
                <T block>
                  <TableRow cols="1.6fr 0.8fr 1.2fr" cells={["lea baumann - mandate", "PDF", "Maklermandat"]} className="bg-finly-lilac" />
                </T>
                <TableRow cols="1.6fr 0.8fr 1.2fr" cells={["lea baumann - vag45", "PDF", "Informationspflicht Art. 45 VAG"]} />
              </>
            }
          />
        </Dossier>
      </Scene>
    </>
  );
}

/* ---------------------------- Anträge & Policen --------------------------- */

const sparte: Record<string, BadgeTone> = { Leben: "pink", Krankenversicherung: "green", Auto: "teal", Haushalt: "lilac", Rechtsschutz: "lilac" };

function ApplicationsTable({ first }: { first: ReactNode[] }) {
  return (
    <AppScreen active="Verwaltung" sub="Anträge">
      <PageTitle title="Anträge" />
      <Table
        cols="1.1fr 0.9fr 0.5fr 1fr 0.9fr 1fr"
        tools={<TableTools />}
        head={["Nummer", "Status", "Version", "Sparte", "Anbieter", "Beginn"]}
        rows={[
          first,
          ["51'128'457", <Badge key="s" tone="green">Policiert</Badge>, "0", <Badge key="p" tone="pink">Leben</Badge>, <Badge key="a" tone="lilac">Versicherer B</Badge>, "01.12.2026"],
          ["MOT-8136", <Badge key="s" tone="green">Policiert</Badge>, "1", <Badge key="p" tone="teal">Auto</Badge>, <Badge key="a" tone="lime">Versicherer C</Badge>, "16.11.2026"],
        ]}
      />
    </AppScreen>
  );
}

function ApplicationDetail({ status, children }: { status: ReactNode; children?: ReactNode }) {
  return (
    <Dossier tab="Produkte" crumb="Antrag">
      <div className="-mt-1 mb-1.5 flex items-center gap-1 text-[6.5px]">
        {status}
        <span className="ml-auto">{children}</span>
      </div>
      <Card title="Aufgaben" className="mb-1.5">
        <LinkChip icon={SquareCheck} className="border-[#2b8a3e] text-[#2b8a3e]">
          AM: Leben / Versicherer A
        </LinkChip>
      </Card>
      <div className="grid grid-cols-[1fr_1fr_0.8fr] gap-1.5">
        <Card title="Allgemeine Vertragsdaten">
          <KV k="Sparte" className="grid-cols-[40px_1fr]!">
            <Badge tone="pink">Leben</Badge>
          </KV>
          <KV k="Nummer" className="grid-cols-[40px_1fr]!">
            4711-3A
          </KV>
          <KV k="Anbieter" className="grid-cols-[40px_1fr]!">
            <LinkChip icon={ShieldPlus}>Versicherer A</LinkChip>
          </KV>
        </Card>
        <Card title="Vertragsdetails">
          <KV k="Vertragsbeginn" className="grid-cols-[62px_1fr]!">
            01.02.2027
          </KV>
          <KV k="Nettoprämie p.a." className="grid-cols-[62px_1fr]!">
            7&apos;056
          </KV>
          <KV k="Bruttoprämie p.a." className="grid-cols-[62px_1fr]!">
            7&apos;056
          </KV>
        </Card>
        <Card title="Versionen">
          <div className="rounded bg-finly-lilac p-1 text-[6px]">
            <span className="rounded-full bg-white px-1">0</span>
            <p className="mt-0.5">08.01.2027</p>
            <p className="text-right text-[5px] font-semibold">AKTUELLSTE</p>
          </div>
        </Card>
      </div>
    </Dossier>
  );
}

function PolicyFlow() {
  return (
    <>
      <Scene i={0}>
        <ApplicationsTable
          first={[
            <Click key="n">4711-3A</Click>,
            <T key="s"><Badge>Eingereicht</Badge></T>,
            "0",
            <Badge key="p" tone="pink">Leben</Badge>,
            <Badge key="a" tone="grape">Versicherer A</Badge>,
            "01.02.2027",
          ]}
        />
      </Scene>

      <Scene i={1}>
        <ApplicationDetail status={<><Badge>Eingereicht</Badge> <ChevronDown className="h-2 w-2" /></>}>
          <NavyButton icon={ShieldPlus} click>
            Policieren
          </NavyButton>
        </ApplicationDetail>
      </Scene>

      <Scene i={2}>
        <div className="relative h-full">
          <ApplicationDetail status={<><Badge>Eingereicht</Badge> <ChevronDown className="h-2 w-2" /></>}>
            <NavyButton icon={ShieldPlus}>Policieren</NavyButton>
          </ApplicationDetail>
          <Modal title="Antrag policieren">
            <div className="space-y-1.5">
              <Field label="Policennummer">
                <T>4711-3A</T>
              </Field>
              <Field label="Vertragsbeginn">
                <T f={0.8}>01.02.2027</T>
              </Field>
              <Field label="Dokument">
                <T f={1.6}>Police_Saeule3a.pdf</T>
              </Field>
              <p className="flex justify-end">
                <NavyButton click>Policieren</NavyButton>
              </p>
            </div>
          </Modal>
        </div>
      </Scene>

      <Scene i={3}>
        <ApplicationDetail status={<><T><Badge tone="green">Policiert</Badge></T> <ChevronDown className="h-2 w-2" /></>} />
      </Scene>

      <Scene i={4}>
        <AppScreen active="Verwaltung" sub="Policen">
          <PageTitle title="Policen" />
          <Table
            cols="0.6fr 1.2fr 1.1fr 0.9fr 0.7fr 0.9fr"
            tools={<TableTools />}
            head={["Aktionen", "Name", "Prospekt", "Nummer", "Status", "Sparte"]}
            rows={[
              ["Säule 3a", "Hausrat", "Rechtsschutz"].map((n, k) => [
                <span key="a" className="flex gap-1">
                  <Pencil className="h-2 w-2" /> <Trash2 className="h-2 w-2 text-[#e03131]" />
                </span>,
                k === 0 ? <T key="n">{n}</T> : n,
                <LinkChip key="p">{k === 0 ? C : k === 1 ? "Tim Weber" : "Anna Muster"}</LinkChip>,
                ["4711-3A", "7529146", "G-1834"][k],
                <Badge key="s" tone="orange">Aktiv</Badge>,
                <Badge key="sp" tone={sparte[["Leben", "Haushalt", "Rechtsschutz"][k]]}>{["Leben", "Haushalt", "Rechtsschutz"][k]}</Badge>,
              ]),
            ][0]}
          />
        </AppScreen>
      </Scene>
    </>
  );
}

/* ------------------------------ Ausschreibungen --------------------------- */

function ProductsTabs({ active, children }: { active: string; children: ReactNode }) {
  return (
    <Dossier tab="Produkte" crumb="Produkte">
      <p className="text-[10px] font-bold">Versicherungen</p>
      <Tabs items={["Ausschreibungen", "Offerten", "Anträge", "Policen"]} active={active} className="mb-1.5" />
      {children}
    </Dossier>
  );
}

/** Stepper of the tender wizard: six steps as in the app. */
function TenderSteps({ at }: { at: number }) {
  const icons = [FileText, MessageSquare, Car, CreditCard, ChevronDown, Mail];
  return (
    <div className="mb-1.5 flex items-center">
      {icons.map((I, k) => (
        <span key={k} className="flex flex-1 items-center last:flex-none">
          <span
            className={cn(
              "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
              k < at ? "border-finly-navy bg-finly-navy text-white" : k === at ? "border-finly-navy text-finly-navy" : "border-black/30 text-black/45",
            )}
          >
            {k < at ? <Check className="h-2.5 w-2.5" /> : <I className="h-2 w-2" />}
          </span>
          {k < icons.length - 1 && <span className={cn("mx-1 h-px flex-1", k < at ? "bg-finly-navy" : "bg-black/20")} />}
        </span>
      ))}
    </div>
  );
}

function TenderWizard({ at, children }: { at: number; children: ReactNode }) {
  return (
    <Dossier tab="Produkte">
      <p className="mb-1 text-[8.5px] font-semibold">Neue Ausschreibung</p>
      <TenderSteps at={at} />
      <Card>{children}</Card>
    </Dossier>
  );
}

const insurers = [
  ["Versicherer A", "offerten@versicherer-a.ch"],
  ["Versicherer B", "motor@versicherer-b.ch"],
  ["Versicherer C", "offerte@versicherer-c.ch"],
  ["Versicherer D", "info@versicherer-d.ch"],
  ["Versicherer E", "info@versicherer-e.ch"],
  ["Versicherer F", "info@versicherer-f.ch"],
];

function TenderFlow() {
  const offers = [
    ["Versicherer A", "CHF 412.40"],
    ["Versicherer B", "CHF 398.10"],
    ["Versicherer C", "CHF 455.00"],
  ];
  return (
    <>
      {/* 0. New tender: pick the line of business */}
      <Scene i={0}>
        <Dossier tab="Produkte">
          <p className="mb-1.5 text-[8.5px] font-semibold">Neue Ausschreibung</p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              [Car, "Auto"],
              [Home, "Haus"],
              [Shield, "Haftpflicht"],
              [Scale, "Rechtsschutz"],
              [Plane, "Reise"],
              [PawPrint, "Tier"],
              [Heart, "Gesundheit"],
            ].map(([I, t], k) => {
              const Icon = I as typeof Car;
              return (
                <span
                  key={t as string}
                  className={cn(
                    "relative flex flex-col items-center gap-0.5 rounded-md border py-2 text-[7px]",
                    k === 0 ? "border-finly-navy bg-white text-finly-navy" : "border-transparent bg-black/15 text-black/45",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t as string}
                  {k === 0 && <NextClick />}
                </span>
              );
            })}
          </div>
        </Dossier>
      </Scene>

      {/* 1. Contract data, filled from the customer and the vehicle */}
      <Scene i={1}>
        <TenderWizard at={0}>
          <p className="mb-1.5 rounded-[3px] bg-finly-lilac/70 px-1.5 py-1 text-[6px]">
            <b>Wähle ein Fahrzeug aus</b> · Die Ausschreibung wird mit den bestehenden Daten ausgefüllt.
            <Field label="Fahrzeug auswählen *" select className="mt-1">
              <T>VW Golf 1.5 TSI</T>
            </Field>
          </p>
          <p className="mb-1 text-[8px] font-semibold">Allgemeine Vertragsdaten</p>
          <div className="grid grid-cols-[2fr_0.6fr_0.7fr_1.3fr] gap-1">
            <Field label="Strasse *"><T f={0.5}>Seestrasse</T></Field>
            <Field label="Nr. *"><T f={0.5}>12</T></Field>
            <Field label="PLZ *"><T f={0.5}>8002</T></Field>
            <Field label="Ort *"><T f={0.5}>Zürich</T></Field>
          </div>
          <div className="mt-1 grid grid-cols-3 gap-1">
            <Field label="Beginn"><T f={1.2}>01.04.2027</T></Field>
            <Field label="Laufzeit" select><T f={1.6}>3 Jahre</T></Field>
            <Field label="Ablauf"><T f={1.8}>01.04.2030</T></Field>
            <Field label="Sprache" select><T f={2.2}>Deutsch</T></Field>
            <Field label="Zahlungsweise" select><T f={2.5}>Jährlich</T></Field>
          </div>
          <p className="mt-1.5 flex justify-end">
            <NavyButton click>Weiter →</NavyButton>
          </p>
        </TenderWizard>
      </Scene>

      {/* 2. Coverage */}
      <Scene i={2}>
        <TenderWizard at={3}>
          <p className="mb-1 text-[8px] font-semibold">Deckungswunsch</p>
          <p className="flex items-center gap-1.5 text-[6.5px]">
            Deckung
            <span className="relative h-1 w-16 rounded-full bg-black/15">
              <span className="absolute -top-[2px] left-1/2 h-2 w-2 rounded-full bg-finly-gold" />
            </span>
            Preis
          </p>
          <p className="mt-1 flex gap-2 text-[6.5px]">
            {["Keine Kasko", "Teilkasko", "Vollkasko"].map((t) => (
              <span key={t} className="flex items-center gap-0.5">
                <span className={cn("h-2 w-2 rounded-full border border-finly-navy", t === "Teilkasko" && "border-[3px]")} />
                {t}
              </span>
            ))}
          </p>
          <p className="mt-1 flex gap-2 text-[6.5px]">
            <span className="flex items-center gap-0.5">
              <span className="h-2 w-3.5 rounded-full bg-finly-navy" /> Grobfahrlässigkeit
            </span>
            <span className="flex items-center gap-0.5">
              <span className="h-2 w-3.5 rounded-full bg-black/15" /> Bonusschutz
            </span>
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-1">
            <Field label="Selbstbehalt" select><T f={0.6}>CHF 500</T></Field>
            <Field label="Selbstbehalt unter 25" select>CHF 1&apos;000</Field>
          </div>
          <p className="mt-1.5 mb-0.5 text-[7px] font-semibold">Erweiterungen</p>
          <div className="grid grid-cols-2 gap-x-2 text-[6.5px]">
            {["Assistance · Europa", "Parkschaden", "Glasbruch Plus", "Persönliche Effekte"].map((t, k) => (
              <T key={t} f={1 + k * 0.4} className="flex items-center gap-0.5 py-[2px]">
                <Check className="h-2 w-2 text-finly-navy" /> {t}
              </T>
            ))}
          </div>
          <p className="mt-1 flex justify-end">
            <NavyButton click>Weiter →</NavyButton>
          </p>
        </TenderWizard>
      </Scene>

      {/* 3. Choose the insurers */}
      <Scene i={3}>
        <TenderWizard at={4}>
          <p className="mb-1 text-[8px] font-semibold">Auswahl Gesellschaften</p>
          <div className="grid grid-cols-3 gap-1">
            {insurers.map(([n, m], k) => {
              const card = (
                <span className="block rounded-[4px] border border-finly-navy/60 px-1 py-1.5 text-center">
                  <span className="block text-[7.5px]">{n}</span>
                  <span className="block truncate text-[5px] text-black/50">{m}</span>
                </span>
              );
              return k < 3 ? (
                <T key={n} f={0.5 + k * 0.5} className="block rounded-[4px] bg-finly-lilac">
                  {card}
                </T>
              ) : (
                <span key={n}>{card}</span>
              );
            })}
          </div>
          <p className="mt-1.5 flex items-center justify-between gap-1 border-t border-black/10 pt-1 text-[6px]">
            <span>
              <b>Automatische Auslesung von Offerten</b> · hochgeladene Offerten liest die KI aus (Fahrzeug)
            </span>
            <T f={2.2} className="h-2 w-3.5 shrink-0 rounded-full bg-finly-navy" />
          </p>
          <p className="mt-1 flex justify-end">
            <NavyButton click>Weiter →</NavyButton>
          </p>
        </TenderWizard>
      </Scene>

      {/* 4. Send: deadline, documents, notes */}
      <Scene i={4}>
        <TenderWizard at={5}>
          <p className="mb-1 text-[8px] font-semibold">Versand</p>
          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <p className="text-[6.5px]">Frist für Offerierung</p>
              <Field label="Datum" className="mt-0.5 w-20"><T>15.03.2027</T></Field>
              <p className="mt-1 text-[6.5px] font-semibold">Dokumente</p>
              <span className="mt-0.5 block rounded-[3px] border border-dashed border-black/30 p-1 text-[5.5px] text-black/55">
                <T f={0.8} className="flex items-center gap-0.5 text-black/80">
                  <FileText className="h-2 w-2" /> Fahrzeugausweis.pdf
                </T>
                <T f={1.2} className="flex items-center gap-0.5 text-black/80">
                  <FileText className="h-2 w-2" /> Police-bisher.pdf
                </T>
              </span>
            </div>
            <div>
              <p className="text-[6.5px] font-semibold">Anmerkungen</p>
              <Field label="Anmerkungen für alle Anbieter" className="mt-0.5">
                <T f={1.6}>Bitte mit Bonusschutz offerieren.</T>
              </Field>
            </div>
          </div>
          <p className="mt-1.5 flex justify-end">
            <NavyButton click>Erstellen ✓</NavyButton>
          </p>
          <Toast f={2.4}>Ausschreibung an 3 Anbieter gesendet</Toast>
        </TenderWizard>
      </Scene>

      {/* 5. What the insurer receives */}
      <Scene i={5}>
        <div className="flex h-full min-h-[300px] flex-col bg-[#eef0f8] p-2">
          <p className="mb-1 flex items-center gap-1 text-[7px] text-black/60">
            <Mail className="h-2.5 w-2.5" /> Posteingang Versicherer A
          </p>
          <div className="mx-auto w-full max-w-[290px] rounded-lg bg-[#f3f4f6] p-3 text-[6.5px] text-[#334155] shadow">
            <p className="mb-1.5 text-center text-[9px] font-semibold text-black">Einladung: Offerte einreichen</p>
            <p>Guten Tag,</p>
            <p className="mt-1">
              Sie wurden von einem Finanzberater eingeladen, eine <b>Versicherungsofferte</b> über <b>Finly</b> einzureichen.
            </p>
            <p className="mt-1">
              Die Anfrage betrifft <b>{C}</b> und das Fahrzeug <b>VW Golf 1.5 TSI</b>.
            </p>
            <p className="relative mt-1.5 w-fit font-semibold text-finly-navy underline">
              Jetzt Offerte hochladen →
              <NextClick />
            </p>
            <p className="mt-1.5 text-[5.5px] text-black/45">Automatisch im Auftrag des Beraters versendet.</p>
          </div>
        </div>
      </Scene>

      {/* 6. Insurer portal: details, upload, comments */}
      <Scene i={6}>
        <div className="flex h-full min-h-[300px] flex-col bg-[#f4f5fb]">
          <p className="bg-finly-navy px-2 py-1 text-[9px] font-semibold text-white">Finly</p>
          <div className="space-y-1.5 p-2">
            <Card>
              <p className="text-[9px] font-semibold">Offertenanfrage</p>
              <p className="mt-0.5 text-[6.5px]">
                <b>Anbieter:</b> <Badge tone="lilac">Versicherer A</Badge> · <b>Status:</b> <Badge>Offen</Badge>
              </p>
              <p className="text-[6.5px]">
                <b>Notizen:</b> Bitte mit Bonusschutz offerieren.
              </p>
            </Card>
            <Card>
              <p className="flex items-center gap-1 text-[8px] font-semibold">
                Ausschreibungsdetails <Badge tone="teal">Auto</Badge>
              </p>
              <div className="mt-0.5 grid grid-cols-3 gap-x-1 text-[6px]">
                <span><b>Versicherungsnehmerin:</b> {C}</span>
                <span><b>Beginn:</b> 01.04.2027</span>
                <span><b>Offertenfrist:</b> 15.03.2027</span>
                <span><b>Kasko:</b> Teilkasko</span>
                <span><b>Selbstbehalt:</b> CHF 500</span>
                <span><b>Fahrzeug:</b> VW Golf 1.5 TSI</span>
              </div>
            </Card>
            <Card>
              <p className="text-[8px] font-semibold">Offerte hochladen</p>
              <Field label="Wähle die Offerte zum Hochladen" className="mt-1">
                <T>Offerte-Versicherer-A.pdf</T>
              </Field>
              <p className="mt-1">
                <NavyButton click className="w-full justify-center">
                  Hochladen
                </NavyButton>
              </p>
            </Card>
            <Card>
              <p className="text-[8px] font-semibold">Kommentare</p>
              <p className="mt-0.5 rounded-[3px] border border-black/15 px-1 py-0.5 text-[6px]">
                <T f={1.4}>Bonusschutz ist in der Offerte enthalten.</T>
              </p>
            </Card>
          </div>
        </div>
      </Scene>

      {/* 7. Offers come back: accept the best one */}
      <Scene i={7}>
        <ProductsTabs active="Offerten">
          <Table
            cols="0.3fr 1.1fr 0.9fr 0.8fr 0.9fr 0.9fr"
            tools={<TableTools />}
            head={["", "Anbieter", "Sparte", "Status", "Prämie", "Ersteller"]}
            rows={offers.map(([a, p], k) => [
              k === 1 ? (
                <T key="c" className="flex h-2 w-2 items-center justify-center rounded-[2px] bg-finly-navy text-white">
                  <Check className="h-1.5 w-1.5" />
                </T>
              ) : (
                <span key="c" className="block h-2 w-2 rounded-[2px] border border-black/40" />
              ),
              a,
              <Badge key="s" tone="teal">Auto</Badge>,
              k === 1 ? <T key="st" f={0.8}><Badge tone="green">Angenommen</Badge></T> : <Badge key="st">Offen</Badge>,
              p,
              "sara@finpath.ch",
            ])}
          />
          <p className="mt-1.5 flex justify-end">
            <NavyButton click>Antrag erstellen</NavyButton>
          </p>
        </ProductsTabs>
      </Scene>

      {/* 8. Application from the accepted offer */}
      <Scene i={8}>
        <ProductsTabs active="Anträge">
          <Table
            cols="1fr 0.9fr 0.9fr 1fr 0.9fr"
            tools={<TableTools />}
            head={["Nummer", "Status", "Sparte", "Anbieter", "Beginn"]}
            rows={[
              [
                <T key="n">neu</T>,
                <T key="s" f={0.6}><Badge>Offen</Badge></T>,
                <Badge key="p" tone="teal">Auto</Badge>,
                <Badge key="a" tone="grape">Versicherer B</Badge>,
                "01.04.2027",
              ],
            ]}
          />
          <Toast f={1.6}>Antrag aus Offerte erstellt</Toast>
        </ProductsTabs>
      </Scene>
    </>
  );
}

/* --------------------------- Provisionen & Courtagen ---------------------- */

function InvoicesTable({ menu, rows }: { menu?: ReactNode; rows?: ReactNode[][] }) {
  return (
    <AppScreen active="Einnahmen" sub="Rechnungen">
      <PageTitle title="Rechnungen" />
      <div className="relative">
        <Table
          cols="0.9fr 1.6fr 1fr 0.9fr"
          tools={
            <TableTools
              view="Cleane Ansicht"
              left={
                <span className="text-[6px] text-black/50 italic">
                  Tabelle vorgefiltert nach <Badge tone="lilac" plain>sara@finpath.ch (Ersteller oder Anteilseigner)</Badge>
                </span>
              }
            />
          }
          head={["Aktionen", "Name", "Tags", "Status"]}
          rows={
            rows ?? [
              [
                <span key="a" className="relative flex gap-1">
                  <Pencil className="h-2 w-2" /> <Click><UserPlus className="h-2 w-2 text-[#862e9c]" /></Click> <Trash2 className="h-2 w-2 text-[#e03131]" />
                </span>,
                `${C} - 4711-3A`,
                <span key="t" className="flex gap-0.5">
                  <Badge tone="pink" plain>EL</Badge> <Badge tone="lime" plain>Versicherer A</Badge>
                </span>,
                <Badge key="s" tone="lilac">Entwurf</Badge>,
              ],
              [<ActionIcons key="a" />, "Tim Weber - 7529146", <Badge key="t" tone="teal" plain>VV</Badge>, <Badge key="s" tone="green">Bezahlt</Badge>],
              [<ActionIcons key="a" />, "Abonnement Anna Muster", <Badge key="t" plain>Honorar</Badge>, <Badge key="s" tone="green">Bezahlt</Badge>],
            ]
          }
        />
        {menu}
      </div>
    </AppScreen>
  );
}

function ActionIcons() {
  return (
    <span className="flex gap-1">
      <Pencil className="h-2 w-2" /> <UserPlus className="h-2 w-2 text-[#862e9c]" /> <Trash2 className="h-2 w-2 text-[#e03131]" />
    </span>
  );
}

function ShareholderModal({ role, who, pct }: { role: string; who: string; pct: string }) {
  return (
    <Modal title="Anteilshaber hinzufügen">
      <div className="space-y-1.5">
        <Field label={role} select>
          <T className="inline-flex items-center gap-1">
            <Avatar i={who[0]} className="h-3 w-3" /> {who}
          </T>
        </Field>
        <Field label="Prozentualer Anteil % (max. 100.00%)">
          <span className="flex justify-between">
            <T f={1}>{pct}</T>
            <span className="rounded-[2px] bg-black/10 px-0.5 text-[6px]">% CHF</span>
          </span>
        </Field>
        <p className="flex items-center justify-end gap-2 text-[7px]">
          Abbrechen <NavyButton click>Hinzufügen</NavyButton>
        </p>
      </div>
    </Modal>
  );
}

function CommissionFlow() {
  return (
    <>
      <Scene i={0}>
        <InvoicesTable
          menu={
            <Menu
              className="top-[58px] left-[22px]"
              pick={6}
              items={["Begleitperson", "Experte", "Manager", "Tippgeber", "Quelle", "Telefonist", "Berater"]}
            />
          }
        />
      </Scene>

      <Scene i={1}>
        <div className="relative h-full">
          <InvoicesTable />
          <ShareholderModal role="Berater" who="Sara Keller" pct="50.0000" />
        </div>
      </Scene>

      <Scene i={2}>
        <div className="relative h-full">
          <InvoicesTable />
          <ShareholderModal role="Tippgeber" who="Marco Rossi" pct="10.0000" />
        </div>
      </Scene>

      <Scene i={3}>
        <AppScreen active="Einnahmen" sub="Rechnungen">
          <PageTitle title="Rechnungen" />
          <div className="rounded-xl bg-white shadow-[0_1px_8px_rgba(0,0,0,0.1)]">
            <TableRow cols="0.9fr 1.6fr 1fr 0.9fr" cells={[<ActionIcons key="a" />, `${C} - 4711-3A`, <Badge key="t" tone="pink" plain>EL</Badge>, <Badge key="s" tone="lilac">Entwurf</Badge>]} />
            <div className="grid grid-cols-[1fr_1fr] gap-2 bg-[#e6e7f5] p-2 text-[6.5px]">
              <div>
                <p className="mb-1 text-[7.5px] font-semibold">Detailansicht</p>
                <KV k="Anzahl der Anteilshaber">2</KV>
                <KV k="Kunde">
                  <LinkChip>{C}</LinkChip>
                </KV>
                <KV k="Antrag">4711-3A</KV>
              </div>
              <div>
                <p className="mb-1 text-[7.5px] font-semibold">Anteilverteilung</p>
                <div className="flex items-center gap-2">
                  <T>
                    <span
                      className="block h-12 w-12 rounded-full"
                      style={{ background: "conic-gradient(#5c7cfa 0 50%, #f0a35e 50% 60%, #f06595 60% 70%, #a5a9d6 70% 100%)", mask: "radial-gradient(circle, transparent 42%, #000 43%)" }}
                    />
                  </T>
                  <ul className="space-y-0.5 text-[5.5px]">
                    {[
                      ["#5c7cfa", "Sara Keller (Berater): 50.00%"],
                      ["#f0a35e", "Marco Rossi (Tippgeber): 10.00%"],
                      ["#f06595", "Stornoreserve: 10.00%"],
                      ["#a5a9d6", "Restanteil: 30.00%"],
                    ].map(([c, l], k) => (
                      <T block f={0.6 + k * 0.5} key={l} className="flex items-center gap-0.5">
                        <span className="h-1.5 w-2.5" style={{ background: c }} /> {l}
                      </T>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </AppScreen>
      </Scene>

      <RevenueScenes />
    </>
  );
}

/* ---------------------------- Einnahmen / Rechnungen ---------------------- */

function InvoiceFlow() {
  const row = (status: ReactNode, extra: ReactNode[]) => (
    <AppScreen active="Einnahmen" sub="Rechnungen">
      <PageTitle title="Rechnungen" />
      <Table
        cols="1.5fr 0.9fr 1fr 1fr 0.8fr 0.9fr"
        tools={<TableTools view="Cleane Ansicht" />}
        head={["Name", "Status", "Eingereicht am", "Bezahlt am", "Durchlaufzeit", "Wert"]}
        rows={[
          [`${C} - 4711-3A`, status, ...extra],
          ["Tim Weber - 7529146", <Badge key="s" tone="green">Bezahlt</Badge>, "05.11.2026", "02.12.2026", "27.0 T", "CHF 1'250"],
          ["Abonnement Anna Muster", <Badge key="s" tone="green">Bezahlt</Badge>, "01.12.2026", "04.12.2026", "3.0 T", "CHF 288"],
        ]}
      />
    </AppScreen>
  );
  return (
    <>
      <Scene i={0}>
        <Dossier tab="Produkte" crumb="Antrag">
          <div className="grid grid-cols-2 gap-1.5">
            <Card title="Entschädigung">
              <KV k="Art">
                <Badge>Provision</Badge>
              </KV>
              <KV k="Anteilshaber">
                <span className="flex items-center gap-0.5">
                  <Avatar i="S" /> <UserPlus className="h-2.5 w-2.5 text-[#862e9c]" />
                </span>
              </KV>
              <KV k="Rechnungen">
                <span className="text-finly-navy">Alle Rechnungen</span>
              </KV>
              <p className="mt-1 flex justify-center">
                <LilacButton click>Neue Rechnung erstellen</LilacButton>
              </p>
            </Card>
            <Card title="Dokument">
              <LinkChip icon={FileText}>Antrag_Saeule3a_Lea_Baumann.pdf</LinkChip>
            </Card>
          </div>
        </Dossier>
      </Scene>
      <Scene i={1}>{row(<T><Badge tone="lilac">Entwurf</Badge></T>, ["", "", "", <T key="w" f={1}>CHF 2&apos;980</T>])}</Scene>
      <Scene i={2}>{row(<T><Badge tone="orange">Eingereicht</Badge></T>, [<T key="e" f={0.8}>08.01.2027</T>, "", "", "CHF 2'980"])}</Scene>
      <Scene i={3}>{row(<T><Badge tone="teal">Akzeptiert</Badge></T>, ["08.01.2027", "", "", "CHF 2'980"])}</Scene>
      <Scene i={4}>
        {row(<T><Badge tone="green">Bezahlt</Badge></T>, ["08.01.2027", <T key="b" f={0.8}>22.01.2027</T>, <T key="d" f={1.4}>14.0 T</T>, "CHF 2'980"])}
      </Scene>
    </>
  );
}

/* ---------------------------------- Teams --------------------------------- */

function TeamsTable({ count, members, plus }: { count: ReactNode; members: string[]; plus?: boolean }) {
  return (
    <AppScreen active="Teams">
      <PageTitle title="Teamübersicht" />
      <Table
        cols="0.9fr 1fr 0.9fr 0.8fr 0.6fr 1.1fr"
        tools={<TableTools />}
        head={["Aktionen", "Team Name", "Erstellt", "Mitglieder", "Unterteams", "Mitglieder"]}
        rows={[
          [
            <span key="a" className="flex gap-1">
              <Pencil className="h-2 w-2" /> <FolderPlus className="h-2 w-2 text-[#2b8a3e]" />
              {plus ? <Click><UserPlus className="h-2 w-2 text-[#862e9c]" /></Click> : <UserPlus className="h-2 w-2 text-[#862e9c]" />}
            </span>,
            <b key="n" className="font-semibold">Beratung</b>,
            "15.04.2025",
            count,
            "0",
            <span key="m" className="flex -space-x-1">
              {members.map((m) => (
                <Avatar key={m} i={m} className="bg-white" />
              ))}
            </span>,
          ],
          [<ActionIcons key="a" />, <b key="n" className="font-semibold">Innendienst</b>, "18.11.2026", "2", "0", <span key="m" className="flex -space-x-1"><Avatar i="L" /><Avatar i="P" /></span>],
        ]}
      />
    </AppScreen>
  );
}

function TeamsFlow() {
  return (
    <>
      <Scene i={0}>
        <TeamsTable count="3" members={["S", "M", "N"]} plus />
      </Scene>
      <Scene i={1}>
        <div className="relative h-full">
          <TeamsTable count="3" members={["S", "M", "N"]} />
          <Modal title="Mitglied hinzufügen">
            <div className="space-y-1.5">
              <span className="block rounded-[3px] bg-black/5 px-1.5 py-1 text-[7px] text-black/45">Beratung</span>
              <Field label="Mitglied *" select>
                <T>daniel@finpath.ch</T>
              </Field>
              <Field label="Rolle *" select>
                <T f={1}>Berater</T>
              </Field>
              <p className="flex items-center justify-end gap-2 text-[7px]">
                Abbrechen <NavyButton click>Hinzufügen</NavyButton>
              </p>
            </div>
          </Modal>
        </div>
      </Scene>
      <Scene i={2}>
        <TeamsTable count={<T>4</T>} members={["S", "M", "N", "D"]} />
      </Scene>
      <Scene i={3}>
        <AppScreen active="Aufgaben">
          <PageTitle title="Aufgaben" />
          <Tabs items={["Alle Aufgaben", "Persönliche Aufgaben", "Arbeitsbereich Aufgaben"]} active="Alle Aufgaben" className="mb-1.5" />
          <ViewToggle kanban />
          <div className="grid grid-cols-3 gap-1.5">
            <Lane lane="backlog">
              <TaskCard title="Ablauf Police Hausrat" text="Die Police läuft in sechs Monaten ab." who="M" date="01.06.2027" />
            </Lane>
            <Lane lane="todo">
              <T block>
                <TaskCard title="AM: Leben / Versicherer A" text="Ein neues Geschäft wird eingereicht." chip="Beratung-Team" date="11.01.2027" prio="Mittel" type="Statuscheck" />
              </T>
            </Lane>
            <Lane lane="doing">
              <TaskCard title="Gespräch" who="D" date="08.01.2027" prio="Hoch" />
            </Lane>
          </div>
        </AppScreen>
      </Scene>
      <Scene i={4}>
        <AppScreen active="Reporting" sub="Zeit-Tracking">
          <PageTitle title="Task-Zeitaufnahmen" />
          <Table
            cols="1.3fr 1.2fr 0.9fr 1fr 1fr"
            tools={<TableTools view="Voreinstellung" />}
            head={["Aufgabe", "Prospekt", "Aufgewendete Zeit", "Erstellt am", "Erstellt von"]}
            rows={[
              [<LinkChip key="a" icon={SquareCheck}>Pensionsplanung</LinkChip>, <LinkChip key="p">{C}</LinkChip>, "2 Stunden", "08.01.2027", "daniel@finpath.ch"],
              [<LinkChip key="a" icon={SquareCheck}>Gespräch</LinkChip>, <LinkChip key="p">Tim Weber</LinkChip>, "eine Stunde", "07.01.2027", "marco@finpath.ch"],
              [<LinkChip key="a" icon={SquareCheck}>Steuererklärung</LinkChip>, <LinkChip key="p">Anna Muster</LinkChip>, "30 Minuten", "06.01.2027", "sara@finpath.ch"],
            ]}
          />
          <p className="mt-1 text-center text-[7px]">
            Total: <b>3.5 Stunden</b>
          </p>
        </AppScreen>
      </Scene>
    </>
  );
}

/* ---------------------------------- Pages --------------------------------- */

function PagesScreen({ children, fav }: { children: ReactNode; fav?: boolean }) {
  return (
    <div className="flex h-full min-h-[300px] bg-white text-black">
      <aside className="w-[38%] shrink-0 bg-[#f7f7f7] p-2 text-[6.5px] shadow-[0_0_14px_rgba(122,122,122,0.22)] sm:w-[120px]">
        <p className="mb-1.5 flex items-center gap-1 text-[8.5px] font-medium">
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ece6fb] text-[6.5px] text-[#5f3dc4]">F</span> Finpath
        </p>
        <p className="mb-1.5 flex items-center gap-1 text-finly-navy">
          <Search className="h-3 w-3" /> Suchen
        </p>
        {[
          ["Favoriten", fav ? ["Onboarding Kunden"] : []],
          ["Meine Sammlungen", ["Marketing", "Mitarbeiter"]],
          ["Arbeitsbereich Sammlungen", ["Academy", "· Systeme", "· Onboarding Kunden", "· Beschriftungen"]],
        ].map(([h, items]) => (
          <div key={h as string} className="mb-1.5">
            <p className="flex justify-between border-b border-black/15 text-[5px] font-semibold text-black/60 uppercase">
              {h as string} <Plus className="h-2 w-2" />
            </p>
            {(items as string[]).map((it) => (
              <p key={it} className={cn("flex items-center gap-1 py-[2px]", it.startsWith("·") && "pl-2.5")}>
                <span className={cn("h-2 w-2 shrink-0 rounded-[2px]", it.startsWith("·") ? "bg-[#d0ebff]" : "bg-finly-lilac")} />
                <span className="truncate">{it.replace("· ", "")}</span>
                {it === "Onboarding Kunden" && h === "Favoriten" && <Star className="ml-auto h-2 w-2 fill-[#e5b43f] text-[#e5b43f]" />}
              </p>
            ))}
          </div>
        ))}
      </aside>
      <div className="relative min-w-0 flex-1 p-3 text-[7px]">{children}</div>
    </div>
  );
}

function PagesFlow() {
  return (
    <>
      <Scene i={0}>
        <PagesScreen>
          <p className="mb-1 text-[11px] font-semibold">👋 Onboarding Kunden</p>
          <p className="text-black/70">Diese Seite fasst zusammen, wie wir neue Kundinnen und Kunden begrüssen.</p>
          <p className="mt-2 text-[9px] font-semibold">✍️ Ablauf</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-3 text-black/70">
            <li>Erstgespräch planen</li>
            <li>Analyse starten</li>
            <li>Mandat unterschreiben lassen</li>
          </ul>
          <p className="mt-2 text-black/40">
            <T>/</T>
          </p>
        </PagesScreen>
      </Scene>
      <Scene i={1}>
        <PagesScreen>
          <p className="mb-1 text-[11px] font-semibold">👋 Onboarding Kunden</p>
          <p className="text-black/70">Diese Seite fasst zusammen, wie wir neue Kundinnen und Kunden begrüssen.</p>
          <p className="mt-2 text-black/40">/</p>
          <Menu className="top-[52px] left-3" pick={0} items={["Überschrift", "Aufzählung", "Checkliste", "Code-Block", "Zitat", "Bild"]} />
        </PagesScreen>
      </Scene>
      <Scene i={2}>
        <PagesScreen>
          <p className="mb-1 text-[11px] font-semibold">👋 Onboarding Kunden</p>
          <p className="text-black/70">Diese Seite fasst zusammen, wie wir neue Kundinnen und Kunden begrüssen.</p>
          <p className="mt-2 text-[9px] font-semibold">
            <T>📎 Unterlagen vom Kunden</T>
          </p>
          <ul className="mt-1 space-y-0.5 text-black/70">
            {["Ausweis", "Lohnausweis", "Bestehende Policen"].map((x, k) => (
              <T block f={1 + k * 0.6} key={x} className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-[2px] border border-black/40" /> {x}
              </T>
            ))}
          </ul>
        </PagesScreen>
      </Scene>
      <Scene i={3}>
        <PagesScreen fav>
          <p className="mb-1 flex items-center justify-between text-[11px] font-semibold">
            👋 Onboarding Kunden
            <T>
              <Star className="h-3 w-3 fill-[#e5b43f] text-[#e5b43f]" />
            </T>
          </p>
          <p className="text-black/70">Diese Seite fasst zusammen, wie wir neue Kundinnen und Kunden begrüssen.</p>
          <p className="mt-2 text-[9px] font-semibold">📎 Unterlagen vom Kunden</p>
          <ul className="mt-1 space-y-0.5 text-black/70">
            {["Ausweis", "Lohnausweis", "Bestehende Policen"].map((x) => (
              <li key={x} className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-[2px] border border-black/40" /> {x}
              </li>
            ))}
          </ul>
        </PagesScreen>
      </Scene>
      <Scene i={4}>
        <PagesScreen fav>
          <div className="absolute inset-0 z-10 flex items-start justify-center bg-black/35 pt-5">
            <div className="w-[88%] overflow-hidden rounded-md bg-white shadow-xl">
              <p className="flex items-center gap-1 border-b border-black/10 px-2 py-1.5 text-[8px]">
                <Search className="h-2.5 w-2.5" /> <T>Unterlagen</T>
              </p>
              <div className="px-2 py-1 text-[6.5px]">
                <p className="mt-1 text-[5px] font-semibold text-black/50 uppercase">Seite</p>
                <T block f={1} className="flex items-center gap-1 rounded bg-finly-lilac/70 px-1 py-1">
                  <FileText className="h-2.5 w-2.5" /> Onboarding Kunden <Badge tone="lilac" className="ml-auto">Seite</Badge>
                </T>
                <p className="mt-1 text-[5px] font-semibold text-black/50 uppercase">Aufgabe</p>
                <T block f={1.6} className="flex items-center gap-1 px-1 py-1">
                  <SquareCheck className="h-2.5 w-2.5" /> Unterlagen Säule 3a <Badge tone="green" className="ml-auto">Aufgabe</Badge>
                </T>
              </div>
            </div>
          </div>
        </PagesScreen>
      </Scene>
    </>
  );
}

/* --------------------------------- Reporting ------------------------------ */

function Kpi({ title, value, sub, icon: I, tone, f, rows }: { title: string; value: string; sub?: string; icon: typeof Bell; tone: string; f: number; rows?: [string, string][] }) {
  return (
    <T block f={f}>
      <Card className="h-full">
        <p className="flex items-center justify-between text-[6px] text-black/65">
          {title} <I className="h-2.5 w-2.5" style={{ color: tone }} />
        </p>
        <p className="text-[10px] font-bold">{value}</p>
        {sub && <p className="text-[5px] text-black/55">{sub}</p>}
        {rows && (
          <div className="mt-1 border-t border-black/10 pt-0.5">
            {rows.map(([a, b]) => (
              <p key={a} className="flex justify-between text-[5.5px] text-black/60">
                {a} <b className="font-semibold text-black/80">{b}</b>
              </p>
            ))}
          </div>
        )}
      </Card>
    </T>
  );
}

function ReportFilter() {
  return (
    <Card className="mb-1.5">
      <div className="flex flex-wrap items-end justify-between gap-1">
        <Field label="Benutzer filtern" select className="w-28">
          Alle Benutzer
        </Field>
        <span className="text-[6px]">
          <Field label="Zeitraum" className="w-32">
            1. Januar 2027 – 31. Dezember 2027
          </Field>
          <span className="mt-0.5 flex gap-0.5">
            {["Akt. Jahr", "Letztes Jahr", "Akt. Quartal", "Vorquartal"].map((c) => (
              <span key={c} className="rounded-full border border-finly-navy px-1 text-[5px] font-semibold text-finly-navy uppercase">
                {c}
              </span>
            ))}
          </span>
        </span>
      </div>
    </Card>
  );
}

function RevenueScreen({ tab, children }: { tab: string; children: ReactNode }) {
  return (
    <AppScreen active="Reporting" sub="Einnahmen">
      <PageTitle title="Reporting" />
      <ReportFilter />
      <Tabs items={["Übersicht", "Rechnungen", "Potenzial"]} active={tab} className="mb-1.5" />
      {children}
    </AppScreen>
  );
}

function ReportingKpis() {
  return (
    <RevenueScreen tab="Übersicht">
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        <Kpi f={0} title="Realisiertes Potenzial" value="CHF 96'400" icon={Star} tone="#862e9c" rows={[["Anzahl", "74"], ["Ø Abschlusszeit", "17 T"]]} />
        <Kpi f={0.6} title="Rechnungen bezahlt" value="CHF 81'200" sub="Schätzung: CHF 84'000" icon={Check} tone="#2b8a3e" rows={[["Anzahl", "66"], ["Ø Durchlaufzeit", "15 T"]]} />
        <Kpi f={1.2} title="Offene Pipeline" value="CHF 31'900" icon={Clock3} tone="#e5b43f" rows={[["Potenzial erwartet", "CHF 9'600"], ["Rechnungen offen", "CHF 22'300"]]} />
        <Kpi f={1.8} title="Überfällig / Storniert" value="CHF 3'150" icon={X} tone="#e03131" rows={[["Überfällig", "CHF 2'700"], ["Storniert", "CHF 450"]]} />
      </div>
    </RevenueScreen>
  );
}

const revHeights = [30, 12, 0, 45, 20, 8, 60, 25, 0, 38, 70, 15, 50, 22, 35, 80, 18, 42, 28, 55, 10, 64];

/** Payments chart; "kategorie" stacks by income type, otherwise by punctuality with the due line. */
function RevenueChart({ mode }: { mode: "eingang" | "kategorie" }) {
  const legend =
    mode === "eingang"
      ? [
          ["#69db7c", "Pünktlich"],
          ["#ffa94d", "Verspätet"],
          ["#74c0fc", "Vorzeitig"],
          ["#ced4da", "Ohne Fälligkeit"],
        ]
      : [
          ["#96f2d7", "Courtage"],
          ["#2f9e44", "Provision"],
          ["#3bc9db", "Honorar"],
          ["#82954b", "Abonnement"],
          ["#b45fd6", "Kommission"],
        ];
  return (
    <Card
      title="Zahlungseingang & Inkasso"
      right={
        <span className="flex rounded-[3px] bg-black/10 p-0.5 text-[5.5px] font-normal">
          {["Zahlungseingang", "Inkasso", "Nach Kategorie"].map((t) => (
            <span key={t} className={cn("px-1", (t === "Nach Kategorie") === (mode === "kategorie") && t !== "Inkasso" && "rounded-[2px] bg-white")}>
              {t}
            </span>
          ))}
        </span>
      }
    >
      <p className="mb-1 flex flex-wrap justify-center gap-1.5 text-[5.5px]">
        {legend.map(([c, l]) => (
          <span key={l} className="flex items-center gap-0.5">
            <span className="h-1.5 w-2.5" style={{ background: c }} /> {l}
          </span>
        ))}
        {mode === "eingang" && <span className="flex items-center gap-0.5">┄ Fällig (Soll)</span>}
      </p>
      <div className="relative flex h-[110px] items-end gap-[3px] border-b border-l border-black/20 px-1">
        {revHeights.map((h, k) => (
          <T block f={k * 0.1} key={k} className="flex h-full flex-1 flex-col justify-end">
            {mode === "kategorie" ? (
              <>
                <span className="block" style={{ height: `${h * 0.25}%`, background: "#96f2d7" }} />
                <span className="block" style={{ height: `${h * 0.6}%`, background: "#2f9e44" }} />
                <span className="block" style={{ height: `${h * 0.15}%`, background: k % 3 ? "#3bc9db" : "#82954b" }} />
              </>
            ) : (
              <span className="block" style={{ height: `${h}%`, background: ["#69db7c", "#74c0fc", "#69db7c", "#ffa94d"][k % 4] }} />
            )}
          </T>
        ))}
        {mode === "eingang" && (
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polyline
              fill="none"
              stroke="#0b1465"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
              points={revHeights.map((h, k) => `${(k + 0.5) * (100 / revHeights.length)},${100 - Math.min(95, h * 1.1)}`).join(" ")}
            />
          </svg>
        )}
      </div>
    </Card>
  );
}

function ReportingFlow() {
  const sparten = (
    <span className="mt-0.5 flex flex-wrap gap-0.5">
      <Badge tone="lilac">Haushalt</Badge>
      <Badge tone="lilac">Rechtsschutz</Badge>
      <Badge tone="orange">Reise</Badge>
      <Badge tone="teal">Auto</Badge>
      <Badge tone="red">Haftpflicht</Badge>
    </span>
  );
  const head = (
    <>
      <PageTitle title="FINMA Bericht" right={<Badge className="border border-black/30 bg-white!">Entwurf – nicht rechtsverbindlich</Badge>} />
      <p className="mb-1 text-[6.5px] text-black/60">Übersicht der meldepflichtigen Versicherungsverträge</p>
    </>
  );
  const toggle = (biz?: boolean) => (
    <Card className="mb-1.5 flex items-center gap-1.5 py-1.5">
      <span className="inline-flex rounded-[3px] bg-black/10 p-0.5 text-[6.5px]">
        <span className={cn("px-1", !biz && "rounded-[2px] bg-white")}>Privatpersonen</span>
        <span className={cn("px-1", biz && "rounded-[2px] bg-white")}>Unternehmen</span>
      </span>
      <span className="text-[5.5px] text-black/60">
        {biz ? "Kranken- und Schadenversicherungen für Unternehmen." : "Lebens-, Kranken- und Schadenversicherungen für Privatpersonen."}
      </span>
    </Card>
  );
  const prov = (title: string, rows: [string, string, string, ReactNode][]) => (
    <>
      <p className="mb-1 text-[6.5px] font-semibold text-black/60 uppercase">{title} — 01. Jan. 2027 – 31. Dez. 2027</p>
      {rows.map(([l, brutto, delta, badges], k) => (
        <T block f={k * 0.5} key={l} className={cn(k === 0 ? "mb-1.5 block" : "")}>
          <Card className={k === 0 ? "" : "mb-1"}>
            <p className="text-[6.5px] text-black/65">{l}</p>
            <div className="grid grid-cols-2 gap-1">
              <span>
                <span className="block text-[5px] text-black/55">Bruttoprovisionen</span>
                <b className="text-[9px]">{brutto}</b>
                <span className="block text-[5px] text-[#2b8a3e]">↗ {delta} vs. Vorperiode</span>
              </span>
              <span>
                <span className="block text-[5px] text-black/55">Nettoprovisionen</span>
                <b className="text-[9px]">{brutto}</b>
                <span className="block text-[5px] text-black/55">Pool-Abzug: CHF 0</span>
              </span>
            </div>
            {badges}
          </Card>
        </T>
      ))}
    </>
  );
  return (
    <>
      <Scene i={0}>
        <AppScreen active="Reporting" sub="FINMA">
          {head}
          <Card className="mb-1.5 flex flex-wrap items-end gap-2">
            <Field label="Berichtszeitraum" className="w-32">
              1. Januar 2027 – 31. Dezember 2027
            </Field>
            <span className="flex gap-0.5">
              {["Aktuelles Jahr", "Letztes Jahr", "Aktuelles Quartal"].map((c) => (
                <span key={c} className="rounded-full border border-finly-navy px-1 text-[5px] font-semibold text-finly-navy uppercase">
                  {c}
                </span>
              ))}
            </span>
          </Card>
          {toggle()}
          <p className="mb-1 text-[6.5px] font-semibold text-black/60 uppercase">Versicherungsverträge — 01. Jan. 2027 – 31. Dez. 2027</p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              ["Bestehende Policen", "42", "", null],
              ["Neue Policen", "118", "+18 %", null],
              ["Lebensversicherungen", "27", "+12 %", <Badge key="b" tone="pink">Leben</Badge>],
              ["Krankenversicherungen", "36", "+9 %", <Badge key="b" tone="green">Krankenversicherung</Badge>],
              ["Schadenversicherungen", "55", "+21 %", sparten],
            ].map(([l, n, d, b], k) => (
              <T block f={k * 0.4} key={l as string}>
                <Card className="h-full">
                  <p className="text-[6px] text-black/65">{l}</p>
                  <p className="text-[12px] font-bold">{n}</p>
                  {d && <p className="text-[5px] text-[#2b8a3e]">↗ {d} vs. Vorperiode</p>}
                  {b}
                </Card>
              </T>
            ))}
          </div>
        </AppScreen>
      </Scene>
      <Scene i={1}>
        <AppScreen active="Reporting" sub="FINMA">
          {head}
          {prov("Abschlussprovisionen", [
            ["Alle Abschlussprovisionen", "CHF 64'800", "+16 %", null],
            ["Lebensversicherungen", "CHF 38'200", "+11 %", <Badge key="b" tone="pink">Leben</Badge>],
            ["Krankenversicherungen", "CHF 17'900", "+22 %", <Badge key="b" tone="green">Krankenversicherung</Badge>],
            ["Schadenversicherungen", "CHF 8'700", "+9 %", sparten],
          ])}
        </AppScreen>
      </Scene>
      <Scene i={2}>
        <AppScreen active="Reporting" sub="FINMA">
          {head}
          {prov("Bestandesprovisionen", [
            ["Alle Bestandesprovisionen", "CHF 12'300", "+8 %", null],
            ["Krankenversicherungen", "CHF 5'100", "+6 %", <Badge key="b" tone="green">Krankenversicherung</Badge>],
            ["Schadenversicherungen", "CHF 7'200", "+10 %", sparten],
          ])}
        </AppScreen>
      </Scene>
      <Scene i={3}>
        <AppScreen active="Reporting" sub="FINMA">
          {head}
          <div className="grid grid-cols-2 gap-1.5">
            <Card title="Kategorienvergleich — aktuell vs. Vorperiode">
              <div className="flex h-[120px] items-end gap-2 border-b border-l border-black/20 px-2">
                {[
                  ["Leben", "#e64980", 62, 50],
                  ["Gesundheit", "#40c057", 80, 70],
                  ["Schaden", "#0b1465", 72, 58],
                ].map(([l, c, a, b], k) => (
                  <div key={l as string} className="flex h-full flex-1 flex-col justify-end text-center text-[5.5px]">
                    <T block f={k * 0.5} className="flex flex-1 items-end gap-0.5">
                      <span className="block flex-1" style={{ height: `${a}%`, background: c as string }} />
                      <span className="block flex-1 opacity-45" style={{ height: `${b}%`, background: c as string }} />
                    </T>
                    <span className="mt-0.5">{l as string}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card title="Verteilung nach Kategorie — aktueller Zeitraum">
              <T block f={1.5} className="flex h-[120px] items-center justify-center">
                <span className="block h-24 w-24 rounded-full" style={{ background: "conic-gradient(#e64980 0 30%, #40c057 30% 66%, #0b1465 66% 100%)" }}>
                  <span className="m-6 block h-12 w-12 rounded-full bg-white" />
                </span>
              </T>
              <p className="flex justify-center gap-1.5 text-[5.5px]">
                <span>■ Leben</span>
                <span className="text-[#40c057]">■ Gesundheit</span>
                <span className="text-finly-navy">■ Schaden</span>
              </p>
            </Card>
          </div>
        </AppScreen>
      </Scene>
      <Scene i={4}>
        <AppScreen active="Reporting" sub="FINMA">
          {head}
          {toggle(true)}
          <p className="mb-1 text-[6.5px] font-semibold text-black/60 uppercase">Versicherungsverträge — 01. Jan. 2027 – 31. Dez. 2027</p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              ["Bestehende Policen", "14"],
              ["Neue Policen", "9"],
              ["Schadenversicherungen", "9"],
            ].map(([l, n], k) => (
              <T block f={k * 0.5} key={l}>
                <Card>
                  <p className="text-[6px] text-black/65">{l}</p>
                  <p className="text-[12px] font-bold">{n}</p>
                </Card>
              </T>
            ))}
          </div>
        </AppScreen>
      </Scene>
      <Scene i={5}>
        <AppScreen active="Reporting" sub="Leads">
          <PageTitle title="Leads" />
          <Tabs items={["Allgemeine Übersicht", "Marketing Kampagnen"]} active="Allgemeine Übersicht" className="mb-1.5" />
          <Card title="Leads pro Status">
            <div className="flex h-[130px] items-end gap-2 border-b border-black/20 px-2">
              {[
                ["Fresh", "#8c8c8c", 30],
                ["Contact", "#0b1465", 12],
                ["Wait", "#ff922b", 10],
                ["Completed", "#51cf66", 68],
                ["Rejected", "#ff6b6b", 45],
              ].map(([l, c, h], k) => (
                <div key={l as string} className="flex h-full flex-1 flex-col justify-end text-center text-[5.5px]">
                  <T block f={k * 0.5} className="flex flex-1 flex-col justify-end">
                    <span className="block" style={{ height: `${h}%`, background: c as string }} />
                  </T>
                  <span className="mt-0.5">{l as string}</span>
                </div>
              ))}
            </div>
          </Card>
        </AppScreen>
      </Scene>
    </>
  );
}

/** The revenue report behind the commission flow: overview, payments, categories, invoices, potential. */
function RevenueScenes() {
  return (
    <>
      <Scene i={4}>
        <ReportingKpis />
      </Scene>
      <Scene i={5}>
        <RevenueScreen tab="Übersicht">
          <RevenueChart mode="eingang" />
        </RevenueScreen>
      </Scene>
      <Scene i={6}>
        <RevenueScreen tab="Übersicht">
          <RevenueChart mode="kategorie" />
        </RevenueScreen>
      </Scene>
      <Scene i={7}>
        <RevenueScreen tab="Rechnungen">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            <Kpi f={0} title="Bezahlt" value="CHF 81'200" sub="Schätzung: CHF 84'000" icon={Check} tone="#2b8a3e" rows={[["Anzahl", "66"]]} />
            <Kpi f={0.4} title="Eingereicht" value="CHF 22'300" icon={Upload} tone="#339af0" rows={[["Ø Zeit bis Annahme", "9 T"]]} />
            <Kpi f={0.8} title="Akzeptiert" value="CHF 18'600" icon={SquareCheck} tone="#2b8a3e" rows={[["Anzahl", "21"]]} />
            <Kpi f={1.2} title="Storniert" value="CHF 450" icon={X} tone="#e03131" rows={[["Anzahl", "1"]]} />
            <Kpi f={1.6} title="Überfällig" value="CHF 2'700" icon={Clock3} tone="#e5b43f" rows={[["Ø Tage überfällig", "24 T"]]} />
            <Kpi f={2} title="Abschlussquote" value="98.5 %" icon={FileText} tone="#862e9c" rows={[["Bezahlt", "66"]]} />
          </div>
        </RevenueScreen>
      </Scene>
      <Scene i={8}>
        <RevenueScreen tab="Potenzial">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            <Kpi f={0} title="Realisiert" value="CHF 96'400" sub="↗ +14 % vs. Vorperiode" icon={Star} tone="#862e9c" />
            <Kpi f={0.4} title="Erwartet" value="CHF 9'600" sub="Anzahl 8" icon={Clock3} tone="#e5b43f" />
            <Kpi f={0.8} title="Abschlüsse" value="74" sub="↗ +9 % vs. Vorperiode" icon={Check} tone="#2b8a3e" />
            <Kpi f={1.2} title="Ø Abschlussgrösse" value="CHF 1'300" sub="↗ +4 % vs. Vorperiode" icon={Star} tone="#2b8a3e" />
            <Kpi f={1.6} title="Abschlussquote" value="94 %" sub="vs. Vorperiode 92 %" icon={FileText} tone="#e03131" />
            <Kpi f={2} title="Ø Abschlusszeit" value="17 T" sub="vs. Vorperiode 18 T" icon={Clock3} tone="#339af0" />
          </div>
        </RevenueScreen>
      </Scene>
    </>
  );
}

/* ---------------------------------- Mandat -------------------------------- */

function MandateFlow() {
  const rows: [string, string, string][] = [
    ["Krankenversicherung", "Versicherer A", "Für Beratung"],
    ["Hausrat / Haftpflicht", "Versicherer B", "Für Beratung"],
    ["Auto", "Versicherer C", "Informativ"],
  ];
  return (
    <>
      <Scene i={0}>
        <AppScreen set="analysis" active="Mandat">
          <PageTitle title="Maklermandat" />
          <Table
            cols="1.3fr 1.1fr 1.2fr"
            head={["Versicherungsart", "Bestehende Deckung", "Präferenz"]}
            rows={rows.map(([a, b]) => [a, b, <Field key="p" label="Vollmacht" select>–</Field>])}
          />
          <p className="absolute right-2.5 bottom-2.5 left-2.5 text-[5.5px] text-black/50 italic">
            Keine der wählbaren Vollmachten erlaubt es, Verträge ohne ausdrückliches Einverständnis der Kundin oder des Kunden zu wechseln oder abzuschliessen.
          </p>
        </AppScreen>
      </Scene>
      <Scene i={1}>
        <AppScreen set="analysis" active="Mandat">
          <PageTitle title="Maklermandat" />
          <Table
            cols="1.3fr 1.1fr 1.2fr"
            head={["Versicherungsart", "Bestehende Deckung", "Präferenz"]}
            rows={rows.map(([a, b, c], k) => [
              a,
              b,
              <Field key="p" label="Vollmacht" select>
                <T f={k * 0.8}>{c}</T>
              </Field>,
            ])}
          />
          <p className="mt-2 flex justify-end">
            <NavyButton click>Next →</NavyButton>
          </p>
        </AppScreen>
      </Scene>
      <Scene i={2}>
        <AppScreen set="analysis" active="Abschluss">
          <PageTitle title="Abschluss" />
          <div className="mt-6 text-center text-[8px]">
            <p className="font-semibold">Herzlichen Glückwunsch!</p>
            <p className="mt-1">Bitte markieren Sie die Analyse als Erledigt.</p>
            <p className="mt-2">
              <span className="relative inline-flex items-center gap-1 rounded-[3px] bg-[#e5b43f] px-2.5 py-1 text-[7.5px] font-semibold text-white">
                ✦ Analyse beenden ✦
                <NextClick />
              </span>
            </p>
          </div>
        </AppScreen>
      </Scene>
      {/* 3–7: the customer signs on the phone (as in Fynn's screen recording 21.12.2026) */}
      <Scene i={3}>
        <PhoneFrame>
          <div className="flex items-center gap-1 bg-[#202124] px-2 py-1.5 text-[6.5px] text-white">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white/20 text-[5px]">F</span> Finly
          </div>
          <div className="flex-1 bg-[#121212] p-2">
            <T block className="rounded-lg bg-[#2a2a2c] p-2 text-[6px] leading-snug text-white/90">
              Hallo Lea!
              <br />
              Um deine Zustimmung zu erteilen, klicke auf den folgenden Link:
              <span className="relative mt-0.5 block break-all text-[#8ab4f8] underline">
                app.finpath.ch/assessments/…/sign
                <NextClick />
              </span>
              Freundliche Grüsse, dein Finpath-Team
            </T>
          </div>
        </PhoneFrame>
      </Scene>
      <Scene i={4}>
        <PhoneFrame url>
          <SignSteps done={0} />
          <p className="mt-2 text-center">
            <span className="relative inline-flex items-center gap-1 rounded-[3px] bg-[#e5b43f] px-2 py-0.5 text-[6.5px] font-semibold text-white">
              Fortfahren →
              <NextClick />
            </span>
          </p>
          <p className="mx-2 mt-2 bg-finly-lilac px-1.5 py-1 text-[5.5px] font-semibold text-finly-navy uppercase">Hier sehen Sie eine Übersicht über die Analyse</p>
          <div className="mx-2 mt-1 space-y-1 text-[6px]">
            {["Erwartungen", "Personalien", "Ziele & Wünsche"].map((t) => (
              <p key={t} className="rounded bg-[#f4f4f6] px-1.5 py-1 font-semibold text-black/60">
                {t}
              </p>
            ))}
          </div>
        </PhoneFrame>
      </Scene>
      <Scene i={5}>
        <PhoneFrame url>
          <SignSteps done={1} />
          <p className="mt-1.5 text-center text-[10px] font-semibold text-finly-navy">Authentifizierung</p>
          <p className="mx-3 text-center text-[5.5px] text-black/60">
            Aus Sicherheitsgründen müssen wir Ihre Identität überprüfen, bevor Sie diese Bewertung unterschreiben können.
          </p>
          <div className="mx-2 mt-1.5 rounded-xl bg-gradient-to-b from-[#fbe7a6] to-[#fdf6dd] p-2 text-center">
            <p className="text-[6.5px] font-semibold">Geben Sie den 5-stelligen Code ein</p>
            <p className="mt-0.5 text-[5px] text-black/60">Ein 5-stelliger Code wurde an Ihre E-Mail-Adresse und, falls verfügbar, an Ihre Telefonnummer gesendet</p>
            <p className="mt-1.5 flex justify-center gap-1">
              {["4", "8", "1", "2", "7"].map((d, k) => (
                <span key={k} className="flex h-4 w-3.5 items-center justify-center rounded-[3px] bg-finly-lilac text-[7px] font-semibold text-finly-navy">
                  <T f={k * 0.5}>{d}</T>
                </span>
              ))}
            </p>
            <p className="mt-1 text-[5.5px] text-black/60">◷ 4 min 55 s</p>
          </div>
          <T block f={3} className="mx-2 mt-2 flex items-start gap-1 rounded-md bg-white p-1.5 text-[5.5px] shadow ring-1 ring-black/5">
            <Check className="h-2.5 w-2.5 shrink-0 rounded-full bg-finly-navy p-0.5 text-white" />
            <span>
              <b>Erfolg!</b>
              <br />
              Ihre Identität wurde erfolgreich überprüft
            </span>
          </T>
        </PhoneFrame>
      </Scene>
      <Scene i={6}>
        <PhoneFrame url>
          <p className="mx-2 mt-1 text-[5px] text-black/50 italic">
            Ich bestätige hiermit, dass ich das Informationsblatt nach VAG 45 erhalten habe und die Angaben der Analyse korrekt sind. Ich bestätige hiermit, dass ich die Konditionen der Maklervollmacht gelesen habe und damit einverstanden bin.
          </p>
          <p className="mx-2 mt-1 border border-black/15 bg-[#f4f4f6] py-1 text-center text-[7px]">8. Januar 2027</p>
          <p className="mx-2 mt-0.5 rounded-sm bg-[#f4f4f6] px-1 py-0.5 text-[6px]">
            <T f={0}>Glattbrugg</T>
          </p>
          <div className="relative mx-2 mt-0.5 h-11 border-b border-black/20 bg-[#f4f4f6]">
            <span className="absolute top-0.5 left-1 text-[5px] text-black/40">Ort</span>
            <T f={1.2} className="absolute inset-0">
              <svg viewBox="0 0 100 40" className="h-full w-full" fill="none" stroke="#111" strokeWidth="1.6" strokeLinecap="round">
                <path d="M14 28c4-14 8-18 9-8s-2 12 3 4 8-12 9-2 3 6 8-3c3-5 6-4 6 1s4 4 8-2c3-4 6-2 9 2" />
              </svg>
            </T>
          </div>
          <p className="mx-2 text-[4.5px] text-black/40 italic">Unterschrift, Kundenname</p>
          <div className="mx-2 mt-1 flex flex-col items-start gap-0.5">
            {["mandate", "power_of_attorney", "vag45"].map((d) => (
              <span key={d} className="mr-0.5 inline-flex items-center gap-0.5 rounded-full bg-[#12b886] px-1.5 py-0.5 text-[5px] text-white">
                <Check className="h-2 w-2" /> Lea Baumann - {d}
              </span>
            ))}
          </div>
          <p className="mx-2 mt-1 flex justify-end">
            <span className="relative inline-flex items-center gap-0.5 rounded-[3px] bg-[#e5b43f] px-2 py-0.5 text-[6.5px] font-semibold text-white">
              ✓ Abschliessen
              <NextClick />
            </span>
          </p>
        </PhoneFrame>
      </Scene>
      <Scene i={7}>
        <PhoneFrame url>
          <SignSteps done={4} />
          <p className="mt-3 text-center text-[8px] font-semibold">Bewertung erfolgreich unterschrieben</p>
          <p className="text-center text-[6px] text-black/60">Tab wird in 4 Sekunden geschlossen …</p>
          <T block f={1} className="mx-2 mt-4 flex items-start gap-1 rounded-md bg-white p-1.5 text-[5.5px] shadow ring-1 ring-black/5">
            <Check className="h-2.5 w-2.5 shrink-0 rounded-full bg-finly-navy p-0.5 text-white" />
            <span>
              <b>Erfolg!</b>
              <br />
              Analyse erfolgreich unterschrieben
            </span>
          </T>
        </PhoneFrame>
      </Scene>
      <Scene i={8}>
        <Dossier tab="Dokumente" crumb="Dokumente">
          <Tabs items={["Dateien", "Dokumente"]} active="Dokumente" gold className="mb-1.5 uppercase" />
          <Drawer className="w-[90%] sm:w-[70%]">
            <p className="mb-1 flex items-center justify-between text-[8px] font-semibold">
              lea baumann - mandate.pdf
              <X className="h-2.5 w-2.5 rounded border border-finly-navy text-finly-navy" />
            </p>
            <div className="bg-black/5 p-1.5">
              <div className="bg-white px-3 py-2 text-[4.5px] leading-snug text-black/80 shadow-sm">
                <p className="flex items-start justify-between">
                  <span className="text-[9px] text-black">Mandat</span>
                  <span className="text-right">
                    <b className="block text-[6px] text-[#542778]">
                      Fin<span className="text-[#c9a227]">Path</span>
                    </b>
                    Finpath GmbH
                    <br />
                    Sägereistrasse 24, 8152 Glattbrugg
                  </span>
                </p>
                <p className="mt-1 font-semibold text-black">Der Mandant</p>
                <p>• Vorname/Name: {C} · Adresse: Musterweg 5, 8000 Zürich</p>
                <p className="mt-0.5">erteilt dem Makler gemäss gewählter Mandatsart die Vollmacht und den Auftrag, seine Versicherungspolicen über die Finpath GmbH zu verwalten.</p>
                <span className="mt-0.5 block h-px bg-black/15" />
                <span className="mt-0.5 block h-px w-11/12 bg-black/15" />
                <span className="mt-0.5 block h-px w-3/4 bg-black/15" />
                <div className="mt-1.5 grid grid-cols-2 gap-3">
                  <span>
                    <b className="block text-black">Unterschrift Mandatsnehmer</b>
                    <svg viewBox="0 0 100 40" className="h-5 w-16" fill="none" stroke="#111" strokeWidth="1.6" strokeLinecap="round">
                      <path d="M10 30c6-18 10-20 12-10s4 8 8-4 6-8 8 2 6 6 10-4" />
                    </svg>
                    Glattbrugg, 08.01.2027
                  </span>
                  <T block f={0.6}>
                    <b className="block text-black">Unterschrift Mandant</b>
                    <svg viewBox="0 0 100 40" className="h-5 w-16" fill="none" stroke="#111" strokeWidth="1.6" strokeLinecap="round">
                      <path d="M14 28c4-14 8-18 9-8s-2 12 3 4 8-12 9-2 3 6 8-3c3-5 6-4 6 1s4 4 8-2c3-4 6-2 9 2" />
                    </svg>
                    Glattbrugg, 08.01.2027
                  </T>
                </div>
              </div>
              <p className="mt-1 flex justify-center gap-0.5 text-[5.5px]">
                {["|←", "←", "1", "2", "3", "→", "→|"].map((x) => (
                  <span key={x} className={cn("rounded border px-1", x === "1" ? "border-finly-navy bg-finly-navy text-white" : "border-black/20 bg-white")}>
                    {x}
                  </span>
                ))}
              </p>
            </div>
            <p className="mt-1.5 flex gap-1">
              <LilacButton icon={Share2}>Teilen</LilacButton>
              <LilacButton icon={Download}>Herunterladen</LilacButton>
            </p>
          </Drawer>
        </Dossier>
      </Scene>
    </>
  );
}

/** The customer's phone, shown on a soft background next to the desktop scenes. */
function PhoneFrame({ children, url }: { children: ReactNode; url?: boolean }) {
  return (
    <div className="relative flex min-h-[300px] items-center justify-center bg-[#eef0f8] py-2">
      <p className="absolute top-2 left-3 hidden text-[8px] font-semibold text-finly-navy/60 sm:block">Kundin · Handy</p>
      <div className="flex h-[282px] w-[150px] flex-col overflow-hidden rounded-[18px] border-[4px] border-[#1f1f22] bg-white shadow-[0_10px_30px_rgba(11,20,101,0.18)]">
        <p className="flex justify-between bg-white px-2 pt-1 text-[5px] text-black/60">
          <span>09:45</span>
          <span>▮▮ 100</span>
        </p>
        {url && <p className="mx-2 my-0.5 rounded-full bg-[#f1f3f4] py-0.5 text-center text-[5.5px] text-black/70">app.finpath.ch</p>}
        <div className="relative flex flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}

/** The four steps of the signing page; `done` steps carry a filled check. */
function SignSteps({ done }: { done: number }) {
  const steps: [string, ReactNode][] = [
    ["Zusammenfassung", <Monitor key="i" className="h-2.5 w-2.5" />],
    ["Identitätsprüfung", <Lock key="i" className="h-2.5 w-2.5" />],
    ["Unterschrift", <PenLine key="i" className="h-2.5 w-2.5" />],
    ["Fertig", <Check key="i" className="h-2.5 w-2.5" />],
  ];
  return (
    <ul className="mx-auto mt-2 w-fit space-y-1.5">
      {steps.map(([t, icon], k) => (
        <li key={t} className="flex items-center gap-1.5 text-[6px]">
          <span
            className={cn(
              "flex h-4 w-4 items-center justify-center rounded-full border",
              k < done ? "border-finly-navy bg-finly-navy text-white" : "border-black/40 text-black/70",
            )}
          >
            {k < done ? <Check className="h-2.5 w-2.5" /> : icon}
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------- export --------------------------------- */

export const appFlows = {
  aufgaben: { path: "app.finpath.ch · Aufgaben · Sara und Marco", body: <TasksFlow />, n: 9 },
  einnahmen: { path: "app.finpath.ch · Einnahmen · Rechnungen", body: <InvoiceFlow /> },
  courtagen: { path: "app.finpath.ch · Einnahmen · Rechnungen und Reporting", body: <CommissionFlow />, n: 9 },
  policen: { path: "app.finpath.ch · Verwaltung · Anträge", body: <PolicyFlow /> },
  ausschreibung: { path: "app.finpath.ch · Kunden · Ausschreibung und Versicherer-Ansicht", body: <TenderFlow />, n: 9 },
  leads: { path: "app.finpath.ch · Leads", body: <LeadsFlow /> },
  dossier: { path: "app.finpath.ch · Kunden", body: <DossierFlow /> },
  beratungen: { path: "app.finpath.ch · Beratungen", body: <ConsultationsFlow /> },
  dokumente: { path: "app.finpath.ch · Suche und Dokumente", body: <DocumentsFlow />, n: 6 },
  teams: { path: "app.finpath.ch · Teams", body: <TeamsFlow /> },
  pages: { path: "app.finpath.ch · Pages", body: <PagesFlow /> },
  reporting: { path: "app.finpath.ch · Reporting · FINMA Bericht", body: <ReportingFlow />, n: 6 },
  mandate: { path: "app.finpath.ch · Analysen · Mandat und Signatur", body: <MandateFlow />, n: 9 },
} as const;

export type AppFlowKey = keyof typeof appFlows;
