export type Occasion = "everyday" | "party" | "wedding" | "formal" | "festive" | "date-night";

export type ColorTone = "gold" | "silver" | "rose-gold" | "pearl" | "multi";

export interface Collection {
  name: string;
  slug: string;
  image: string;
  bannerImage: string;
  tagline: string;
  description: string;
}

export interface Product {
  name: string;
  slug: string;
  collection: string; // collection slug
  description: string;
  longDescription: string;
  image: string;
  galleryImages: string[];
  occasions: Occasion[];
  colorTone: ColorTone;
  material: string;
  stylingTips: string[];
  isNewArrival: boolean;
}
