import { LegalPage, Todo } from "@/components/ui/LegalPage";
import { datenschutzMeta, datenschutzTodo } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(datenschutzMeta, "/datenschutz");

export default function DatenschutzPage() {
  return (
    <LegalPage eyebrow="Rechtliches" title="Datenschutzerklärung">
      <Todo>{datenschutzTodo}</Todo>
    </LegalPage>
  );
}
