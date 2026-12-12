"use client";

import { useState } from "react";

import { ChevronDown } from "lucide-react";

import { experience } from "@/config/experience";
import { Experience as Exp } from "@/svgs/essentials/Experience";

import { Container } from "../common/Container";
import { Heading } from "../common/Heading";
import { Button } from "../ui/button";

const Experience = () => {
  const [expanded, setExpanded] = useState<number[]>([]);

  const toggleExperience = (id: number) => {
    setExpanded((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <Container>
      <Heading
        as="h2"
        className="-ml-1.5 flex items-center gap-2"
        Icon={<Exp className={"size-6"} />}
      >
        Experience
      </Heading>

      <div className="relative mt-8">
        {/* One continuous timeline line */}
        <div className="absolute -top-5 bottom-0 left-1.25 w-px bg-neutral-800" />

        <div className="flex flex-col gap-8">
          {experience.slice(0, 3).map((item) => {
            const isExpanded = expanded.includes(item.id);

            return (
              <article key={item.id} className="group relative py-2">
                {/* One dot for every experience */}
                <span className="ring-background absolute top-3.5 left-0 z-10 size-2.75 rounded-full bg-neutral-500 ring-4" />

                <div className="pl-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-neutral-800 dark:text-foreground">
                          {item.post}
                        </h3>

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={`Toggle ${item.post} details`}
                          onClick={() => toggleExperience(item.id)}
                          className="grid size-11 shrink-0 place-items-center rounded-md text-neutral-500 sm:size-8 transition hover:bg-neutral-800 hover:text-white"
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>

                      <p className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                        {item.company}
                      </p>
                    </div>

                    <p className="text-sm text-neutral-500 sm:text-right">
                      {item.duration}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>

                  {isExpanded && item.technologies.length > 0 && (
                    <div className="mt-5 space-y-4">
                      <div>
                        <h4 className="mb-3 text-sm font-semibold text-foreground">
                          Technologies &amp; Tools
                        </h4>

                        <div className="flex flex-wrap gap-2">
                          {item.technologies.map(({ name, icon: Icon }) => (
                            <span
                              key={name}
                              title={name}
                              className="border-border bg-muted/50 text-foreground hover:bg-muted focus-visible:ring-ring inline-flex items-center gap-1.5 rounded-md border border-dashed px-2 py-2 text-sm font-medium transition-all duration-300 ease-out outline-none hover:scale-[1.03] hover:shadow-sm focus-visible:ring-2 focus-visible:ring-offset-2"
                            >
                              <span className="flex size-5 shrink-0 items-center justify-center">
                                <Icon />
                              </span>

                              <span className="whitespace-nowrap">
                                {name}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>


                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {experience.length > 3 && (
        <div className="flex justify-center">
          <Button variant={"outline"} className={"my-5 w-fit"}>
            Show all work experiences
          </Button>
        </div>
      )}
    </Container>
  );
};

export { Experience };
