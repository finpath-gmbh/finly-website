import { cn } from "@/lib/cn";

/**
 * Neutral Finly wordmark in Finpath colours, drawn in code.
 * Replaces the old logo files (rule Fynn 19.12.2026: no graphics made by or for InnoPeak).
 */
export function Wordmark({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill={tone === "dark" ? "#512D6D" : "#ffffff"} />
        <path d="M9 23V9h12" fill="none" stroke={tone === "dark" ? "#ffffff" : "#512D6D"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 16h8" fill="none" stroke={tone === "dark" ? "#ffffff" : "#512D6D"} strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="23" cy="22" r="3" fill="#E9B949" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn("text-[1.45rem] font-bold tracking-tight", tone === "dark" ? "text-brand-purple" : "text-white")}>
          finly
        </span>
        <span className={cn("mt-1 text-[10px] font-medium whitespace-nowrap", tone === "dark" ? "text-brand-ink/55" : "text-white/55")}>
          eine Lösung der Finpath GmbH
        </span>
      </span>
    </span>
  );
}
