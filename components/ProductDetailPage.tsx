import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumb from "./Breadcrumb";
import ProductGallery from "./ProductGallery";
import EnquireButton from "./EnquireButton";
import ProductCard from "./ProductCard";
import { getCollectionBySlug, getProductBySlug, getProductsByCollection } from "@/lib/utils";

interface ProductDetailPageProps {
  collectionSlug: string;
  productSlug: string;
}

export default function ProductDetailPage({ collectionSlug, productSlug }: ProductDetailPageProps) {
  const collection = getCollectionBySlug(collectionSlug);
  const product = getProductBySlug(collectionSlug, productSlug);

  if (!collection || !product) notFound();

  const relatedProducts = getProductsByCollection(collectionSlug)
    .filter((p) => p.slug !== productSlug)
    .slice(0, 4);

  return (
    <div className="pt-20">
      <Breadcrumb
        items={[
          { label: collection.name, href: `/${collectionSlug}` },
          { label: product.name },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-6 py-8">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <ProductGallery
            images={product.galleryImages}
            productName={product.name}
          />

          {/* Details */}
          <div className="flex flex-col">
            {product.isNewArrival && (
              <span className="inline-block self-start bg-gold text-charcoal font-body text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-4">
                New Arrival
              </span>
            )}

            <h1 className="font-heading text-3xl md:text-4xl tracking-wide text-charcoal">
              {product.name}
            </h1>

            <p className="font-body text-soft-gray mt-4 leading-relaxed">
              {product.longDescription}
            </p>

            {/* Details grid */}
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <span className="font-body text-xs tracking-wider uppercase text-gold min-w-[80px]">Material</span>
                <span className="font-body text-sm text-soft-gray">{product.material}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-body text-xs tracking-wider uppercase text-gold min-w-[80px]">Tone</span>
                <span className="font-body text-sm text-soft-gray capitalize">{product.colorTone}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-body text-xs tracking-wider uppercase text-gold min-w-[80px]">Occasions</span>
                <div className="flex flex-wrap gap-1.5">
                  {product.occasions.map((occ) => (
                    <span
                      key={occ}
                      className="font-body text-[10px] tracking-wider uppercase text-soft-gray bg-cream px-2.5 py-1 rounded-full"
                    >
                      {occ}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Styling tips */}
            <div className="mt-8">
              <h3 className="font-heading text-lg text-charcoal mb-3">Styling Tips</h3>
              <ul className="space-y-2">
                {product.stylingTips.map((tip, i) => (
                  <li key={i} className="font-body text-sm text-soft-gray flex items-start gap-2">
                    <span className="text-gold mt-1">&#9672;</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap gap-4">
              <EnquireButton
                productName={product.name}
                collectionName={collection.name}
              />
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-charcoal rounded-full px-6 py-3 font-body text-sm font-medium tracking-wide transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-light-gray">
            <h2 className="font-heading text-2xl tracking-wide text-charcoal text-center mb-10">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
