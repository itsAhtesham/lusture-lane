"use client";

import Image from "next/image";
import FadeIn from "./ui/FadeIn";

export default function BrandStory() {
  return (
    <section id="story" className="py-24 max-md:py-16 bg-champagne/40">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <FadeIn direction="left">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&h=1000&fit=crop"
                alt="LustreLane editorial"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn direction="right">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">
              Our Story
            </p>
            <h2 className="font-heading text-[2.625rem] max-md:text-[1.75rem] tracking-wide text-charcoal leading-snug">
              Crafted with Love, Worn with Pride
            </h2>
            <div className="mt-8 space-y-5 font-body text-soft-gray leading-[1.7]">
              <p>
                At LustreLane, we believe that luxury isn&apos;t defined by price
                — it&apos;s defined by how a piece makes you feel. Born from a
                passion for accessible elegance, we craft jewelry that captures
                the essence of high-end design without the high-end price tag.
              </p>
              <p>
                Every piece in our collection is thoughtfully designed,
                meticulously crafted, and made to be cherished. From everyday
                sparkle to bridal brilliance, LustreLane is where your story
                meets timeless beauty.
              </p>
            </div>
            <p className="mt-8 font-heading italic text-gold text-lg">
              — LustreLane
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
