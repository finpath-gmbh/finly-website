import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";

/** Self-hosted by next/font at build time: visitors' browsers never contact Google. */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s – ${site.name}`,
  },
  description: site.description,
  // Shared only with selected prospects until Fynn approves the public launch (rule 19.12.2026).
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    siteName: site.name,
    locale: site.locale,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#542778",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de-CH" data-scroll-behavior="smooth" className={`${poppins.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <MotionProvider>
          <a
            href="#inhalt"
            className="sr-only z-[60] rounded-full bg-brand-purple px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            Zum Inhalt springen
          </a>
          <SiteHeader />
          <main id="inhalt" className="fp-lines flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
