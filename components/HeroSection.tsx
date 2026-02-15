"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import GoldButton from "./ui/GoldButton";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-charcoal overflow-hidden">
      {/* Decorative gold line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-gold/40 hidden lg:block" />

      <div className="max-w-[1280px] mx-auto px-6 min-h-screen grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center pt-28 pb-16 lg:pt-0 lg:pb-0">
        {/* Text content */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-4 justify-center lg:justify-start mb-8"
          >
            <div className="w-8 h-px bg-gold" />
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold-light">
              Fine Artificial Jewelry
            </p>
            <div className="w-8 h-px bg-gold" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-heading text-[3.5rem] max-lg:text-[2.5rem] max-md:text-[2rem] leading-[1.15] tracking-wide text-white"
          >
            Where Elegance
            <br />
            Meets Everyday
            <br />
            <span className="text-gold italic">Sparkle</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-body text-base text-white/60 mt-8 leading-relaxed max-w-md mx-auto lg:mx-0 font-light"
          >
            Discover handcrafted pieces that bring timeless luxury
            to your everyday moments
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <GoldButton href="/earrings">Explore Collection</GoldButton>
            <GoldButton
              href="/contact"
              variant="secondary"
              className="!text-white/80 !border-white/30 hover:!bg-white hover:!text-charcoal"
            >
              Contact Us
            </GoldButton>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-16 flex gap-12 justify-center lg:justify-start"
          >
            {[
              { value: "500+", label: "Designs" },
              { value: "10K+", label: "Happy Clients" },
              { value: "5", label: "Collections" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-xl text-gold">{stat.value}</p>
                <p className="font-body text-[11px] text-white/40 tracking-wider uppercase mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative flex items-center justify-center"
        >
          {/* Glowing ring behind the image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[80%] aspect-square rounded-full bg-gold/5 blur-3xl" />
          </div>

          <div className="relative w-full max-w-lg mx-auto">
            {/* Main image */}
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&h=1067&fit=crop"
                alt="LustreLane luxury jewelry"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 lg:-left-8 bg-charcoal border border-gold/30 rounded-2xl px-5 py-3 backdrop-blur-sm">
              <p className="font-heading text-sm text-gold italic">
                Handcrafted
              </p>
              <p className="font-body text-[10px] text-white/50 tracking-wider uppercase">
                with love
              </p>
            </div>

            {/* Decorative corner accents */}
            <div className="absolute -top-3 -right-3 w-16 h-16 border-t border-r border-gold/30 rounded-tr-3xl" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b border-r border-gold/30 rounded-br-3xl" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <p className="font-body text-[10px] text-white/30 tracking-[0.2em] uppercase">
          Scroll
        </p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-gold/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
