import { SkillsCarousel } from "@/components/home/SkillsCarousel";
import { PortfolioProjects } from "@/components/home/PortfolioProjects";
import { Experience } from "@/components/home/Experience";
import { Github } from "@/components/home/Github";
import Insights from "@/components/home/InsightCard";
import { Tools } from "@/components/home/Tools";
import { MediaShelf } from "@/components/home/MediaShelf";
import {
  Recognition,
  Journal,
  Sponsors,
} from "@/components/home/PortfolioSections";
import { Hero } from "@/components/home/Hero";
import "./matchday.css";

export default function Home() {
  return (
    <main
      id="main"
      className="mx-auto mt-5 w-full max-w-3xl px-4 md:px-6 lg:px-0"
    >
      <Hero />
      <SkillsCarousel />
      <div id="work">
        <PortfolioProjects />
      </div>
      <div id="about">
        <Experience />
      </div>
      <Github />
      <Sponsors />
      <Insights />
      <Recognition />
      <Journal />
      <Tools />
      <div id="play">
        <MediaShelf />
      </div>
    </main>
  );
}
