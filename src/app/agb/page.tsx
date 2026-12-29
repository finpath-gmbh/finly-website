import { LegalPage, Notice } from "@/components/ui/LegalPage";
import { LegalSections } from "@/components/ui/LegalSections";
import { agbMeta, agbSections, agbVersion, legalDraftNote } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(agbMeta, "/agb");

export default function AgbPage() {
  return (
    <LegalPage eyebrow="Rechtliches" title="Allgemeine Geschäftsbedingungen">
      <Notice>{legalDraftNote}</Notice>
      <LegalSections version={agbVersion} sections={agbSections} />
    </LegalPage>
  );
}
