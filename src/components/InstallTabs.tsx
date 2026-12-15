"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { spring } from "./motion/interactions";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { Check, Copy, X } from "lucide-react";
import type { InstallOption } from "@/lib/products";

type Props = {
  options: InstallOption[];
  /** Scopes the tab/panel ids — one pane per page today, but ids must be unique. */
  id?: string;
};

// useLayoutEffect warns during SSR; the measurement it does is client-only.
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function InstallTabs({ options, id = "install" }: Props) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const [indicator, setIndicator] = useState<{
    x: number;
    width: number;
  } | null>(null);

  const copyRequest = useRef(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const list = useRef<HTMLDivElement>(null);

  const option = options[active];

  // The underline is one element that slides, rather than a border per tab.
  // domAnimation has no layout projection, so measure the active tab instead
  // of reaching for layoutId (and the bundle that comes with it).
  useIsomorphicLayoutEffect(() => {
    const node = tabs.current[active];
    if (!node) return;

    const measure = () =>
      setIndicator({ x: node.offsetLeft, width: node.offsetWidth });

    measure();

    // Re-measure when the row reflows: viewport resize, or the webfont
    // landing after first paint and changing every tab's width.
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, [active, options]);

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timer = setTimeout(() => setCopyStatus("idle"), 1600);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  const select = useCallback((index: number) => {
    copyRequest.current++;
    setActive(index);
    setCopyStatus("idle");
  }, []);

  const copy = async () => {
    const request = ++copyRequest.current;
    try {
      await navigator.clipboard.writeText(option.command);
      if (request === copyRequest.current) setCopyStatus("copied");
    } catch {
      if (request === copyRequest.current) setCopyStatus("error");
    }
  };

  // Arrow keys move between tabs, which is what a tablist is expected to do
  // once roving tabIndex takes the inactive tabs out of the tab order.
  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const step =
        event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;

      event.preventDefault();
      const next = (active + step + options.length) % options.length;
      select(next);
      tabs.current[next]?.focus();
    },
    [active, options.length, select],
  );

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg">
      <div
        ref={list}
        role="tablist"
        aria-label="Installation methods"
        onKeyDown={onKeyDown}
        // Tabs scroll rather than wrap on a phone; `relative` is what the
        // absolutely-positioned indicator measures against.
        className="relative flex overflow-x-auto border-b border-line px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {options.map((candidate, index) => (
          <m.button
            whileHover={{ y: -2 }}
            whileFocus={{ y: -2 }}
            whileTap={{ y: 1 }}
            transition={spring}
            key={candidate.label}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => select(index)}
            className={`shrink-0 px-3.5 pb-[13px] pt-[15px] font-mono text-sm transition-colors ${
              index === active ? "text-ink" : "text-faint hover:text-muted"
            }`}
          >
            {candidate.label}
          </m.button>
        ))}

        {indicator ? (
          <m.span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[2px] rounded-full bg-[color:var(--td-accent)]"
            initial={false}
            animate={{ x: indicator.x, width: indicator.width }}
            transition={reduced ? { duration: 0 } : { ...spring, damping: 42 }}
          />
        ) : null}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className="flex items-center gap-3 px-5 py-[22px] sm:px-6"
      >
        <span
          aria-hidden="true"
          className="font-mono text-[15px] text-[color:var(--td-accent)]"
        >
          $
        </span>

        {/* mode="wait" so the outgoing command clears before the next one
            arrives — a crossfade in place reads as a glitch at this size. */}
        <AnimatePresence mode="wait" initial={false}>
          <m.code
            key={option.command}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[15px] text-ink [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {option.command}
          </m.code>
        </AnimatePresence>

        <span className="hidden shrink-0 text-xs text-faint sm:inline">
          {option.note}
        </span>

        <m.button
          type="button"
          onClick={copy}
          aria-label={`Copy command: ${option.command}`}
          whileHover={{ scale: 1.1 }}
          whileFocus={{ scale: 1.1 }}
          whileTap={{ scale: 0.88 }}
          transition={{ duration: 0.12 }}
          className="shrink-0 rounded-md p-1.5 text-faint transition-colors hover:bg-surface hover:text-ink"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={copyStatus}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.13, ease: "easeOut" }}
              className="block"
            >
              {copyStatus === "error" ? (
                <X className="h-4 w-4 text-[#b03212]" />
              ) : copyStatus === "copied" ? (
                <Check
                  className="h-4 w-4 text-[color:var(--td-accent)]"
                  strokeWidth={2}
                />
              ) : (
                <Copy className="h-4 w-4" strokeWidth={1.75} />
              )}
            </m.span>
          </AnimatePresence>
        </m.button>

        {/* Outside the button: a live region has to exist before it changes,
            and text inside the button would leak into its accessible name. */}
        <span role="status" aria-live="polite" className="sr-only">
          {copyStatus === "copied"
            ? "Copied"
            : copyStatus === "error"
              ? "Couldn’t copy. Select the command to copy it manually."
              : ""}
        </span>
      </div>
    </div>
  );
}
