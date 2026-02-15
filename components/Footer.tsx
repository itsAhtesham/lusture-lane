import Link from "next/link";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

const aboutLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Contact", href: "/contact" },
];

const collectionLinks = [
  { label: "Earrings", href: "/earrings" },
  { label: "Necklaces", href: "/necklaces" },
  { label: "Bracelets", href: "/bracelets" },
  { label: "Rings", href: "/rings" },
  { label: "Bridal", href: "/bridal" },
];

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/lustrelane", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com/lustrelane", label: "Facebook" },
  { icon: MessageCircle, href: "https://wa.me/910000000000", label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/70 pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="font-heading text-2xl tracking-wider text-gold mb-4 block">
              LustreLane
            </Link>
            <p className="font-body text-sm leading-relaxed text-white/50">
              Fine artificial jewelry crafted for the modern woman. Where
              elegance meets everyday sparkle.
            </p>
          </div>

          {/* About links */}
          <div>
            <h4 className="font-heading text-sm tracking-wider text-white mb-4">
              About
            </h4>
            <ul className="space-y-2">
              {aboutLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/50 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections links */}
          <div>
            <h4 className="font-heading text-sm tracking-wider text-white mb-4">
              Collections
            </h4>
            <ul className="space-y-2">
              {collectionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/50 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm tracking-wider text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:hello@lustrelane.com" className="font-body text-sm text-white/50 hover:text-gold transition-colors">
                  hello@lustrelane.com
                </a>
              </li>
              <li>
                <span className="font-body text-sm text-white/50">
                  +91 00000 00000
                </span>
              </li>
              <li>
                <span className="font-body text-sm text-white/50">
                  Mumbai, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Socials + bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/40">
            &copy; 2026 LustreLane. All rights reserved. Crafted with elegance.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-white/40 hover:text-gold transition-colors"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
