import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PracticeLabPage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

export const Route = createFileRoute("/practice-lab")({
  head: () => sectionHead("Practice Lab", "Choose a short activity to apply and strengthen your skills."),
  component: PracticeLabRoute,
});

function PracticeLabRoute() {
  const [skill, setSkill] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [activity, setActivity] = useState("All");

  return (
    <PracticeLabPage
      skill={skill}
      difficulty={difficulty}
      activity={activity}
      onSkillChange={setSkill}
      onDifficultyChange={setDifficulty}
      onActivityChange={setActivity}
    />
  );
}