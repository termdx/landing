import ActionLink, { Arrow } from "./motion/ActionLink";

export { Arrow };
export const booking = "https://cal.com/termdx/intro";

export function Call({ children }: { children: React.ReactNode }) {
  return (
    <ActionLink
      feedback="raised"
      className="project-call"
      href={booking}
      target="_blank"
      rel="noreferrer"
    >
      <Arrow />
      {children}
    </ActionLink>
  );
}
