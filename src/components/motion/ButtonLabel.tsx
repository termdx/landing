"use client";

import { AnimatePresence, m } from "motion/react";
import { quick } from "./interactions";

export default function ButtonLabel({
  busy,
  children,
  pending,
}: {
  busy: boolean;
  children: string;
  pending: string;
}) {
  return (
    <AnimatePresence initial={false} mode="popLayout">
      <m.span
        key={busy ? "busy" : "ready"}
        initial={{ opacity: 0, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={quick}
      >
        {busy ? pending : children}
      </m.span>
    </AnimatePresence>
  );
}
