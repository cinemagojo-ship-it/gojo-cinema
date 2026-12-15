"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat({ whatsappNumber }: { whatsappNumber: string }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const { url } = buildWhatsAppUrl(whatsappNumber);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Gojo Cinema on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-emerald-500/40 bg-white/95 px-4 py-3 text-ink shadow-card backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white sm:bottom-7 sm:right-7"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white transition-colors group-hover:bg-white group-hover:text-emerald-600">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="text-xs font-bold uppercase tracking-[0.14em]">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
