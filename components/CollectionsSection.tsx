"use client";

import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";
import { collections } from "@/lib/data";

export default function CollectionsSection() {
  return (
    <section id="collections" className="py-24 max-md:py-16 bg-ivory">
      <div className="max-w-[1280px] mx-auto px-6">
        <SectionHeading title="Our Collections" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-md:gap-4">
          {collections.map((col, i) => (
            <FadeIn key={col.slug} delay={i * 0.1}>
              <Link href={`/${col.slug}`} className="group block">
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer border border-transparent hover:border-gold transition-all duration-500">
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <h3 className="font-heading text-xl tracking-wide text-white">
                      {col.name}
                    </h3>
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
