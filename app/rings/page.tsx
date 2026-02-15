import type { Metadata } from "next";
import CollectionPage from "@/components/CollectionPage";

export const metadata: Metadata = {
  title: "Rings | LustreLane",
  description: "Cocktail rings, stacking bands, and statement pieces that speak volumes.",
};

export default function RingsPage() {
  return <CollectionPage slug="rings" />;
}
