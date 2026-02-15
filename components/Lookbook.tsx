"use client";

import Image from "next/image";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";
import { lookbookImages } from "@/lib/data";

export default function Lookbook() {
  return (
    <section id="lookbook" className="py-24 max-md:py-16 bg-ivory">
      <div className="max-w-[1280px] mx-auto px-6">
        <SectionHeading title="The Lookbook" />
        <div className="masonry-grid">
          {lookbookImages.map((img, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="group relative rounded-xl overflow-hidden cursor-pointer hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-shadow duration-500">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
