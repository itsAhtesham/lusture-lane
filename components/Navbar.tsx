"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { collections } from "@/lib/data";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileCollectionsOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isCollectionActive = collections.some((c) =>
    pathname.startsWith(`/${c.slug}`)
  );

  const linkClasses = (href: string) =>
    `font-body text-sm tracking-wide transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold after:transition-all ${
      isActive(href)
        ? `after:w-full ${scrolled ? "text-gold" : "text-gold"}`
        : `after:w-0 hover:after:w-full ${
            scrolled
              ? "text-charcoal/80 hover:text-gold"
              : "text-white/70 hover:text-gold"
          }`
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-sm shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between h-20">
        <Link
          href="/"
          className="font-heading text-2xl tracking-wider text-gold"
        >
          LustreLane
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {/* Home */}
          <Link href="/" className={linkClasses("/")}>
            Home
          </Link>

          {/* Collections dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCollectionsOpen(true)}
            onMouseLeave={() => setCollectionsOpen(false)}
          >
            <button
              className={`font-body text-sm tracking-wide transition-colors flex items-center gap-1 cursor-pointer relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold after:transition-all ${
                isCollectionActive
                  ? "after:w-full text-gold"
                  : `after:w-0 hover:after:w-full ${
                      scrolled
                        ? "text-charcoal/80 hover:text-gold"
                        : "text-white/70 hover:text-gold"
                    }`
              }`}
            >
              Collections
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  collectionsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 ${
                collectionsOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="bg-cream/98 backdrop-blur-md rounded-xl shadow-lg border border-light-gray/50 py-2 min-w-[200px]">
                {collections.map((col) => (
                  <Link
                    key={col.slug}
                    href={`/${col.slug}`}
                    className={`block px-5 py-2.5 font-body text-sm transition-colors ${
                      pathname.startsWith(`/${col.slug}`)
                        ? "text-gold bg-gold/5"
                        : "text-charcoal/80 hover:text-gold hover:bg-gold/5"
                    }`}
                  >
                    {col.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Other links */}
          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkClasses(link.href)}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden ${scrolled ? "text-charcoal" : "text-white"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 top-20 bg-cream/98 backdrop-blur-md transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center pt-12 gap-6">
          <Link
            href="/"
            className={`font-heading text-xl tracking-wide transition-colors ${
              pathname === "/" ? "text-gold" : "text-charcoal hover:text-gold"
            }`}
          >
            Home
          </Link>

          {/* Collections accordion */}
          <div className="flex flex-col items-center">
            <button
              onClick={() => setMobileCollectionsOpen(!mobileCollectionsOpen)}
              className={`font-heading text-xl tracking-wide transition-colors flex items-center gap-2 cursor-pointer ${
                isCollectionActive ? "text-gold" : "text-charcoal hover:text-gold"
              }`}
            >
              Collections
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  mobileCollectionsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`flex flex-col items-center gap-3 overflow-hidden transition-all duration-300 ${
                mobileCollectionsOpen ? "max-h-80 mt-4 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {collections.map((col) => (
                <Link
                  key={col.slug}
                  href={`/${col.slug}`}
                  className={`font-body text-base transition-colors ${
                    pathname.startsWith(`/${col.slug}`)
                      ? "text-gold"
                      : "text-soft-gray hover:text-gold"
                  }`}
                >
                  {col.name}
                </Link>
              ))}
            </div>
          </div>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-heading text-xl tracking-wide transition-colors ${
                isActive(link.href) ? "text-gold" : "text-charcoal hover:text-gold"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
