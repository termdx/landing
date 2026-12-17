import ActionLink from "@/components/motion/ActionLink";
import { Arrow, Call } from "./StudioLinks";

export default function Pricing() {
  return (
    <section className="studio-wrap studio-split pricing" id="pricing">
      <div>
        <span className="studio-label">Pricing</span>
        <h2>Start small. Know the price before you build.</h2>
      </div>
      <div>
        <div className="price-cards">
          <article>
            <h3>Scope</h3>
            <span className="studio-label">From $750</span>
            <p>
              Two weeks from when your first invoice clears, with 50% paid
              upfront. You get a written MVP plan with what’s in and out, the
              screens, the stack, the risks and a fixed price for the build.
              The fee comes off the build if you go ahead.
            </p>
            <Call>Book a scope call</Call>
          </article>
          <article>
            <h3>Build and launch</h3>
            <span className="studio-label">Typically $750 to $1,500</span>
            <p>
              Depends on complexity and research, and is fixed in your scope.
              Your MVP built with weekly check-ins, the UI, security and
              analytics checks included, and a handover your next hire can
              pick up.
            </p>
            <ActionLink className="text-link" href="/#approach">
              See how it works <Arrow angle={0} />
            </ActionLink>
          </article>
        </div>
        <p className="price-note">
          Not sure yet? Book a free 20-minute call and we’ll tell you honestly
          if a scope makes sense.
        </p>
      </div>
    </section>
  );
}
