"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function LuxuryLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[90] grid place-items-center bg-ivory"
        >
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.2 }}
              className="mx-auto h-14 w-14 rounded-full border-2 border-rosegold border-t-transparent"
            />
            <p className="mt-4 text-sm uppercase tracking-[0.35em] text-charcoal/70">
              Swarna Makeovers
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
