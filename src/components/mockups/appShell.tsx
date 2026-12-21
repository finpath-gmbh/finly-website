import type { ReactNode } from "react";
import {
  ArrowDownRight, ArrowRight, Baby, Bell, Briefcase, Car, ChartLine, ChevronDown, CircleCheck, ClipboardCheck, Cloud,
  Coins, Columns3, Copy, CreditCard, Filter, FilePen, FileText, GraduationCap, HeartHandshake, HeartPlus, House,
  HousePlus, ListChecks, Maximize, MessageSquareMore, NotebookTabs, Receipt, Search, ShieldPlus, User, UserSearch,
  Users, AlignJustify, X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { NextClick } from "./flowParts";

/*
 * The Finly app chrome as it looks in app.finpath.ch (checked in the app on 21.12.2026):
 * grey side navigation with the workspace switcher, lilac active item with a navy bar,
 * page title with the bell, Mantine tables, light badges, navy and lilac buttons.
 * Rebuilt in HTML with made-up sample data only.
 */

type NavItem = [typeof House, string];

const mainNav: NavItem[] = [
  [House, "Dashboard"],
  [ListChecks, "Aufgaben"],
  [FilePen, "Pages"],
  [FileText, "Analysen"],
  [Users, "Kunden"],
  [UserSearch, "Leads"],
  [ClipboardCheck, "Beratungen"],
  [Briefcase, "Verwaltung"],
  [ChartLine, "Reporting"],
  [Receipt, "Einnahmen"],
  [Users, "Teams"],
];

const subNav: Record<string, string[]> = {
  Verwaltung: ["Anträge", "Policen"],
  Reporting: ["Leads", "Einnahmen", "Zeit-Tracking", "FINMA"],
  Einnahmen: ["Rechnungen", "Potenzial"],
};

const customerNav: NavItem[] = [
  [User, "Kunde"],
  [HeartPlus, "KVG & VVG"],
  [House, "Wohnsitz"],
  [Car, "Fahrzeuge"],
  [ChartLine, "Investieren"],
  [Baby, "Kindervorsorge"],
  [GraduationCap, "Ausbildung & Arbeit"],
  [Coins, "Zahlen"],
  [Cloud, "Ziele"],
  [FileText, "Mandate Privilegien"],
];

const analysisNav: NavItem[] = [
  [MessageSquareMore, "Erwartungen"],
  [User, "Personalien"],
  [Cloud, "Ziele & Wünsche"],
  [CreditCard, "Budget"],
  [HousePlus, "Vermögen & Schulden"],
  [ArrowDownRight, "Erwerbsausfall"],
  [ShieldPlus, "Gesundheitsvorsorge"],
  [Copy, "Versicherungen"],
  [Baby, "Kindervorsorge"],
  [NotebookTabs, "Checkliste"],
  [HeartHandshake, "Empfehlungen"],
  [FileText, "Mandat"],
  [CircleCheck, "Abschluss"],
];

const navSets = { main: mainNav, customer: customerNav, analysis: analysisNav };

export type NavSet = keyof typeof navSets;

/** Side navigation: labels from sm up, icons only on phones (like the collapsed menu in Finly). */
export function SideNav({ set = "main", active, sub, user = "sara" }: { set?: NavSet; active: string; sub?: string; user?: "sara" | "marco" }) {
  return (
    <aside className="flex w-8 shrink-0 flex-col bg-[#f7f7f7] py-2 shadow-[0_0_14px_rgba(122,122,122,0.22)] sm:w-[112px]">
      <div className="mb-1.5 flex items-center gap-1 px-2 max-sm:justify-center">
        <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#ece6fb] text-[6.5px] font-semibold text-[#5f3dc4]">F</span>
        <span className="text-[8.5px] font-medium max-sm:hidden">Finpath</span>
        <ChevronDown className="h-2.5 w-2.5 max-sm:hidden" />
        <House className="ml-auto h-2.5 w-2.5 text-finly-navy max-sm:hidden" />
      </div>
      <div className="mb-0.5 flex items-center gap-1.5 px-2 py-1 text-finly-navy max-sm:justify-center">
        <Search className="h-3 w-3 shrink-0" strokeWidth={2} />
        <span className="text-[8px] font-medium max-sm:hidden">Suchen</span>
        <span className="ml-auto rounded-sm border border-black/15 px-0.5 text-[5px] text-black/45 max-sm:hidden">Ctrl ⇧ K</span>
      </div>
      <ul className="space-y-px">
        {navSets[set].map(([I, label]) => {
          const on = label === active;
          return (
            <li key={label}>
              <span
                className={cn(
                  "flex items-center gap-1.5 border-l-2 px-2 py-[3px] text-[8px] leading-tight font-medium text-finly-navy max-sm:justify-center",
                  on ? "border-finly-navy bg-finly-lilac" : "border-transparent",
                )}
              >
                <I className="h-3 w-3 shrink-0" strokeWidth={1.8} />
                <span className="truncate max-sm:hidden">{label}</span>
              </span>
              {on && subNav[label] && (
                <ul className="max-sm:hidden">
                  {subNav[label].map((s) => (
                    <li
                      key={s}
                      className={cn(
                        "py-[2px] pl-[26px] text-[7px] font-medium text-finly-navy",
                        s === sub && "border-l-2 border-finly-navy bg-[#b9bce6]",
                      )}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-auto flex items-center gap-1 px-2 pt-2 max-sm:justify-center">
        <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-finly-lilac text-[5.5px] font-semibold text-finly-navy ring-1 ring-[#f0a35e]">
          {user === "marco" ? "MR" : "SK"}
        </span>
        <span className="min-w-0 max-sm:hidden">
          <span className="block truncate text-[7px] font-semibold text-finly-navy">{user}@finpath.ch</span>
        </span>
      </div>
    </aside>
  );
}

/** One screen of the app: side navigation plus page. Use `tabs` for the navy bar of the customer dossier. */
export function AppScreen({
  set = "main",
  active,
  sub,
  tabs,
  tab,
  user,
  children,
}: {
  user?: "sara" | "marco";
  set?: NavSet;
  active: string;
  sub?: string;
  tabs?: string[];
  tab?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full min-h-[300px] bg-white text-black">
      <SideNav set={set} active={active} sub={sub} user={user} />
      <div className="relative flex min-w-0 flex-1 flex-col">
        {tabs && (
          <div className="flex items-center justify-center gap-2.5 overflow-hidden bg-finly-navy px-2 py-1.5 sm:gap-3.5">
            {tabs.map((t) => (
              <span key={t} className={cn("shrink-0 text-[7.5px] text-white/70", t === tab && "font-semibold text-white underline underline-offset-2")}>
                {t}
              </span>
            ))}
          </div>
        )}
        <div className="relative min-w-0 flex-1 p-2.5">{children}</div>
      </div>
    </div>
  );
}

export const dossierTabs = ["Übersicht", "Aufgaben", "Produkte", "Zahlen", "Ziele", "Dokumente", "Analysen"];

/** Page title with the bell on the right, as on every Finly page. */
export function PageTitle({ title, crumb, right, caret }: { title: string; crumb?: string; right?: ReactNode; caret?: boolean }) {
  return (
    <div className="mb-2 flex items-start justify-between gap-2">
      <div className="min-w-0">
        {crumb && <p className="text-[6.5px] text-black/60">{crumb}</p>}
        <p className="flex items-center gap-1 truncate text-[12px] font-bold">
          {title}
          {caret && <ChevronDown className="h-2.5 w-2.5" strokeWidth={3} />}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {right}
        <span className="relative flex h-4 w-4 items-center justify-center rounded bg-white shadow-sm">
          <Bell className="h-2.5 w-2.5 text-finly-navy" />
          <span className="absolute -top-0.5 -right-0.5 h-1 w-1 rounded-full bg-finly-navy" />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------ badges and chips ----------------------------- */

const badgeTones = {
  gray: "bg-[#efefef] text-[#757575]",
  lilac: "bg-[#d4d6f2] text-finly-navy",
  violet: "bg-[#f3f0ff] text-[#5f3dc4]",
  teal: "bg-[#e3fafc] text-[#0b7285]",
  green: "bg-[#ebfbee] text-[#2b8a3e]",
  lime: "bg-[#f4fce3] text-[#5c940d]",
  pink: "bg-[#fff0f6] text-[#a61e4d]",
  grape: "bg-[#f8f0fc] text-[#862e9c]",
  orange: "bg-[#fff4e6] text-[#d9480f]",
  red: "bg-[#fff5f5] text-[#c92a2a]",
  yellow: "bg-[#ffe066] text-[#5c4400]",
  navy: "bg-finly-navy text-white",
} as const;

export type BadgeTone = keyof typeof badgeTones;

/** Mantine "light" badge: small, bold, uppercase pill. */
export function Badge({ tone = "gray", children, className, plain }: { tone?: BadgeTone; children: ReactNode; className?: string; plain?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-px text-[5.5px] leading-[9px] font-bold whitespace-nowrap",
        !plain && "uppercase",
        badgeTones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Outlined link chip, e.g. a customer or team: icon, name, arrow. */
export function LinkChip({ icon: I = User, children, className }: { icon?: typeof User; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-0.5 rounded-full border border-black/35 px-1 py-px text-[5.5px] font-medium whitespace-nowrap text-black/70 uppercase",
        className,
      )}
    >
      <I className="h-2 w-2 shrink-0" />
      <span className="truncate">{children}</span>
      <ArrowRight className="h-2 w-2 shrink-0" />
    </span>
  );
}

/** Round avatar with initials and a coloured ring, as in Finly. */
export function Avatar({ i, ring = "#8fb8f0", className }: { i: string; ring?: string; className?: string }) {
  return (
    <span
      className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[6px] font-semibold text-[#4c6ef5]", className)}
      style={{ boxShadow: `inset 0 0 0 1.5px ${ring}` }}
    >
      {i}
    </span>
  );
}

/* --------------------------------- buttons ---------------------------------- */

export function NavyButton({ children, icon: I, className, click }: { children: ReactNode; icon?: typeof User; className?: string; click?: boolean }) {
  return (
    <span className={cn("relative inline-flex items-center gap-1 rounded-[3px] bg-finly-navy px-2 py-1 text-[7px] font-semibold text-white", className)}>
      {I && <I className="h-2.5 w-2.5" />}
      {children}
      {click && <NextClick />}
    </span>
  );
}

export function LilacButton({ children, icon: I, className, click }: { children: ReactNode; icon?: typeof User; className?: string; click?: boolean }) {
  return (
    <span className={cn("relative inline-flex items-center gap-1 rounded-[3px] bg-finly-lilac px-2 py-1 text-[7px] font-semibold text-finly-navy", className)}>
      {I && <I className="h-2.5 w-2.5" />}
      {children}
      {click && <NextClick />}
    </span>
  );
}

/** White card with the soft Finly shadow. */
export function Card({ children, className, title, right }: { children?: ReactNode; className?: string; title?: string; right?: ReactNode }) {
  return (
    <div className={cn("rounded-lg bg-white p-2 shadow-[0_1px_6px_rgba(0,0,0,0.09)]", className)}>
      {title && (
        <p className="mb-1.5 flex items-center justify-between gap-1 text-[9px] font-semibold">
          {title}
          {right}
        </p>
      )}
      {children}
    </div>
  );
}

/** Field with a floating label, as in Mantine forms. */
export function Field({ label, children, className, select }: { label: string; children?: ReactNode; className?: string; select?: boolean }) {
  return (
    <span className={cn("relative block rounded-[3px] border border-black/25 bg-white px-1.5 pt-1.5 pb-0.5 text-[7.5px]", className)}>
      <span className="absolute -top-1 left-1 bg-white px-0.5 text-[5.5px] text-black/55">{label}</span>
      <span className="flex min-h-[10px] items-center justify-between gap-1">
        <span className="min-w-0 truncate">{children}</span>
        {select && <span className="shrink-0 text-[6px] text-black/40">⌃⌄</span>}
      </span>
    </span>
  );
}

/* ---------------------------------- tables ---------------------------------- */

/** Toolbar above every Finly table: filter, columns, fullscreen, density and the saved view. */
export function TableTools({ view, left }: { view?: string; left?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-1 px-2 py-1.5">
      <div className="min-w-0">{left}</div>
      <div className="flex shrink-0 items-center gap-1 text-black/60">
        <Filter className="h-2.5 w-2.5" />
        <Columns3 className="h-2.5 w-2.5" />
        <Maximize className="h-2.5 w-2.5" />
        <AlignJustify className="h-2.5 w-2.5" />
        {view && (
          <span className="ml-0.5 leading-none max-sm:hidden">
            <span className="block text-[4.5px] text-black/40">Voreinstellung</span>
            <span className="text-[6.5px] text-black">{view}</span>
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Table in the Finly look: header row with small icons and column separators, rows striped
 * in lilac grey. `cols` are CSS grid columns.
 */
export function Table({
  cols,
  head,
  rows,
  className,
  tools,
}: {
  cols: string;
  head: ReactNode[];
  rows: ReactNode[][] | ReactNode;
  className?: string;
  tools?: ReactNode;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white shadow-[0_1px_8px_rgba(0,0,0,0.1)]", className)}>
      {tools}
      <div className="grid border-b border-black/10 px-2 py-1.5 text-[6.5px] font-medium" style={{ gridTemplateColumns: cols }}>
        {head.map((h, k) => (
          <span key={k} className={cn("flex min-w-0 items-center gap-0.5 truncate", k > 0 && "border-l-2 border-black/15 pl-1")}>
            {h}
          </span>
        ))}
      </div>
      {Array.isArray(rows)
        ? rows.map((r, k) => <TableRow key={k} cols={cols} cells={r} stripe={k % 2 === 0} />)
        : rows}
    </div>
  );
}

export function TableRow({ cols, cells, stripe, className }: { cols: string; cells: ReactNode[]; stripe?: boolean; className?: string }) {
  return (
    <div
      className={cn("grid items-center border-b border-black/5 px-2 py-1.5 text-[7px]", stripe && "bg-[#e6e7f5]", className)}
      style={{ gridTemplateColumns: cols }}
    >
      {cells.map((c, k) => (
        <span key={k} className="min-w-0 truncate pr-1">
          {c}
        </span>
      ))}
    </div>
  );
}

/** Underlined tabs as in Finly (Alle Aufgaben, Persönliche Aufgaben, …). */
export function Tabs({ items, active, className, gold }: { items: string[]; active: string; className?: string; gold?: boolean }) {
  return (
    <div className={cn("flex gap-2.5 border-b border-black/15 text-[7px]", className)}>
      {items.map((t) => (
        <span
          key={t}
          className={cn(
            "-mb-px shrink-0 pb-1",
            t === active && (gold ? "border-b-2 border-[#d9a520] text-[#c48a10]" : "border-b-2 border-finly-navy font-medium"),
          )}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/** Dimmed page with a dialog in the middle, as for "Lead hinzufügen". */
export function Modal({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className="absolute inset-0 z-10 flex items-start justify-center bg-black/35 pt-8">
      <div className={cn("w-[min(240px,92%)] rounded-md bg-white p-2.5 shadow-xl", className)}>
        <p className="mb-2 flex items-center justify-between text-[9px] font-semibold">
          {title}
          <X className="h-2.5 w-2.5 text-black/50" />
        </p>
        {children}
      </div>
    </div>
  );
}

/** Panel that slides in from the right, as the task detail in Finly. */
export function Drawer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="absolute inset-0 z-10 flex justify-end bg-black/35">
      <div className={cn("h-full w-[78%] overflow-hidden bg-white p-2.5 shadow-xl sm:w-[62%]", className)}>{children}</div>
    </div>
  );
}
