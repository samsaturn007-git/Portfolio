import { SponsorSeats } from "../sponsor-seats";
import Link from "next/link";
import { BookOpen, MessageSquareQuote, Trophy } from "lucide-react";
import { Heading } from "../common/Heading";
import { highlights, projects } from "@/lib/portfolio";

export function Recognition() {
  return (
    <section className="my-8 overflow-hidden">
      <Heading as="h2" Icon={<Trophy />}>
        Recognition
      </Heading>
      {[highlights.slice(0, 2), highlights.slice(2)].map((row, index) => (
        <div
          key={index}
          className="testimonial-marquee overflow-hidden border-y border-dashed border-border"
        >
          <div
            className={
              "testimonial-marquee-track flex w-max " +
              (index
                ? "testimonial-marquee-reverse"
                : "testimonial-marquee-forward")
            }
          >
            {[0, 1, 2, 3].map((copy) => (
              <div key={copy} aria-hidden={copy > 0} className="flex">
                {row.map(([id, title, event]) => (
                  <article
                    key={id}
                    className="w-72 border-r border-dashed border-border p-6"
                  >
                    <Trophy size={18} className="mb-3 text-muted-foreground" />
                    <strong>{title}</strong>
                    <p className="text-sm text-muted-foreground">{event}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
export function Journal() {
  return (
    <section>
      <Heading as="h2" Icon={<BookOpen />}>
        Project journal
      </Heading>
      {projects.map((project) => (
        <Link
          key={project.slug}
          href={"/work/" + project.slug}
          className="group block border-b border-dashed border-border py-5"
        >
          <h3 className="text-xl font-semibold">{project.subtitle}</h3>
          <p className="my-1 text-muted-foreground">{project.summary}</p>
          <span className="text-sm underline underline-offset-4">
            Read more ↗
          </span>
        </Link>
      ))}
    </section>
  );
}
export function Sponsors() {
  return (
    <section>
      <Heading as="h2" Icon={<MessageSquareQuote />}>
        Sponsors
      </Heading>
      <SponsorSeats />
    </section>
  );
}
