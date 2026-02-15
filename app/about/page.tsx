import type { Metadata } from "next";
import CollectionBanner from "@/components/CollectionBanner";
import Breadcrumb from "@/components/Breadcrumb";
import BrandStory from "@/components/BrandStory";

export const metadata: Metadata = {
  title: "About Us | LustreLane",
  description: "Discover the story behind LustreLane — fine artificial jewelry crafted with love for the modern woman.",
};

export default function AboutPage() {
  return (
    <>
      <CollectionBanner
        name="Our Story"
        tagline="Crafted with Love, Worn with Pride"
        bannerImage="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1600&h=600&fit=crop"
      />
      <Breadcrumb items={[{ label: "About" }]} />
      <BrandStory />
    </>
  );
}
