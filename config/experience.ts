import { Code } from "lucide-react";
import { experience as entries } from "@/lib/portfolio";
export const experience = entries.map((entry, index) => ({
  id: index + 1,
  company: entry.org,
  post: entry.title,
  description: entry.detail,
  duration: entry.time,
  technologies: entry.tags.map((name) => ({ name, icon: Code })),
  points: [] as string[],
}));
