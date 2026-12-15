"use client";

import { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { gestures, quick, spring } from "./motion/interactions";

type Props = {
  items: { question: string; answer: string }[];
  appearance?: "faq" | "approach";
};

export default function DisclosureList({ items, appearance = "faq" }: Props) {
  const numbered = appearance === "approach";
  const [open, setOpen] = useState<number | null>(numbered ? 0 : null);
  const reduced = useReducedMotion();

  return (
    <div
      className={numbered ? "process" : "max-w-[760px] border-t border-line"}
    >
      {items.map(({ question, answer }, index) => {
        const isOpen = open === index;
        const id = `${appearance}-${index}`;
        return (
          <div
            key={question}
            className={numbered ? "process-row" : "border-b border-line"}
          >
            <m.button
              {...gestures}
              type="button"
              id={id}
              aria-expanded={isOpen}
              aria-controls={id + "-panel"}
              onClick={() => setOpen(isOpen ? null : index)}
              className={
                numbered
                  ? undefined
                  : "flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-[16.5px] text-ink transition-colors hover:text-[color:var(--td-accent)]"
              }
            >
              {numbered && (
                <m.span
                  aria-hidden="true"
                  className="step-number"
                  variants={{
                    rest: { x: 0 },
                    highlight: { x: 4 },
                    press: { x: 1 },
                  }}
                  transition={spring}
                >
                  0{index + 1}
                </m.span>
              )}
              {question}
              <m.span
                aria-hidden="true"
                className={numbered ? "process-icon" : "shrink-0 text-faint"}
                variants={{
                  rest: { scale: 1 },
                  highlight: { scale: 1.14 },
                  press: { scale: 0.86 },
                }}
                transition={spring}
              >
                <m.span
                  className="block"
                  initial={false}
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={spring}
                >
                  <Plus
                    className={numbered ? "h-[1.1em] w-[1.1em]" : "h-4 w-4"}
                  />
                </m.span>
              </m.span>
            </m.button>
            <m.div
              data-faq-panel=""
              id={id + "-panel"}
              role="region"
              aria-labelledby={id}
              inert={!isOpen}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={
                reduced ? { duration: 0 } : { ...quick, duration: 0.26 }
              }
              className="overflow-hidden"
            >
              <p
                className={
                  numbered
                    ? undefined
                    : "m-0 max-w-[680px] pb-5 text-[15px] leading-[1.7] text-body text-pretty"
                }
              >
                {answer}
              </p>
            </m.div>
          </div>
        );
      })}
    </div>
  );
}
