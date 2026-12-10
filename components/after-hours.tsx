"use client";

import { useId, useRef, useState, type CSSProperties } from "react";
import { BookOpen, Clapperboard, Goal } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const interests = [
  {
    name: "Football",
    icon: Goal,
    label: "01 / THE TOUCHLINE",
    title: "Madrid, in white",
    copy: "The Bernabéu, a late cross, and number seven peeling away from his marker. My kind of match night.",
    color: "#d6f87e",
  },
  {
    name: "Books",
    icon: BookOpen,
    label: "02 / THE BOOKSHELF",
    title: "One more chapter",
    copy: "A good book is a lesson in pacing. It gives you just enough to keep turning the page.",
    color: "#f6d496",
  },
  {
    name: "Movies",
    icon: Clapperboard,
    label: "03 / THE SCREENING ROOM",
    title: "Stay for the credits",
    copy: "Framing, sound, and timing can change what a scene makes you feel.",
    color: "#c7b1fb",
  },
] as const;

export function AfterHours({initialIndex=0}:{initialIndex?:number} = {}) {
  const [selected, setSelected] = useState(initialIndex);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const reduceMotion = useReducedMotion();
  const interest = interests[selected];
  return (
    <div
      className="interest-card"
      style={{ "--interest": interest.color } as CSSProperties}
    >
      <div className="interest-tabs" role="tablist" aria-label="Interests">
        {interests.map(({ name, icon: Icon, color }, index) => (
          <button
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            ref={(element) => {
              refs.current[index] = element;
            }}
            key={name}
            style={{ "--card-color": color, "--card-angle": `${(index - 1) * 8}deg` } as CSSProperties}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              const destinations: Record<string, number> = {
                ArrowRight: (index + 1) % interests.length,
                ArrowLeft: (index + interests.length - 1) % interests.length,
                Home: 0,
                End: interests.length - 1,
              };
              const next = destinations[event.key];
              if (typeof next !== "number") return;
              event.preventDefault();
              setSelected(next);
              refs.current[next]?.focus();
            }}
          >
            <span className="mono" aria-hidden="true">0{index + 1} /</span>
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </button>
        ))}
      </div>
      {interests.map((item, index) => (
        <div
          key={item.name}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== selected}
          tabIndex={0}
        >
          {index === selected && (
            <motion.div
              className="interest-panel"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.23 }}
            >
              <div>
                <span className="mono interest-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
              <svg
                viewBox="0 0 270 164"
                fill="none"
                className="interest-illustration"
                aria-hidden="true"
              >
                {index === 0 && (
                  <>
                    <path
                      d="M12 12h246v140H12zM135 12v140M12 46h42v72H12m246-72h-42v72h42M12 63h17v38H12m246-38h-17v38h17"
                      stroke="currentColor"
                      strokeOpacity=".55"
                    />
                    <circle
                      cx="135"
                      cy="82"
                      r="28"
                      stroke="currentColor"
                      strokeOpacity=".55"
                    />
                    <circle cx="135" cy="82" r="2" fill="currentColor" />
                    <path
                      d="m40 118 49-35 69 19 68-41m-14 1 14-1-4 13"
                      stroke="currentColor"
                      strokeDasharray="3 4"
                      strokeWidth="1.5"
                    />
                    <circle cx="40" cy="118" r="4" fill="currentColor" />
                    <circle cx="89" cy="83" r="5" fill="currentColor" />
                    <circle cx="158" cy="102" r="4" fill="currentColor" />
                    <circle cx="226" cy="61" r="6" fill="currentColor" />
                  </>
                )}
                {index === 1 && (
                  <>
                    <path
                      d="M134 48c-26-22-59-21-99-10v88c37-11 71-11 99 11 30-22 66-22 101-11V38c-37-11-73-12-101 10Zm0 0v89M27 51v84c40-12 78-10 107 11 31-21 70-23 109-11V51"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M53 56c23-5 46-3 65 7M53 69c23-5 46-3 65 7m-65 6c23-5 46-3 65 7m-65 6c23-5 46-3 65 7m33-39c21-10 42-12 66-7m-66 20c21-10 42-12 66-7m-66 20c21-10 42-12 66-7"
                      stroke="currentColor"
                      strokeOpacity=".53"
                    />
                    <path
                      d="M176 33v42l11-9 11 6V31"
                      fill="currentColor"
                      fillOpacity=".22"
                      stroke="currentColor"
                    />
                  </>
                )}
                {index === 2 && (
                  <>
                    <path
                      d="M14 34h242v96H14zM14 52h242M14 112h242M91 52v60m88-60v60"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="m35 102 21-21 21 21m105-9 22-20 29 24m-121-9 18-20 26 30"
                      stroke="currentColor"
                      strokeOpacity=".6"
                    />
                    {Array.from({ length: 12 }, (_, i) => (
                      <path
                        key={i}
                        d={`M${22 + i * 20} 41h9v4h-9zM${22 + i * 20} 119h9v4h-9z`}
                        fill="currentColor"
                        opacity=".72"
                      />
                    ))}
                    <circle cx="67" cy="72" r="5" fill="currentColor" />
                    <circle cx="148" cy="69" r="4" fill="currentColor" />
                    <circle cx="228" cy="74" r="6" fill="currentColor" />
                  </>
                )}
              </svg>
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}
