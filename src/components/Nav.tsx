"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useScroll } from "motion/react";
import { useScrollMotion } from "./motion/useSmoothScroll";
import ActionLink from "./motion/ActionLink";
import { buttonFeedback, quick, spring } from "./motion/interactions";
import { booking } from "./StudioLinks";
import { CASE_PATH, TEAM_PATH } from "@/lib/seo";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Studio work", href: CASE_PATH },
  { label: "Approach", href: "/#approach" },
  { label: "Products", href: "/#products" },
  { label: "Team", href: TEAM_PATH },
];

export default function Nav({
  current,
}: {
  current?: "work" | "products" | "team";
}) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const showProgress = useScrollMotion();

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    const desktop = window.matchMedia("(min-width: 960px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const items = links.map(({ label, href }) => {
    const active =
      (current === "work" && href === CASE_PATH) ||
      (current === "team" && href === TEAM_PATH) ||
      (current === "products" && href === "/#products");
    return (
      <ActionLink
        href={href}
        key={href}
        aria-current={
          active ? (current === "products" ? "location" : "page") : undefined
        }
        onClick={() => setOpen(false)}
      >
        <m.span
          className="nav-star"
          aria-hidden="true"
          variants={{
            rest: { opacity: active ? 1 : 0, scale: active ? 1 : 0.45 },
            highlight: { opacity: 1, scale: 1 },
            press: { opacity: 1, scale: 0.8 },
          }}
          transition={spring}
        />
        {label}
      </ActionLink>
    );
  });

  return (
    <div className="nav-space" id="top">
      <header className="studio-nav" ref={header}>
        <div className="studio-wrap">
          <ActionLink
            className="nav-brand"
            feedback="brand"
            href="/"
            aria-label="TermDX home"
            onClick={() => setOpen(false)}
          >
            <m.span
              className="nav-pilot"
              aria-hidden="true"
              variants={{
                rest: { y: 0 },
                highlight: {
                  y: [0, -6, 0],
                  transition: { duration: 0.32, ease: ["easeOut", "easeIn"] },
                },
                press: { y: 2 },
              }}
            />
            <Image
              src="/wordmark.png"
              alt="termdx.studio"
              width={353}
              height={39}
              loading="eager"
              unoptimized
              className="studio-mark"
            />
          </ActionLink>
          <nav className="nav-links" aria-label="Main">
            {items}
          </nav>
          <ActionLink
            feedback="raised"
            className="nav-book"
            href={booking}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Book a call
            <m.svg
              aria-hidden="true"
              viewBox="0 0 9 9"
              fill="currentColor"
              shapeRendering="crispEdges"
              variants={{
                rest: { x: 0, y: 0 },
                highlight: { x: 2, y: -2 },
                press: { x: 0, y: 0 },
              }}
              transition={spring}
            >
              <path d="M2 0H9V7H7V3H6V4H5V5H4V6H3V7H2V8H1V9H0V7H1V6H2V5H3V4H4V3H5V2H2Z" />
            </m.svg>
          </ActionLink>
          <m.button
            ref={toggle}
            className="nav-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
            {...buttonFeedback}
          >
            <m.span
              initial={false}
              animate={{ y: open ? 0 : -6, rotate: open ? 45 : 0 }}
              transition={quick}
            />
            <m.span
              initial={false}
              animate={{ scaleX: open ? 0 : 1 }}
              transition={quick}
            />
            <m.span
              initial={false}
              animate={{ y: open ? 0 : 6, rotate: open ? -45 : 0 }}
              transition={quick}
            />
          </m.button>
          <nav id="mobile-nav" aria-label="Main" inert={!open}>
            <AnimatePresence initial={false}>
              {open && (
                <m.div
                  className="nav-panel"
                  data-lenis-prevent=""
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={quick}
                >
                  {items}
                </m.div>
              )}
            </AnimatePresence>
          </nav>
        </div>
        {showProgress && <ScrollProgress />}
      </header>
    </div>
  );
}

// Only mount the scroll observer when the progress animation is in use.
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <m.div
      className="nav-progress"
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
