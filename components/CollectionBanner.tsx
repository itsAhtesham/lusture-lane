import Image from "next/image";

interface CollectionBannerProps {
  name: string;
  tagline: string;
  bannerImage: string;
}

export default function CollectionBanner({ name, tagline, bannerImage }: CollectionBannerProps) {
  return (
    <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
      <Image
        src={bannerImage}
        alt={name}
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 bg-charcoal/60" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-heading text-4xl md:text-5xl tracking-wide text-white">
          {name}
        </h1>
        <p className="font-body text-white/70 mt-3 text-lg max-w-lg">
          {tagline}
        </p>
      </div>
    </div>
  );
}
