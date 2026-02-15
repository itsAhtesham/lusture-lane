import type { Metadata } from "next";
import ProductDetailPage from "@/components/ProductDetailPage";
import { getProductsByCollection, getProductBySlug, getCollectionBySlug } from "@/lib/utils";

export function generateStaticParams() {
  return getProductsByCollection("earrings").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug("earrings", slug);
  const collection = getCollectionBySlug("earrings");
  return {
    title: product ? `${product.name} | ${collection?.name} | LustreLane` : "Product Not Found",
    description: product?.description,
  };
}

export default async function EarringsProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetailPage collectionSlug="earrings" productSlug={slug} />;
}
