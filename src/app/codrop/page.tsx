import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { getProduct, productMetadata } from "@/lib/products";

const product = getProduct("codrop");

export const metadata: Metadata = productMetadata(product);

export default function CodropPage() {
  return <ProductPage product={product} />;
}
