import type { Transition, Variants } from "motion/react";

export const spring = {
  type: "spring",
  stiffness: 520,
  damping: 31,
  mass: 0.65,
} as const satisfies Transition;

export const quick = {
  duration: 0.18,
  ease: [0.2, 0.8, 0.2, 1],
} as const satisfies Transition;

// Named gestures also drive the artwork and directional arrows inside a link.
export const gestures = {
  initial: false,
  animate: "rest",
  whileHover: "highlight",
  whileFocus: "highlight",
  whileTap: "press",
  transition: spring,
} as const;

export const raised = {
  rest: { y: 0 },
  highlight: { y: -3 },
  press: { y: 3, transition: { duration: 0.07 } },
} satisfies Variants;

export const buttonFeedback = {
  whileHover: { y: -2 },
  whileFocus: { y: -2 },
  whileTap: { y: 1, scale: 0.97 },
  transition: spring,
} as const;

export const fieldFeedback = {
  whileFocus: { boxShadow: "0px 0px 0px 4px #8edccc" },
  transition: quick,
} as const;
