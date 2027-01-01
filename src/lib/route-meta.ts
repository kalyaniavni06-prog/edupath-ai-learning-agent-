export function sectionHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | EduPath` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | EduPath` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}