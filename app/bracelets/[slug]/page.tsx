import type { Metadata } from "next";
import ProductDetailPage from "@/components/ProductDetailPage";
import { getProductsByCollection, getProductBySlug, getCollectionBySlug } from "@/lib/utils";

export function generateStaticParams() {
  return getProductsByCollection("bracelets").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug("bracelets", slug);
  const collection = getCollectionBySlug("bracelets");
  return {
    title: product ? `${product.name} | ${collection?.name} | LustreLane` : "Product Not Found",
    description: product?.description,
  };
}

export default async function BraceletsProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetailPage collectionSlug="bracelets" productSlug={slug} />;
}
