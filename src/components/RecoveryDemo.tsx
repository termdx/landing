"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { gestures, raised, quick, spring } from "./motion/interactions";

const colors = {
  saved: "var(--sky)",
  failed: "#ff8259",
  waiting: "#42746e",
  done: "var(--lime)",
};

const steps = [1, 2, 3, 4, 5, 6];

export default function RecoveryDemo() {
  const [failure, setFailure] = useState(6);
  const [complete, setComplete] = useState(false);
  const reduced = useReducedMotion();
  const saved = failure - 1;
  return (
    <figure className="recovery">
      <figcaption>Try a six-step example</figcaption>
      <p>Choose a step to fail, then retry the job.</p>
      <div
        className="step-track"
        role="group"
        aria-label="Choose a step to fail"
      >
        {steps.map((step) => {
          const state =
            step < failure
              ? "saved"
              : complete
                ? "done"
                : step === failure
                  ? "failed"
                  : "waiting";
          // Only replay stages at or beyond the failed checkpoint.
          const delay =
            state === "done" && !reduced ? (step - failure) * 0.075 : 0;
          const tint = { ...quick, delay };
          return (
            <m.button
              initial={false}
              animate={{
                backgroundColor: colors[state],
                color: state === "waiting" ? "#ffffff" : "var(--ink)",
              }}
              whileHover={{ y: -4 }}
              whileFocus={{ y: -4 }}
              whileTap={{ y: 1, scale: 0.94 }}
              transition={{ ...spring, backgroundColor: tint, color: tint }}
              key={step}
              data-state={state}
              type="button"
              aria-label={`Step ${step}, ${state}. Fail here`}
              aria-pressed={!complete && failure === step}
              onClick={() => {
                setFailure(step);
                setComplete(false);
              }}
            >
              <span>0{step}</span>
              <AnimatePresence initial={false} mode="popLayout">
                <m.span
                  key={state}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ ...spring, delay, opacity: tint }}
                >
                  {state === "failed" ? "!" : state === "waiting" ? "·" : "✓"}
                </m.span>
              </AnimatePresence>
            </m.button>
          );
        })}
      </div>
      <div className="demo-actions">
        <p role="status">
          <AnimatePresence initial={false} mode="popLayout">
            <m.span
              key={complete ? "complete" : failure}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={quick}
            >
              {complete
                ? `All six steps complete. ${saved ? "Reused " + saved + " saved " + (saved === 1 ? "result." : "results.") : "The worker ran all six steps."}`
                : `Step ${failure} failed. ${saved ? saved + " of 6 saved." : "No results saved yet."}`}
            </m.span>
          </AnimatePresence>
        </p>
        <m.button
          {...gestures}
          variants={raised}
          className="arcade"
          type="button"
          onClick={() => setComplete(!complete)}
        >
          {complete ? "Reset example" : "Retry from " + failure}
        </m.button>
      </div>
    </figure>
  );
}
