import { projects } from "@/lib/portfolio";
import {
  ProjectsView,
  type GalleryProject,
} from "@/components/projects/ProjectsView";

const engineering: GalleryProject[] = [
  {
    name: "ReproStamp",
    category: "Developer tools",
    description:
      "Compare two Git commits against the same browser tests. Replay the verification receipt offline.",
    tags: ["Python", "Playwright", "Docker"],
    image: "/projects/reprostamp.webp",
    href: "https://github.com/samsaturn007-git/ReproStamp",
  },
  {
    name: "TestGrid",
    category: "Developer tools",
    description:
      "A cross-browser test orchestration platform with a Java API, Playwright workers, and a React dashboard.",
    tags: ["Java", "Spring Boot", "Playwright"],
    image: "/projects/testgrid.webp",
    href: "https://github.com/samsaturn007-git/TestGrid",
  },
];
export function PortfolioProjects() {
  const productCards = projects.map((p) => ({
    name: p.name,
    theme: p.theme,
    category: p.type,
    description: p.summary,
    tags: [...p.tags],
    image: "/projects/" + p.slug + ".png",
    href: "/work/" + p.slug,
  }));
  return <ProjectsView projects={[...productCards, ...engineering]} />;
}
