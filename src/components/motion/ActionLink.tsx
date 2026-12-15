"use client";

import Link from "next/link";
import { m, type Variants } from "motion/react";
import type { ComponentProps } from "react";
import { gestures, raised, spring } from "./interactions";

const RouteLink = m.create(Link);
const variants = {
  text: { rest: { y: 0 }, highlight: { y: -2 }, press: { y: 1 } },
  brand: {
    rest: { scale: 1 },
    highlight: { scale: 1.035 },
    press: { scale: 0.97 },
  },
  row: { rest: { scale: 1 }, press: { scale: 0.99 } },
  raised,
} satisfies Record<string, Variants>;

type Props = Pick<
  ComponentProps<"a">,
  | "children"
  | "className"
  | "target"
  | "rel"
  | "aria-label"
  | "style"
  | "aria-current"
  | "onClick"
> & {
  href: string;
  feedback?: keyof typeof variants;
};

export default function ActionLink({ feedback = "text", ...props }: Props) {
  const motionProps = { ...gestures, variants: variants[feedback] };
  return props.href.startsWith("/") ? (
    <RouteLink {...props} {...motionProps} />
  ) : (
    <m.a {...props} {...motionProps} />
  );
}

export function Arrow({ angle = -45 }: { angle?: number }) {
  const radians = (angle * Math.PI) / 180;
  return (
    <m.svg
      className="studio-arrow"
      variants={{
        rest: { x: 0, y: 0 },
        highlight: {
          x: Math.round(5 * Math.cos(radians)),
          y: Math.round(5 * Math.sin(radians)),
        },
        press: { x: 0, y: 0 },
      }}
      transition={spring}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
    >
      <path
        transform={`rotate(${angle} 12 12)`}
        d="M1 12H22M12 2L22 12L12 22"
        stroke="currentColor"
        strokeWidth="1.65"
      />
    </m.svg>
  );
}
