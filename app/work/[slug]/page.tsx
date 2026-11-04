import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ProjectPreview } from "@/components/project-preview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { projects } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: {
      title: `${project.name} · Samuel Dsouza`,
      description: project.summary,
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="shell case-study">
        <Link href="/#work" className="back-link">
          <ArrowLeft size={16} /> Selected work
        </Link>
        <header className={`case-heading case-${project.theme}`}>
          <p className="eyebrow mono">
            <span className="section-number">{project.number} /</span>{" "}
            {project.type}
          </p>
          <h1>
            {project.name}
            <span>.</span>
          </h1>
          <p>{project.subtitle}</p>
          <div className="case-meta">
            <span className="mono">
              {project.context}
              {project.year && ` · ${project.year}`}
            </span>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </header>
        <section aria-labelledby="prototype-title" className="case-prototype">
          <div className="prototype-caption">
            <div>
              <h2 id="prototype-title">Try the interface</h2>
              <p>{project.interaction}</p>
            </div>
            <span className="mono">
              <span className="signal-dot" /> SAMPLE DATA
            </span>
          </div>
          <ProjectPreview theme={project.theme} interactive />
          <p className="prototype-note">
            Interactive reconstruction of the project for this portfolio.
          </p>
        </section>
        <div className="case-story">
          {[
            ["01", "The challenge", project.challenge],
            ["02", "What I built", project.contribution],
            ["03", "Design choices", project.design],
          ].map(([number, title, copy]) => (
            <section key={number}>
              <span className="mono section-number">{number} /</span>
              <h2>{title}</h2>
              <p>{copy}</p>
            </section>
          ))}
        </div>
        {project.theme === "city" && (
          <a
            className="button button-secondary case-demo"
            href="https://urban-x-eosin.vercel.app/dashboard"
          >
            Open original dashboard <ArrowUpRight size={17} />
          </a>
        )}
        <Link className="next-case" href={`/work/${next.slug}`}>
          <span>
            <span className="mono">NEXT CASE STUDY</span>
            <strong>{next.name}</strong>
          </span>
          <ArrowRight size={30} />
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
