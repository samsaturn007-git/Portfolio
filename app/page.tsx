import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Asterisk,
  Braces,
  Layers,
  MapPin,
  Workflow,
} from "lucide-react";
import { AfterHours } from "@/components/after-hours";
import { KineticMark } from "@/components/kinetic-mark";
import { ProjectPreview } from "@/components/project-preview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ToolMarquee } from "@/components/tool-marquee";
import { TextBlurReveal } from "@/components/wensity/text-blur-reveal";
import { experience, highlights, projects } from "@/lib/portfolio";

const stack = [
  { title: "Interfaces", icon: Layers, tools: "React · Next.js · TypeScript · React Native · Flutter" },
  { title: "Systems", icon: Braces, tools: "Node.js · Express · Spring Boot · REST APIs · PostgreSQL" },
  { title: "Delivery", icon: Workflow, tools: "Docker · GitHub Actions · Playwright · Vercel" },
];

export default function Home() {
  return (
    <div className="home">
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="hero-notes" aria-hidden="true">
              <span className="hero-note note-code"><Braces size={24} /> Full-stack<br />developer</span>
              <span className="hero-note note-design"><Asterisk size={24} /> Interface<br />enthusiast</span>
            </div>
            <p className="hero-eyebrow mono">SAMUEL DSOUZA <span /> PORTFOLIO</p>
            <h1 id="hero-title">Interfaces<br /><em>with intent.</em></h1>
            <p className="hero-summary">
              I’m Samuel, a full-stack developer in Mumbai. I build web and
              mobile experiences that make complex information easier to use.
            </p>
            <a href="#work" className="button button-primary hero-cta">
              Explore my work <ArrowDown size={17} />
            </a>
          </div>
          <div className="hero-rail mono">
            <span><MapPin size={14} /> MUMBAI, INDIA</span>
            <span>DESIGN <b>+</b> DEVELOPMENT</span>
          </div>
        </section>

        <div className="shell">
          <ToolMarquee />
        </div>

        <section className="shell page-section work-section" id="work" aria-labelledby="work-title">
          <p className="eyebrow mono"><span className="section-number">01 /</span> PROJECT INDEX</p>
          <div className="section-heading">
            <h2 id="work-title"><TextBlurReveal text="Selected work." /></h2>
            <p>Three projects across finance and civic technology, each with a prototype you can try.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <Link
                href={`/work/${project.slug}`}
                key={project.slug}
                className={`project-card card-${project.theme}`}
              >
                <div className="project-cover">
                  <div className="cover-top mono" aria-hidden="true">
                    <span>{project.number} / {project.type}</span>
                    <span>CASE STUDY <ArrowUpRight size={14} /></span>
                  </div>
                  <ProjectPreview theme={project.theme} />
                  <span className="cover-mark" aria-hidden="true"><Asterisk /></span>
                </div>
                <div className="project-card-info">
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className="tags">
                    {project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="shell page-section about-section" id="about" aria-labelledby="about-title">
          <p className="eyebrow mono"><span className="section-number">02 /</span> BACKGROUND</p>
          <div className="section-heading">
            <h2 id="about-title"><TextBlurReveal text="Behind the work." /></h2>
            <p>My tools, experience, and an experiment in making a little geometry feel alive.</p>
          </div>
          <div className="about-grid">
            <div className="about-intro">
              <p>I like working on both sides of an interface, from the way a screen guides someone through a task to the systems that keep its data up to date.</p>
              <div className="stack-list">
                {stack.map(({ title, icon: Icon, tools }) => (
                  <div key={title}>
                    <Icon size={19} aria-hidden="true" />
                    <div><h3>{title}</h3><p>{tools}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <KineticMark />
          </div>
          <div className="experience">
            <h3 className="mono">EXPERIENCE &amp; EDUCATION</h3>
            <div className="experience-grid">
              {experience.map((item) => (
                <article key={item.org}>
                  <p className="experience-date mono">{item.time}</p>
                  <h4>{item.title}</h4>
                  <p className="experience-org">{item.org}</p>
                  <p>{item.detail}</p>
                  {item.tags.length > 0 && (
                    <div className="tags">
                      {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
          <div className="highlight-strip" aria-label="Achievements and leadership">
            {highlights.map(([index, title, event]) => (
              <div key={index}>
                <span className="mono">/{index}</span>
                <strong>{title}</strong>
                <p>{event}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="play-section" id="play" aria-labelledby="play-title">
          <div className="shell page-section">
            <p className="eyebrow mono"><span className="section-number">03 /</span> OFF THE CLOCK</p>
            <div className="section-heading">
              <h2 id="play-title"><TextBlurReveal text="After hours." /></h2>
              <p>Pick a card to see what I get up to away from the keyboard.</p>
            </div>
            <AfterHours />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
