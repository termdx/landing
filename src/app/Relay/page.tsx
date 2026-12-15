import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { getProduct, productMetadata } from "@/lib/products";

// The route stays capital-R: it is the canonical URL in the metadata below,
// and src/proxy.ts 308s the lowercase alias to it.
const product = getProduct("Relay");

export const metadata: Metadata = productMetadata(product);

export default function RelayPage() {
  return <ProductPage product={product} />;
}
