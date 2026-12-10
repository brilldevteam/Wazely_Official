import { KnowledgeBasePage, knowledgeBaseMetadata } from "@/views/knowledge-base";

export const metadata = knowledgeBaseMetadata("en");

export default function KnowledgeBaseRoute() {
  return <KnowledgeBasePage locale="en" />;
}
