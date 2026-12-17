"use client";

import { m } from "motion/react";
import { spring } from "./motion/interactions";
import ActionLink from "@/components/motion/ActionLink";
import { Arrow } from "./StudioLinks";

const tools = [
  ["Relay", "Turn team activity into client updates and daily standups."],
  ["piper", "Test APIs without leaving the terminal."],
  ["codrop", "Keep project files in sync across your machines."],
];

export default function Products() {
  return (
    <section className="studio-wrap studio-split studio-tools" id="products">
      <div>
        <span className="studio-label">Studio products</span>
        <h2>We ship our own products too.</h2>
        <p className="section-intro">
          The same scope, build and launch process runs our own tools.
        </p>
      </div>
      <div>
        {tools.map(([name, detail]) => (
          <ActionLink feedback="row" href={`/${name}`} key={name}>
            <m.span
              variants={{
                rest: { y: 0, rotate: 0 },
                highlight: { y: -6, rotate: -5 },
                press: { y: 2, rotate: 0 },
              }}
              transition={spring}
              className="cartridge"
              aria-hidden="true"
              style={{ backgroundImage: `url(/launch/${name}.svg)` }}
            />
            <div>
              <h3>{name}</h3>
              <p>{detail}</p>
            </div>
            <Arrow angle={0} />
          </ActionLink>
        ))}
      </div>
    </section>
  );
}
