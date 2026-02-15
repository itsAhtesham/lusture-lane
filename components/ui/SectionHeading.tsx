import FadeIn from "./FadeIn";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <FadeIn className="text-center mb-16">
      <h2 className="font-heading text-[2.625rem] max-md:text-[1.75rem] tracking-wide text-charcoal">
        {title}
      </h2>
      <div className="w-16 h-[2px] bg-gold mx-auto mt-4" />
      {subtitle && (
        <p className="mt-4 text-soft-gray font-body max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}
