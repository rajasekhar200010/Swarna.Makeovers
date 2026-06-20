"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Sparkles, X } from "lucide-react";
import { useState } from "react";

const suggestions = [
  "Best bridal package?",
  "Do you travel for events?",
  "Can I book via WhatsApp?"
];

const replies: Record<string, string> = {
  "Best bridal package?":
    "Our Premium Bridal Package is most popular. It includes HD/airbrush makeup, hairstyling, draping, lashes, and touch-up support.",
  "Do you travel for events?":
    "Yes. We travel across Mumbai and destination wedding venues across India with travel charges based on distance.",
  "Can I book via WhatsApp?":
    "Absolutely. Tap the WhatsApp button and share your event date, location, and preferred time."
};

export function BookingAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<string[]>([
    "Hi, I am your booking assistant. Ask me anything about services or appointments."
  ]);

  const onAsk = (q: string) => {
    setMessages((prev) => [...prev, `You: ${q}`, `Assistant: ${replies[q]}`]);
  };

  return (
    <div className="fixed bottom-24 left-4 z-[75] sm:left-5">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="w-[300px] rounded-2xl border border-rosegold/30 bg-white p-4 shadow-luxe dark:bg-zinc-900"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold">Booking AI Assistant</p>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-44 space-y-2 overflow-y-auto pr-1 text-xs text-charcoal/80 dark:text-zinc-200">
              {messages.map((msg) => (
                <p key={msg}>{msg}</p>
              ))}
            </div>
            <div className="mt-3 space-y-2">
              {suggestions.map((item) => (
                <button
                  key={item}
                  onClick={() => onAsk(item)}
                  className="w-full rounded-lg border border-blush bg-blush/30 px-3 py-2 text-left text-xs transition hover:bg-blush/45"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="mt-3 inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-105"
      >
        <Bot className="h-4 w-4" />
        AI Assistant
        <Sparkles className="h-4 w-4 text-champagne" />
      </button>
    </div>
  );
}
