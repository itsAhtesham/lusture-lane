import type { Metadata } from "next";
import CollectionBanner from "@/components/CollectionBanner";
import Breadcrumb from "@/components/Breadcrumb";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | LustreLane",
  description: "Get in touch with LustreLane. Reach out via WhatsApp, email, or our contact form.",
};

export default function ContactPage() {
  return (
    <>
      <CollectionBanner
        name="Get in Touch"
        tagline="We'd Love to Hear from You"
        bannerImage="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&h=600&fit=crop"
      />
      <Breadcrumb items={[{ label: "Contact" }]} />
      <ContactSection />
    </>
  );
}
