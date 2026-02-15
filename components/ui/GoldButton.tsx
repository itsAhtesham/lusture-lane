import { ReactNode } from "react";
import Link from "next/link";

interface GoldButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  className?: string;
}

export default function GoldButton({
  children,
  variant = "primary",
  href,
  className = "",
}: GoldButtonProps) {
  const base =
    "inline-block rounded-full px-8 py-3 font-body text-sm font-medium tracking-wider uppercase transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-gold text-charcoal hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:scale-105",
    secondary:
      "border border-gold text-gold hover:bg-gold hover:text-charcoal",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return <button className={classes}>{children}</button>;
}
