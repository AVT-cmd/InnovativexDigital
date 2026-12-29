import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

export function WhatsAppFloat() {
  return (
    <a
      href={SITE_CONFIG.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Innovative X Digital on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-105 hover:bg-[#1FB858] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-7 w-7 fill-white text-white" />
    </a>
  );
}
