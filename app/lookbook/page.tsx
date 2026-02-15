import type { Metadata } from "next";
import CollectionBanner from "@/components/CollectionBanner";
import Breadcrumb from "@/components/Breadcrumb";
import Lookbook from "@/components/Lookbook";

export const metadata: Metadata = {
  title: "Lookbook | LustreLane",
  description: "Explore our editorial jewelry lookbook — styled pieces captured in their finest light.",
};

export default function LookbookPage() {
  return (
    <>
      <CollectionBanner
        name="The Lookbook"
        tagline="Styled Pieces, Captured Beautifully"
        bannerImage="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1600&h=600&fit=crop"
      />
      <Breadcrumb items={[{ label: "Lookbook" }]} />
      <Lookbook />
    </>
  );
}
