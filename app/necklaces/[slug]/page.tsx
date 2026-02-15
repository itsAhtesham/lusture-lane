import type { Metadata } from "next";
import ProductDetailPage from "@/components/ProductDetailPage";
import { getProductsByCollection, getProductBySlug, getCollectionBySlug } from "@/lib/utils";

export function generateStaticParams() {
  return getProductsByCollection("necklaces").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug("necklaces", slug);
  const collection = getCollectionBySlug("necklaces");
  return {
    title: product ? `${product.name} | ${collection?.name} | LustreLane` : "Product Not Found",
    description: product?.description,
  };
}

export default async function NecklacesProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetailPage collectionSlug="necklaces" productSlug={slug} />;
}
