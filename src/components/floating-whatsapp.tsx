"use client";

import { MessageCircleHeart } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20book%20a%20makeup%20session"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[75] inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-105"
      aria-label="Book on WhatsApp"
    >
      <MessageCircleHeart className="h-5 w-5" />
      WhatsApp
    </a>
  );
}
