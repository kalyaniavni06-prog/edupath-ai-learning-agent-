import { createFileRoute } from "@tanstack/react-router";
import { RoadmapPage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

export const Route = createFileRoute("/roadmap")({
  head: () => sectionHead("Learning Roadmap", "Follow a practical sequence of learning milestones at your own pace."),
  component: RoadmapPage,
});