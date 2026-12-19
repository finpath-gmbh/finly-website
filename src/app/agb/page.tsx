import { LegalPage, Todo } from "@/components/ui/LegalPage";
import { agbMeta, agbTodo } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(agbMeta, "/agb");

export default function AgbPage() {
  return (
    <LegalPage eyebrow="Rechtliches" title="Allgemeine Geschäftsbedingungen">
      <Todo>{agbTodo}</Todo>
    </LegalPage>
  );
}
