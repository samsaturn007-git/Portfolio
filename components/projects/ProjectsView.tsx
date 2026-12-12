"use client";
import { GlassLayer } from "@/components/liquid-glass/glass-layer";
import { ViewTransition, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { Background } from "../home/DitherBackground";
import { GlassButton } from "../liquid-glass/glass-button";

export type GalleryProject = {
  theme?: import("@/lib/portfolio").Theme;
  name: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  href: string;
};
export function ProjectsView({ projects }: { projects: GalleryProject[] }) {
  const [view, setView] = useState("grid"),
    [filter, setFilter] = useState("All");
  const visible = projects.filter(
    (p) =>
      filter === "All" ||
      (filter === "Developer tools"
        ? p.category === "Developer tools"
        : p.category !== "Developer tools"),
  );
  return (
    <section className="portfolio-gallery">
      <header className="project-masthead">
        <Background
          speed="slow"
          aria-hidden="true"
          className="project-dither"
        />
        <div className="project-heading">
          <h2>
            Selected <em>projects</em>
          </h2>
          <span aria-live="polite">
            {visible.length} of {projects.length} projects
          </span>
        </div>
        <div className="project-toolbar">
          <div role="group" aria-label="Project category">
            {["All", "Products", "Developer tools"].map((label) => (
              <GlassButton
                key={label}
                size="sm"
                material="tinted"
                pull={false}
                aria-pressed={label === filter}
                onClick={() => setFilter(label)}
              >
                {label}
              </GlassButton>
            ))}
          </div>
          <div role="group" aria-label="Project layout">
            {[
              { name: "grid", Glyph: LayoutGrid },
              { name: "list", Glyph: List },
            ].map(({ name, Glyph }) => (
              <GlassButton
                key={name}
                size="sm"
                material="tinted"
                pull={false}
                aria-label={name === "grid" ? "Grid view" : "List view"}
                aria-pressed={name === view}
                onClick={() => setView(name)}
              >
                <Glyph size={15} aria-hidden="true" />
              </GlassButton>
            ))}
          </div>
        </div>
      </header>
      <div className={"gallery-items gallery-" + view}>
        {visible.map((p) => (
          <Link
            data-glass-host=""
            className="gallery-project"
            href={p.href}
            key={p.name}
          >
            <GlassLayer tint={0.55} pull={false} swell={false} />
            <ViewTransition
              name={p.theme ? "project-" + p.theme : undefined}
              share="case-zoom"
              default="none"
            >
              <div className="gallery-cover" data-theme-color={p.theme}>
                <Image
                  src={p.image}
                  alt={p.name + " interface preview"}
                  fill
                  sizes="(max-width:600px) 100vw, 385px"
                />
              </div>
            </ViewTransition>
            <div className="gallery-copy">
              <small>{p.category}</small>
              <h3>
                {p.name}
                <ArrowUpRight size={18} />
              </h3>
              <p>{p.description}</p>
              <div className="gallery-tags">
                {p.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
