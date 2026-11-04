import { ArrowUpRight, BriefcaseBusiness, Code2, Mail } from "lucide-react";
import { UnderlineAnimation } from "@/components/wensity/underline-animation";
import { profile } from "@/lib/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="shell">
        <div className="footer-top">
          <div>
            <p className="eyebrow mono">
              <span className="signal-dot" /> 04 / CONTACT
            </p>
            <h2>
              Let’s build
              <br />
              something<span>.</span>
            </h2>
          </div>
          <div className="contact-links">
            <UnderlineAnimation className="contact-link" href={`mailto:${profile.email}`} color="var(--accent)" offset={0}>
              <Mail size={19} />
              <span>{profile.email}</span>
              <ArrowUpRight size={18} />
            </UnderlineAnimation>
            <UnderlineAnimation className="contact-link" href={profile.github} color="var(--accent)" offset={0}>
              <Code2 size={19} />
              <span>GitHub</span>
              <ArrowUpRight size={18} />
            </UnderlineAnimation>
            <UnderlineAnimation className="contact-link" href={profile.linkedin} color="var(--accent)" offset={0}>
              <BriefcaseBusiness size={19} />
              <span>LinkedIn</span>
              <ArrowUpRight size={18} />
            </UnderlineAnimation>
          </div>
        </div>
        <div className="footer-bottom mono">
          <span>© 2026 SAMUEL DSOUZA</span>
          <span>MUMBAI, INDIA</span>
        </div>
      </div>
    </footer>
  );
}
