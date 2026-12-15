import DisclosureList from "./DisclosureList";

const steps = [
  [
    "Pick the first release",
    "Bring the brief, the designs or a feature that keeps slipping. Together we’ll decide what users should be able to do on day one, what can wait and how to tell when the release is ready.",
  ],
  [
    "Try the work as we build",
    "Review a working version with the engineers building it. You can test the flow in context, flag gaps and make decisions while changes are still small.",
  ],
  [
    "Launch and take over",
    "We test the release and help you put it live. Your team gets the code, setup notes and a walkthrough so you can make the next change yourself.",
  ],
];

export default function Services() {
  return (
    <section className="studio-wrap studio-split approach" id="approach">
      <div>
        <span className="studio-label">Approach</span>
        <h2>How we work.</h2>
      </div>
      <DisclosureList
        appearance="approach"
        items={steps.map(([question, answer]) => ({ question, answer }))}
      />
    </section>
  );
}
