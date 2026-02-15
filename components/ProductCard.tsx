import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const href = `/${product.collection}/${product.slug}`;

  return (
    <Link href={href} className="group block">
      <div className="bg-warm-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {product.isNewArrival && (
            <span className="absolute top-3 left-3 bg-gold text-charcoal font-body text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full">
              New
            </span>
          )}
        </div>
        <div className="p-5">
          <h3 className="font-heading text-lg tracking-wide text-charcoal">
            {product.name}
          </h3>
          <p className="font-body text-sm italic text-soft-gray mt-1.5 leading-relaxed line-clamp-2">
            {product.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.occasions.slice(0, 3).map((occ) => (
              <span
                key={occ}
                className="font-body text-[10px] tracking-wider uppercase text-soft-gray bg-cream px-2 py-0.5 rounded-full"
              >
                {occ}
              </span>
            ))}
          </div>
          <span className="inline-block mt-3 font-body text-sm text-gold group-hover:text-gold-dark transition-colors tracking-wide">
            View Details &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
