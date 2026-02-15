import type { Metadata } from "next";
import CollectionPage from "@/components/CollectionPage";

export const metadata: Metadata = {
  title: "Bridal Collection | LustreLane",
  description: "Exquisite bridal sets and wedding jewelry that make your special day even more radiant.",
};

export default function BridalPage() {
  return <CollectionPage slug="bridal" />;
}
