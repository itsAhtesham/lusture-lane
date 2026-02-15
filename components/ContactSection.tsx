"use client";

import { Instagram, Mail, MessageCircle } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";
import GoldButton from "./ui/GoldButton";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 max-md:py-16 bg-ivory">
      <div className="max-w-[1280px] mx-auto px-6">
        <SectionHeading
          title="Get in Touch"
          subtitle="Interested in a piece? We'd love to hear from you."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <FadeIn direction="left">
            <form
              className="space-y-6"
              onSubmit={(e) => e.preventDefault()}
            >
              {[
                { label: "Name", type: "text", placeholder: "Your name" },
                { label: "Email", type: "email", placeholder: "your@email.com" },
                { label: "Phone", type: "tel", placeholder: "+91 00000 00000" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block font-body text-sm text-charcoal mb-2">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 rounded-xl border border-light-gray bg-warm-white font-body text-sm text-charcoal placeholder:text-soft-gray/50 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="block font-body text-sm text-charcoal mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us what you're looking for..."
                  className="w-full px-4 py-3 rounded-xl border border-light-gray bg-warm-white font-body text-sm text-charcoal placeholder:text-soft-gray/50 focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>
              <GoldButton>Send Message</GoldButton>
            </form>
          </FadeIn>

          {/* Contact info */}
          <FadeIn direction="right">
            <div className="space-y-8 lg:pl-8">
              <div>
                <h3 className="font-heading text-xl text-charcoal mb-4">
                  Reach Us Directly
                </h3>
                <p className="font-body text-soft-gray leading-relaxed">
                  Prefer a direct conversation? Reach out through any of
                  these channels and we&apos;ll get back to you within 24 hours.
                </p>
              </div>

              <div className="space-y-5">
                <a
                  href="https://wa.me/910000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors group"
                >
                  <MessageCircle
                    size={24}
                    className="text-green-600"
                  />
                  <div>
                    <p className="font-body text-sm font-medium text-charcoal">
                      WhatsApp
                    </p>
                    <p className="font-body text-xs text-soft-gray">
                      Chat with us instantly
                    </p>
                  </div>
                </a>

                <a
                  href="https://instagram.com/lustrelane"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-pink-50 hover:bg-pink-100 transition-colors"
                >
                  <Instagram size={24} className="text-pink-600" />
                  <div>
                    <p className="font-body text-sm font-medium text-charcoal">
                      Instagram
                    </p>
                    <p className="font-body text-xs text-soft-gray">
                      @lustrelane
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:hello@lustrelane.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-champagne/30 hover:bg-champagne/50 transition-colors"
                >
                  <Mail size={24} className="text-gold" />
                  <div>
                    <p className="font-body text-sm font-medium text-charcoal">
                      Email
                    </p>
                    <p className="font-body text-xs text-soft-gray">
                      hello@lustrelane.com
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
