import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches every EduPath section to a content route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = [
      "/profile",
      "/skill-analysis",
      "/roadmap",
      "/learning-hub",
      "/practice-lab",
      "/career-hub",
      "/progress-reports",
      "/ai-assistant",
      "/settings",
    ] as const;

    for (const path of paths) {
      expect(router.matchRoutes(path).at(-1)?.routeId, `${path} should match a content route`).not.toBe(rootRouteId);
    }
  });
});
