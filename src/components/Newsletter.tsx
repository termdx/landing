import NewsletterForm from "./NewsletterForm";

export default function Newsletter() {
  return (
    <section id="subscribe" aria-labelledby="subscribe-heading">
      <h3 id="subscribe-heading">Occasional studio notes</h3>
      <p className="subscribe-note">
        Notes on scoping and launching MVPs, now and then.
      </p>
      <NewsletterForm product="termdx" />
    </section>
  );
}
