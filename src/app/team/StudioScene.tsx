"use client";

import { useState } from "react";
import { m } from "motion/react";
import { buttonFeedback } from "@/components/motion/interactions";

import SalesCall from "./SalesCall";
import Monitors from "./Monitors";

const founders = [
  {
    name: "Shivaraj",
    persona: "Doctor Doom",
    art: "doom",
    role: "Decides what we build, runs the resources on every project and engineers the products.",
  },
  {
    name: "Harsh",
    persona: "Batman",
    art: "bat",
    role: "Builds what we plan, and says early when an architecture choice isn’t the right one.",
  },
];

export default function StudioScene() {
  const [night, setNight] = useState(false);

  return (
    <header className="team-hero" data-night={night}>
      <h1>
        <span className="sr-only">The team.</span>
      </h1>
      <p>
        Shashi handles your first call. From scope to launch, you work
        directly with Shivaraj and Harsh, the engineers building your MVP.
      </p>
      <dl className="team-roles">
        {founders.map(({ name, role }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>Co-founder. {role}</dd>
          </div>
        ))}
      </dl>
      <m.button
        className="team-light"
        type="button"
        onClick={() => setNight((value) => !value)}
        {...buttonFeedback}
      >
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
          shapeRendering="crispEdges"
        >
          {night ? (
            <path d="M7 0H9V3H7ZM7 13H9V16H7ZM0 7H3V9H0ZM13 7H16V9H13ZM2 2H4V4H2ZM12 2H14V4H12ZM2 12H4V14H2ZM12 12H14V14H12ZM6 4H10V5H11V6H12V10H11V11H10V12H6V11H5V10H4V6H5V5H6Z" />
          ) : (
            <path d="M6 1H10V3H8V5H7V8H8V10H10V11H13V10H15V12H13V14H11V15H5V14H3V12H1V5H2V3H4V2H6Z" />
          )}
        </svg>
        {night ? "Day shift" : "Night shift"}
      </m.button>
      <div className="team-scene">
        <div className="team-desk">
          {founders.map(({ name, persona, art }) => (
            <section className={`player ${art}`} key={name}>
              <div className="player-tag">
                <h2>{name}</h2>
                <span>Co-founder</span>
              </div>
              <div
                className="cameo"
                role="img"
                aria-label={`${name} as ${persona}, pixel art`}
              />
            </section>
          ))}
          <Monitors />
          <span className="coffee-steam" aria-hidden="true" />
        </div>
        <SalesCall />
      </div>
    </header>
  );
}
