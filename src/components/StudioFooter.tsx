import ActionLink from "@/components/motion/ActionLink";
import { CASE_PATH, TEAM_PATH } from "@/lib/seo";
import Newsletter from "./Newsletter";
import { Arrow, Call } from "./StudioLinks";

export default function StudioFooter() {
  return (
    <>
      <section className="studio-contact" id="contact">
        <div className="studio-wrap">
          <h2>What’s the idea?</h2>
          <div>
            <p>
              Bring the idea, a rough sketch or a deadline. We’ll scope the MVP,
              give you a fixed price and launch it checked.
            </p>
            <Call>Book a scope call</Call>
          </div>
        </div>
        <div className="horizon" aria-hidden="true" />
      </section>
      <footer className="studio-wrap studio-footer">
        <div>
          <ActionLink className="email" href="mailto:support@termdx.studio">
            support@termdx.studio <Arrow />
          </ActionLink>
          <nav aria-label="Studio">
            <ActionLink href={CASE_PATH}>Work</ActionLink>
            <ActionLink href="/#approach">How it works</ActionLink>
            <ActionLink href="/#pricing">Pricing</ActionLink>
            <ActionLink href="/#products">Products</ActionLink>
            <ActionLink href={TEAM_PATH}>Team</ActionLink>
            <ActionLink href="https://github.com/termdx">GitHub</ActionLink>
          </nav>
        </div>
        <Newsletter />
        <div className="fine-print">
          <span>© {new Date().getFullYear()} TermDX Studio</span>
          <ActionLink href="#top">
            Back to top <Arrow angle={-90} />
          </ActionLink>
        </div>
      </footer>
    </>
  );
}
