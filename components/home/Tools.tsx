import Image from "next/image";
import { mySkills, tools } from "@/config/skills";
import { HTML } from "@/svgs/technologies/Html";
import { CSS } from "@/svgs/technologies/CSS";
import { Heading } from "../common/Heading";

const platforms = [
  ["Docker", "docker"],
  ["Git", "git"],
  ["GitHub Actions", "githubactions"],
  ["Playwright", "playwright"],
  ["VS Code", "vscode"],
  ["Vite", "vitejs"],
  ["Flutter", "flutter"],
  ["Spring", "spring"],
  ["Supabase", "supabase"],
  ["Postman", "postman"],
  ["Linux", "linux"],
];

export function Tools() {
  const groups = [
    {
      title: "Languages & frameworks",
      items: [
        ...mySkills,
        { name: "HTML", icon: HTML },
        { name: "CSS", icon: CSS },
      ].map(({ name, icon: Icon }) => ({ name, mark: <Icon /> })),
    },
    {
      title: "Build & ship",
      items: platforms.map(([name, slug]) => ({
        name,
        mark: (
          <Image
            src={`/assets/devicons/${slug}.svg`}
            width={36}
            height={36}
            alt=""
          />
        ),
      })),
    },
    {
      title: "Daily tools",
      items: tools.map(({ name, imgSrc }) => ({
        name,
        mark: <Image src={imgSrc} width={36} height={36} alt="" />,
      })),
    },
  ];
  return (
    <section className="tool-atlas">
      <Heading as="h2">Skills & tools</Heading>
      {groups.map(({ title, items }, index) => (
        <details className="tool-band" key={title} open={index === 0}>
          <summary>
            {title} <span>{items.length}</span>
          </summary>
          <ul>
            {items.map(({ name, mark }) => (
              <li key={name}>
                <span aria-hidden="true">{mark}</span>
                {name}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
