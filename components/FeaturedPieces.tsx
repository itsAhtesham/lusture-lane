"use client";

import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";
import { featuredPieces } from "@/lib/data";

export default function FeaturedPieces() {
  return (
    <section id="featured" className="py-24 max-md:py-16 bg-cream">
      <div className="max-w-[1280px] mx-auto px-6">
        <SectionHeading title="Featured Pieces" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-md:gap-4">
          {featuredPieces.map((piece, i) => (
            <FadeIn key={piece.slug} delay={i * 0.1}>
              <Link href={`/${piece.collection}/${piece.slug}`} className="group block">
                <div className="bg-warm-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={piece.image}
                      alt={piece.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-lg tracking-wide text-charcoal">
                      {piece.name}
                    </h3>
                    <p className="font-body text-sm italic text-soft-gray mt-2 leading-relaxed">
                      {piece.description}
                    </p>
                    <span className="inline-block mt-4 font-body text-sm text-gold group-hover:text-gold-dark transition-colors tracking-wide">
                      View Details &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
