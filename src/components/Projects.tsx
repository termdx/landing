"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { quick, spring } from "./motion/interactions";
import { Call } from "./StudioLinks";

const projects = [
  {
    name: "Product teams",
    title: "Ship that backlogged feature.",
    body: "Your engineers are booked. We work in your stack, build the feature, test it with your team and get it into customers’ hands.",
    action: "Discuss a feature",
  },
  {
    name: "Agencies",
    title: "Hit your client’s launch date.",
    body: "Bring the approved designs. We build the responsive site, connect the CMS and show your client how to publish updates.",
    action: "Bring a brief",
  },
  {
    name: "Founders",
    title: "Put a first version in users’ hands.",
    body: "Start with the one task your customers need to finish. We build that flow end to end so you can learn from real users before hiring a team.",
    action: "Plan a launch",
  },
];

export default function Projects() {
  const [selected, select] = useState(0);
  const project = projects[selected];
  return (
    <section
      className="studio-wrap studio-split projects"
      aria-label="Engineering services"
    >
      <div role="group" aria-label="Choose your team">
        {projects.map(({ name }, i) => (
          <m.button
            initial={false}
            animate={{
              backgroundColor:
                i === selected ? "var(--ink)" : "var(--color-bg)",
              color: i === selected ? "var(--lime)" : "var(--ink)",
            }}
            whileHover={{
              backgroundColor: i === selected ? "var(--ink)" : "var(--sky)",
            }}
            whileFocus={{
              backgroundColor: i === selected ? "var(--ink)" : "var(--sky)",
            }}
            whileTap={{ scale: 0.985 }}
            transition={quick}
            key={name}
            type="button"
            onClick={() => select(i)}
            aria-pressed={i === selected}
            aria-controls="offer"
          >
            <m.span
              aria-hidden="true"
              initial={false}
              animate={{
                x: i === selected ? 5 : 0,
                scale: i === selected ? 1.15 : 1,
              }}
              transition={spring}
            >
              {i === selected ? "▶" : "0" + (i + 1)}
            </m.span>
            {name}
          </m.button>
        ))}
      </div>
      <div id="offer" aria-live="polite" aria-atomic="true">
        <AnimatePresence initial={false} mode="popLayout">
          <m.div
            key={project.name}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...quick, duration: 0.24 }}
          >
            <h3>{project.title}</h3>
            <p>{project.body}</p>
            <Call>{project.action}</Call>
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
