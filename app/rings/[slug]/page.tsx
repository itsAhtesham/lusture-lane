import type { Metadata } from "next";
import ProductDetailPage from "@/components/ProductDetailPage";
import { getProductsByCollection, getProductBySlug, getCollectionBySlug } from "@/lib/utils";

export function generateStaticParams() {
  return getProductsByCollection("rings").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug("rings", slug);
  const collection = getCollectionBySlug("rings");
  return {
    title: product ? `${product.name} | ${collection?.name} | LustreLane` : "Product Not Found",
    description: product?.description,
  };
}

export default async function RingsProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetailPage collectionSlug="rings" productSlug={slug} />;
}
