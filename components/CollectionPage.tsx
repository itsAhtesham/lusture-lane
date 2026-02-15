import { notFound } from "next/navigation";
import Breadcrumb from "./Breadcrumb";
import CollectionBanner from "./CollectionBanner";
import CollectionProducts from "./CollectionProducts";
import { getCollectionBySlug, getProductsByCollection } from "@/lib/utils";

interface CollectionPageProps {
  slug: string;
}

export default function CollectionPage({ slug }: CollectionPageProps) {
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const products = getProductsByCollection(slug);

  return (
    <>
      <CollectionBanner
        name={collection.name}
        tagline={collection.tagline}
        bannerImage={collection.bannerImage}
      />
      <Breadcrumb items={[{ label: collection.name }]} />
      <CollectionProducts products={products} />
    </>
  );
}
