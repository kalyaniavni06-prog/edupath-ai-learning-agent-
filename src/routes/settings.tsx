import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/components/edupath/pages";
import { sectionHead } from "@/lib/route-meta";

export const Route = createFileRoute("/settings")({
  head: () => sectionHead("Settings", "Adjust sample learning preferences and reminder choices."),
  component: SettingsPage,
});