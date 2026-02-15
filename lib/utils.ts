import { collections, products } from "./data";
import type { Collection, Product } from "./types";

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getProductsByCollection(collectionSlug: string): Product[] {
  return products.filter((p) => p.collection === collectionSlug);
}

export function getProductBySlug(collectionSlug: string, productSlug: string): Product | undefined {
  return products.find(
    (p) => p.collection === collectionSlug && p.slug === productSlug
  );
}
