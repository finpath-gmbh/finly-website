import { LegalPage, Todo } from "@/components/ui/LegalPage";
import { LegalSections } from "@/components/ui/LegalSections";
import { datenschutzMeta, datenschutzSections, datenschutzVersion, legalDraftNote } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(datenschutzMeta, "/datenschutz");

export default function DatenschutzPage() {
  return (
    <LegalPage eyebrow="Rechtliches" title="Datenschutzerklärung">
      <Todo>{legalDraftNote} Serverstandort EU und KI-Anbieter im Antragsmanagement bestätigen.</Todo>
      <LegalSections version={datenschutzVersion} sections={datenschutzSections} />
    </LegalPage>
  );
}
