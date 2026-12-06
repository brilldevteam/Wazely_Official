import { KnowledgeBasePage, knowledgeBaseMetadata } from "@/views/knowledge-base";

export const metadata = knowledgeBaseMetadata("ar");

export default function KnowledgeBaseArabicRoute() {
  return <KnowledgeBasePage locale="ar" />;
}
