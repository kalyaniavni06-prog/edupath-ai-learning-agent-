import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LearningHubPage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

export const Route = createFileRoute("/learning-hub")({
  head: () => sectionHead("Learning Hub", "Browse sample learning resources across formats and skill levels."),
  component: LearningHubRoute,
});

function LearningHubRoute() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");

  return (
    <LearningHubPage
      query={query}
      category={category}
      level={level}
      onQueryChange={setQuery}
      onCategoryChange={setCategory}
      onLevelChange={setLevel}
    />
  );
}