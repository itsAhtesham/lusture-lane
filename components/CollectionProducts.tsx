"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import type { Product, Occasion, ColorTone } from "@/lib/types";

interface CollectionProductsProps {
  products: Product[];
}

const occasionLabels: { value: Occasion; label: string }[] = [
  { value: "everyday", label: "Everyday" },
  { value: "party", label: "Party" },
  { value: "wedding", label: "Wedding" },
  { value: "formal", label: "Formal" },
  { value: "festive", label: "Festive" },
  { value: "date-night", label: "Date Night" },
];

const colorLabels: { value: ColorTone; label: string }[] = [
  { value: "gold", label: "Gold" },
  { value: "silver", label: "Silver" },
  { value: "rose-gold", label: "Rose Gold" },
  { value: "pearl", label: "Pearl" },
  { value: "multi", label: "Multi" },
];

export default function CollectionProducts({ products }: CollectionProductsProps) {
  const [selectedOccasion, setSelectedOccasion] = useState<Occasion | null>(null);
  const [selectedColor, setSelectedColor] = useState<ColorTone | null>(null);
  const [showNewOnly, setShowNewOnly] = useState(false);

  const availableOccasions = occasionLabels.filter((occ) =>
    products.some((p) => p.occasions.includes(occ.value))
  );
  const availableColors = colorLabels.filter((col) =>
    products.some((p) => p.colorTone === col.value)
  );
  const hasNewArrivals = products.some((p) => p.isNewArrival);

  const filtered = products.filter((p) => {
    if (selectedOccasion && !p.occasions.includes(selectedOccasion)) return false;
    if (selectedColor && p.colorTone !== selectedColor) return false;
    if (showNewOnly && !p.isNewArrival) return false;
    return true;
  });

  const clearFilters = () => {
    setSelectedOccasion(null);
    setSelectedColor(null);
    setShowNewOnly(false);
  };

  const hasActiveFilters = selectedOccasion || selectedColor || showNewOnly;

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-12">
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <span className="font-body text-sm text-soft-gray mr-1">Filter:</span>

        {/* Occasion filters */}
        {availableOccasions.map((occ) => (
          <button
            key={occ.value}
            onClick={() =>
              setSelectedOccasion(selectedOccasion === occ.value ? null : occ.value)
            }
            className={`font-body text-xs tracking-wider uppercase px-4 py-2 rounded-full border transition-colors cursor-pointer ${
              selectedOccasion === occ.value
                ? "bg-gold text-charcoal border-gold"
                : "border-light-gray text-soft-gray hover:border-gold hover:text-gold"
            }`}
          >
            {occ.label}
          </button>
        ))}

        <span className="w-px h-5 bg-light-gray mx-1" />

        {/* Color filters */}
        {availableColors.map((col) => (
          <button
            key={col.value}
            onClick={() =>
              setSelectedColor(selectedColor === col.value ? null : col.value)
            }
            className={`font-body text-xs tracking-wider uppercase px-4 py-2 rounded-full border transition-colors cursor-pointer ${
              selectedColor === col.value
                ? "bg-gold text-charcoal border-gold"
                : "border-light-gray text-soft-gray hover:border-gold hover:text-gold"
            }`}
          >
            {col.label}
          </button>
        ))}

        {hasNewArrivals && (
          <>
            <span className="w-px h-5 bg-light-gray mx-1" />
            <button
              onClick={() => setShowNewOnly(!showNewOnly)}
              className={`font-body text-xs tracking-wider uppercase px-4 py-2 rounded-full border transition-colors cursor-pointer ${
                showNewOnly
                  ? "bg-gold text-charcoal border-gold"
                  : "border-light-gray text-soft-gray hover:border-gold hover:text-gold"
              }`}
            >
              New Arrivals
            </button>
          </>
        )}

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="font-body text-xs text-gold hover:text-gold-dark transition-colors cursor-pointer ml-2"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Product grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="font-heading text-xl text-charcoal mb-2">No pieces found</p>
          <p className="font-body text-soft-gray">
            Try adjusting your filters to discover more pieces.
          </p>
          <button
            onClick={clearFilters}
            className="mt-4 font-body text-sm text-gold hover:text-gold-dark transition-colors cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
