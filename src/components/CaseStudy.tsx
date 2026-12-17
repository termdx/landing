"use client";

import { m } from "motion/react";
import { spring } from "./motion/interactions";
import ActionLink from "@/components/motion/ActionLink";
import { CASE_PATH } from "@/lib/seo";
import { Arrow } from "./StudioLinks";

export default function CaseStudy() {
  return (
    <section className="feature" id="work">
      <ActionLink feedback="row" className="studio-wrap" href={CASE_PATH}>
        <m.div
          className="ghost-art"
          aria-hidden="true"
          variants={{
            rest: { y: 0 },
            highlight: { y: -10, transition: { ...spring, damping: 19 } },
            press: { y: 2 },
          }}
          transition={spring}
        />
        <div>
          <span className="studio-label">
            Case study &nbsp; / &nbsp; Ghost.blog
          </span>
          <h2>Live progress for AI drafts.</h2>
          <p>
            Ghost.blog now generates articles in the background and sends
            updates to editors as each stage changes. Failed jobs pick up from
            the last saved stage. We turned their Vercel SaaS template into a
            real product with paying users.
          </p>
          <span className="text-link">
            Read the case study <Arrow angle={0} />
          </span>
        </div>
      </ActionLink>
    </section>
  );
}
