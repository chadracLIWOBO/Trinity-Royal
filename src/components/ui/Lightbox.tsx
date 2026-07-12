"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useCallback } from "react";
import Placeholder from "./Placeholder";

interface LightboxItem {
  id: number;
  label: string;
  category: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const item = items[index];

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
    },
    [index, items.length, onClose, onNavigate]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-dark/95 flex items-center justify-center px-4 py-10"
      >
        <button
          aria-label="Fermer"
          onClick={onClose}
          className="absolute top-6 right-6 h-12 w-12 flex items-center justify-center text-cream text-2xl hover:text-gold-light transition-colors"
        >
          ✕
        </button>

        <button
          aria-label="Précédent"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((index - 1 + items.length) % items.length);
          }}
          className="absolute left-2 md:left-6 h-12 w-12 flex items-center justify-center text-cream text-2xl hover:text-gold-light transition-colors"
        >
          ‹
        </button>

        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl"
        >
          <Placeholder ratio="4/3" label={item.label} />
          <p className="mt-4 text-center font-body text-xs tracking-[0.2em] uppercase text-cream/60">
            {item.category} — {index + 1} / {items.length}
          </p>
        </motion.div>

        <button
          aria-label="Suivant"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((index + 1) % items.length);
          }}
          className="absolute right-2 md:right-6 h-12 w-12 flex items-center justify-center text-cream text-2xl hover:text-gold-light transition-colors"
        >
          ›
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
