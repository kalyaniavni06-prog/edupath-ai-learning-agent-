import { createFileRoute } from "@tanstack/react-router";
import { CareerHubPage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

export const Route = createFileRoute("/career-hub")({
  head: () => sectionHead("Career Hub", "Prepare for your next opportunity with thoughtful, flexible career steps."),
  component: CareerHubPage,
});