import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

export const Route = createFileRoute("/profile")({
  head: () => sectionHead("My Profile", "Set your learning goals, background, and preferences."),
  component: ProfilePage,
});