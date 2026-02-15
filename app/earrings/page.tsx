import type { Metadata } from "next";
import CollectionPage from "@/components/CollectionPage";

export const metadata: Metadata = {
  title: "Earrings | LustreLane",
  description: "From subtle studs to statement chandeliers, discover earrings that capture light and turn heads.",
};

export default function EarringsPage() {
  return <CollectionPage slug="earrings" />;
}
