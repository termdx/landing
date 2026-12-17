const checks = [
  [
    "UI that holds up",
    "Every screen tested on phone and desktop, with clear empty, loading and error states, and the basics of accessibility covered.",
  ],
  [
    "Security basics done",
    "Sign-in, permissions, secrets and data handling reviewed before launch, so your first users aren’t your first testers.",
  ],
  [
    "Analytics from day one",
    "Key events tracked from launch, so you know where users drop off and what to build next.",
  ],
];

export default function Checks() {
  return (
    <section className="studio-wrap studio-split checks" id="checks">
      <div>
        <span className="studio-label">Included in every launch</span>
        <h2>Checked before it’s live.</h2>
        <p className="section-intro">
          Most MVPs ship fast and break quietly. Ours ship with three checks
          built in, not sold as extras.
        </p>
      </div>
      <ol>
        {checks.map(([title, detail], i) => (
          <li key={title}>
            <span className="step-number" aria-hidden="true">
              {"0" + (i + 1)}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
