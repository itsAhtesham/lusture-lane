import type { Metadata } from "next";
import CollectionPage from "@/components/CollectionPage";

export const metadata: Metadata = {
  title: "Necklaces | LustreLane",
  description: "Elegant chains, pendants, and statement collars designed for every occasion and outfit.",
};

export default function NecklacesPage() {
  return <CollectionPage slug="necklaces" />;
}
