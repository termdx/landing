"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { quick, spring } from "./motion/interactions";
import { Call } from "./StudioLinks";

const projects = [
  {
    name: "Founders",
    title: "Turn your idea into an MVP people use.",
    body: "No tech team? No problem. We start with a paid scope that turns your idea into a clear plan and a fixed build price. Then we build it, check it and launch it, so you learn from real users before you hire.",
    action: "Scope my MVP",
  },
  {
    name: "Product teams",
    title: "Launch the new product your roadmap keeps pushing back.",
    body: "Your engineers are booked on the core product. We scope the new idea with you, build it in your stack and ship it with UI, security and analytics checks your team can trust.",
    action: "Scope the release",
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
