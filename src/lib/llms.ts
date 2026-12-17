import { products, type Product } from "@/lib/products";
import { CASE_PATH, SITE_URL, TEAM_PATH } from "@/lib/seo";

/**
 * Builders for the plain-text site summaries consumed by LLMs and answer
 * engines (`/llms.txt` concise, `/llms-full.txt` exhaustive). Driven from
 * `products` so a new product, install method, or FAQ answer appears here
 * for free — a hand-maintained copy would rot within a release.
 *
 * Only plain-string fields are used. `Product.description` is a ReactNode
 * and deliberately never touched here.
 */

function productUrl(product: Product): string {
  return `${SITE_URL}/${product.slug}`;
}

function productBlurb(product: Product): string {
  const description = product.seoDescription ?? product.summary;
  return `- [${product.name}](${productUrl(product)}): ${product.tagline}. ${description}`;
}

function productFull(product: Product): string {
  const lines: string[] = [
    `## ${product.name}`,
    `${productUrl(product)}`,
    "",
    `${product.tagline}.`,
    "",
    product.seoDescription ?? product.summary,
    "",
    product.whatIs.lead,
  ];

  for (const point of product.whatIs.points) {
    lines.push("", `### ${point.name}`, point.description);
  }

  if (product.install) {
    lines.push("", `### Install — ${product.install.lead}`);
    for (const option of product.install.options) {
      lines.push("", `#### ${option.label} (${option.note})`, `\`${option.command}\``);
    }
  } else if (product.waitlist) {
    lines.push("", "### Access", "Private beta — join the waitlist on the product page.");
  }

  if (product.bookUrl) {
    lines.push("", `Book a demo: ${product.bookUrl}`);
  }
  if (product.repoUrl) {
    lines.push(`Source: ${product.repoUrl} (MIT unless stated otherwise)`);
  }

  lines.push("", "### FAQ");
  for (const item of product.faq) {
    lines.push("", `Q: ${item.question}`, `A: ${item.answer}`);
  }

  return lines.join("\n");
}

/** Concise index: what the studio is, the catalog, where to go next. */
export function buildLlmsTxt(): string {
  return [
    "# TermDX",
    "",
    "> TermDX is a studio that helps founders and product teams scope their idea, then build and launch the MVP with UI, security and analytics checks included.",
    "",
    "TermDX helps founders and product teams turn an idea into a scoped MVP, then build and launch it with UI, security and analytics checked from day one.",
    "",
    "## Selected work",
    "",
    `- [Ghost.blog (EMP0)](${SITE_URL}${CASE_PATH}): Shivaraj moved AI content generation into background jobs with live progress and stage-level recovery.`,
    "",
    "## Products",
    "",
    ...products.map(productBlurb),
    "",
    "## Studio",
    "",
    `- [Home](${SITE_URL}): engineering services, case study, studio products and newsletter.`,
    `- [Team](${SITE_URL}${TEAM_PATH}): Meet co-founders Shivaraj and Harsh, and Shashi in sales.`,
    "- Services: AI integrations (copilots, RAG, workflow automation), developer tools and internal platforms, custom software in TypeScript and Rust.",
    "- Book a call: https://cal.com/termdx.studio",
    "- Support: support@termdx.studio",
    "- GitHub: https://github.com/termdx",
    "",
    "## Full detail",
    "",
    `- [llms-full.txt](${SITE_URL}/llms-full.txt): every product's features, install commands, and FAQ in full.`,
    "",
  ].join("\n");
}

/** Exhaustive reference: full copy for grounding cited answers. */
export function buildLlmsFullTxt(): string {
  return [
    "# TermDX — full reference",
    "",
    "> Everything below is public marketing and documentation copy from termdx.studio, reformatted as plain text for retrieval.",
    "",
    "TermDX is a studio that helps founders and product teams scope their idea, then build and launch the MVP with UI, security and analytics checks included. We build AI integrations, developer tools and internal platforms, and custom software in TypeScript and Rust. Book a call: https://cal.com/termdx.studio. Support: support@termdx.studio.",
    "",
    `- [Team](${SITE_URL}${TEAM_PATH}): Meet co-founders Shivaraj and Harsh, and Shashi in sales.`,
    `- [Ghost.blog (EMP0)](${SITE_URL}${CASE_PATH}): Shivaraj moved article generation out of Next.js requests into BullMQ workers. Redis holds stage checkpoints and WebSockets report progress to editors.`,
    ...products.flatMap((product) => ["", productFull(product)]),
    "",
  ].join("\n");
}
