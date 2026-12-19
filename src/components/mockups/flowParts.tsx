import type { CSSProperties, ReactNode } from "react";
import { MousePointer2 } from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * Building blocks for the looping walkthroughs ("Leitvideos") on the feature pages.
 * A sequence (fl-play + fl-nN in globals.css) shows its screens [data-at] one after the other:
 * each screen has --i, typed-in parts [data-fill] have --f, [data-next] is the click at the end.
 */

export const v = (vars: Record<string, number | string>) => vars as CSSProperties;

/** One screen of a sequence. */
export function Scene({ i, children, className }: { i: number; children: ReactNode; className?: string }) {
  return (
    <div data-at="" style={v({ "--i": i })} className={cn("[grid-area:1/1]", className)}>
      {children}
    </div>
  );
}

/** A part that appears ("is typed in") during the screen; f is its order. */
export function T({ f = 0, children, className, block }: { f?: number; children?: ReactNode; className?: string; block?: boolean }) {
  const Tag = block ? "div" : "span";
  return (
    <Tag data-fill="" style={v({ "--f": f })} className={className}>
      {children}
    </Tag>
  );
}

/** The cursor that clicks a button at the end of a screen. */
export function NextClick() {
  return <MousePointer2 data-next="" className="absolute top-3 left-1/2 h-5 w-5 fill-white text-black opacity-0" />;
}

export function Button({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-flex items-center justify-center gap-1 rounded-full px-3 py-1.5 font-semibold", className)}>
      {children}
      <NextClick />
    </span>
  );
}

export function Input({ label, value, f, className }: { label: string; value: string; f: number; className?: string }) {
  return (
    <span className={cn("relative block rounded-md border border-black/15 px-2 pt-2.5 pb-1", className)}>
      <span className="absolute -top-1.5 left-1.5 bg-white px-0.5 text-[8.5px] text-black/45">{label}</span>
      <T f={f} className="block truncate">
        {value}
      </T>
    </span>
  );
}
