import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { getProduct, productMetadata } from "@/lib/products";

const product = getProduct("piper");

export const metadata: Metadata = productMetadata(product);

export default function PiperPage() {
  return <ProductPage product={product} />;
}
