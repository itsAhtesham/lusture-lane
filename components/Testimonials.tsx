"use client";

import { Star } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-24 max-md:py-16 bg-cream">
      <div className="max-w-[1280px] mx-auto px-6">
        <SectionHeading title="What Our Clients Say" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-warm-white rounded-2xl p-8 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="font-body italic text-soft-gray leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-heading text-charcoal text-sm">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-soft-gray mt-1">
                    {t.location}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
