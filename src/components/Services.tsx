import DisclosureList from "./DisclosureList";

const steps = [
  [
    "Scope the MVP",
    "Bring the idea, however rough. Within two weeks of your first invoice clearing, we agree what’s in the MVP and what waits, map the screens, pick the stack and list the risks. You get a written plan and a fixed price for the build. The scope fee comes off the build if you go ahead.",
  ],
  [
    "Build it with us",
    "You try a working version every week with the engineers building it. Flag gaps and make calls while changes are still small.",
  ],
  [
    "Check, launch, hand over",
    "Before launch we run the UI, security and analytics checks, then help you go live. You get the code, setup notes and a walkthrough, so your next hire can pick it up.",
  ],
];

export default function Services() {
  return (
    <section className="studio-wrap studio-split approach" id="approach">
      <div>
        <span className="studio-label">How it works</span>
        <h2>Scope, build, launch.</h2>
      </div>
      <DisclosureList
        appearance="approach"
        items={steps.map(([question, answer]) => ({ question, answer }))}
      />
    </section>
  );
}
