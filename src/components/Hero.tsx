"use client";

import ActionLink from "@/components/motion/ActionLink";
import {
  AnimatePresence,
  m,
  useAnimationControls,
  useReducedMotion,
} from "motion/react";
import { gestures, raised, quick, spring } from "./motion/interactions";
import { useState } from "react";
import { Arrow, booking } from "./StudioLinks";

const phases = [
  "Press start",
  "Building",
  "Testing",
  "Deploying",
  "Play again",
];

export default function Hero() {
  const [phase, setPhase] = useState(0);
  const running = phase > 0 && phase < 4;
  const finished = phase === 4;

  const reduced = useReducedMotion();
  const pilot = useAnimationControls();

  function ready() {
    if (running || reduced) return;
    void pilot.start({
      y: [0, -9, 0],
      transition: { duration: 0.32, ease: ["easeOut", "easeIn"] },
    });
  }

  function play() {
    pilot.set({ y: 0 });
    setPhase(reduced && finished ? 0 : running || reduced ? 4 : 1);
  }

  return (
    <>
      <section
        className="launch"
        aria-labelledby="launch-title"
        data-state={finished ? "done" : running ? "run" : "idle"}
      >
        <span className="studio-label">Idea to MVP, checked and live</span>
        <m.h1
          id="launch-title"
          initial={false}
          animate={{ scale: finished ? [0.95, 1.025, 1] : 1 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <span className="sr-only">Go live.</span>
        </m.h1>
        <m.button
          {...gestures}
          variants={raised}
          className="arcade"
          type="button"
          onHoverStart={ready}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) ready();
          }}
          onClick={play}
          aria-label={
            running ? phases[phase] + ". Skip to finish" : phases[phase]
          }
        >
          <m.span
            className="play-icon"
            aria-hidden="true"
            transition={spring}
            variants={{
              rest: { x: 0 },
              highlight: { x: running ? 0 : 4 },
              press: { x: 0, scale: 0.85 },
            }}
          />
          <AnimatePresence mode="popLayout" initial={false}>
            <m.span
              key={phase}
              initial={{ y: 5, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={quick}
            >
              {phases[phase]}
            </m.span>
          </AnimatePresence>
        </m.button>
        <span role="status" className="sr-only">
          {finished ? "Shipped! Your release is live." : ""}
        </span>
        <div className="landscape" aria-hidden="true">
          <i className="cloud" />
          <i className="flag" />
          <i className="collect" />
          <i className="collect" />
          <i className="collect" />
          <div
            className="runner"
            onAnimationEnd={(event) => {
              if (event.animationName === "cross-town") setPhase(4);
            }}
          >
            <div
              className="jump"
              onAnimationIteration={(event) => {
                if (event.animationName === "jump")
                  setPhase((step) => Math.min(step + 1, 4));
              }}
            >
              <m.div className="pilot" animate={pilot} />
            </div>
          </div>
        </div>
      </section>
      <section id="services" className="studio-wrap intro">
        <h2>Got an idea worth shipping?</h2>
        <p>
          We help you cut it down to the MVP that matters, then build and
          launch it with UI, security and analytics checked before day one.
        </p>
        <ActionLink
          className="text-link"
          href={booking}
          target="_blank"
          rel="noreferrer"
        >
          Start with a scope <Arrow />
        </ActionLink>
      </section>
    </>
  );
}
