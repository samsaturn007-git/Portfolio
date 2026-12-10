import { ArrowUpRight, GitCompareArrows, Workflow } from "lucide-react";
const repos = [
  {
    name: "ReproStamp",
    icon: GitCompareArrows,
    tag: "Python · Playwright",
    description:
      "Run the same browser tests against two Git commits, then replay the verification receipt offline.",
  },
  {
    name: "TestGrid",
    icon: Workflow,
    tag: "Java · Spring Boot · Playwright",
    description:
      "A cross-browser test orchestration project with a Java API, Playwright workers, and a React dashboard.",
  },
];
export function EngineeringArchive() {
  return (
    <section id="archive" className="eng-archive">
      <h2 className="instrument">From GitHub.</h2>
      {repos.map(({ name, icon: Icon, tag, description }) => (
        <a
          key={name}
          className="repo-row"
          href={"https://github.com/samsaturn007-git/" + name}
        >
          <span className="repo-icon">
            <Icon size={23} />
          </span>
          <div>
            <small>{tag}</small>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
          <ArrowUpRight size={18} />
        </a>
      ))}
    </section>
  );
}
