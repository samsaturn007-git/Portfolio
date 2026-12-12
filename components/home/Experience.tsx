"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { experience } from "@/config/experience";
import { Experience as Exp } from "@/svgs/essentials/Experience";
import { Container } from "../common/Container";
import { Heading } from "../common/Heading";

export function Experience() {
  const timeline = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ["start 72%", "end 72%"],
  });
  return (
    <Container>
      <Heading as="h2" Icon={<Exp className="size-6" />}>
        Experience
      </Heading>
      <div className="career" ref={timeline}>
        <motion.div
          className="career-progress"
          style={{ scaleY: reduced ? 1 : scrollYProgress }}
        />
        {experience.map((item) => (
          <article key={item.id}>
            <motion.i
              aria-hidden
              initial={false}
              whileInView={{
                backgroundColor: "var(--foreground)",
                scale: reduced ? 1 : 1.2,
              }}
              viewport={{ margin: "0px 0px -24% 0px" }}
            />
            <header>
              <h3>{item.post}</h3>
              <time>{item.duration}</time>
            </header>
            <strong>{item.company}</strong>
            <p>{item.description}</p>
            {item.technologies.length > 0 && (
              <ul aria-label="Technologies">
                {item.technologies.map(({ name }, i) => (
                  <motion.li
                    key={name}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduced ? 0 : 0.28,
                      delay: reduced ? 0 : i * 0.045,
                    }}
                  >
                    {name}
                  </motion.li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </Container>
  );
}
