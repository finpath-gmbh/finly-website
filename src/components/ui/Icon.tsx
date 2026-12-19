import {
  BadgeCheck, Building2, ClipboardList, FileSignature, FolderOpen, LayoutDashboard, Lightbulb, Lock, MapPin, Receipt,
  Send, Server, ShieldCheck, Sparkles, SquareKanban, TrendingUp, UserPlus, Users, CalendarCheck, SquarePen, Megaphone,
  Headset, Network, Mail, Mic, FileText, Car, Coins, BarChart3, Presentation, Share2, ListChecks,
} from "lucide-react";

/**
 * Icons that content files can refer to by name.
 * Add an icon here before using its name in src/content.
 */
const icons = {
  BadgeCheck, Building2, ClipboardList, FileSignature, FolderOpen, LayoutDashboard, Lightbulb, Lock, MapPin, Receipt,
  Send, Server, ShieldCheck, Sparkles, SquareKanban, TrendingUp, UserPlus, Users, CalendarCheck, SquarePen, Megaphone,
  Headset, Network, Mail, Mic, FileText, Car, Coins, BarChart3, Presentation, Share2, ListChecks,
};

export type IconName = keyof typeof icons;

export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Component = icons[name as IconName];
  return <Component className={className} aria-hidden="true" />;
}
