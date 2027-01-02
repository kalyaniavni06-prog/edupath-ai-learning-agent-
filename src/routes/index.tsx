import { createFileRoute } from "@tanstack/react-router";
import { OverviewPage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => sectionHead("Overview", "A personalized view of your learning goals, progress, and next steps."),
  component: OverviewPage,
});
