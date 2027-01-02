import { createFileRoute } from "@tanstack/react-router";
import { SkillAnalysisPage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

export const Route = createFileRoute("/skill-analysis")({
  head: () => sectionHead("Skill Analysis", "Explore strengths and sample skill gaps for your learning goal."),
  component: SkillAnalysisPage,
});