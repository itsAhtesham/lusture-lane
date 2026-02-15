import type { Metadata } from "next";
import CollectionPage from "@/components/CollectionPage";

export const metadata: Metadata = {
  title: "Bracelets | LustreLane",
  description: "Cuffs, bangles, and delicate chains that add a finishing touch to any ensemble.",
};

export default function BraceletsPage() {
  return <CollectionPage slug="bracelets" />;
}
