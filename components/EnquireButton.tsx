import { MessageCircle } from "lucide-react";

interface EnquireButtonProps {
  productName: string;
  collectionName: string;
}

export default function EnquireButton({ productName, collectionName }: EnquireButtonProps) {
  const message = encodeURIComponent(
    `Hi! I'm interested in the "${productName}" from the ${collectionName} collection at LustreLane. Could you share more details?`
  );
  const whatsappUrl = `https://wa.me/910000000000?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-3 font-body text-sm font-medium tracking-wide transition-colors"
    >
      <MessageCircle size={18} />
      Enquire on WhatsApp
    </a>
  );
}
