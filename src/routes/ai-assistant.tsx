import { createFileRoute } from "@tanstack/react-router";
import { AssistantPage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

export const Route = createFileRoute("/ai-assistant")({
  head: () => sectionHead("AI Assistant", "Explore a demo learning companion; responses are placeholders, not AI output."),
  component: AssistantPage,
});