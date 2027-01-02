import { createFileRoute } from "@tanstack/react-router";
import { ProgressReportsPage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

export const Route = createFileRoute("/progress-reports")({
  head: () => sectionHead("Progress Reports", "Review an illustrative snapshot of learning activity and next steps."),
  component: ProgressReportsPage,
});