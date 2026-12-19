import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container-fp flex flex-col items-center pt-44 pb-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">Seite nicht gefunden</h1>
      <p className="lead mt-4 max-w-xl">Diese Seite gibt es nicht mehr. Auf der Startseite findest du alles über Finly.</p>
      <Link href="/" className="btn-primary mt-8">
        Zur Startseite <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
