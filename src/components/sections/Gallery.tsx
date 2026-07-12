"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Placeholder from "@/components/ui/Placeholder";
import Lightbox from "@/components/ui/Lightbox";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const FILTERS = ["Tous", "Coutumier", "Civil", "Réception", "Cocktail"] as const;

// TODO: remplacer par les vraies photos du dossier /public/images/gallery/
const GALLERY_ITEMS = [
  { id: 1, label: "Pourparlers coutumiers", category: "Coutumier" },
  { id: 2, label: "Trônes des mariés", category: "Coutumier" },
  { id: 3, label: "Cérémonie civile", category: "Civil" },
  { id: 4, label: "Backdrop mairie", category: "Civil" },
  { id: 5, label: "Table d'honneur", category: "Réception" },
  { id: 6, label: "Décoration invités", category: "Réception" },
  { id: 7, label: "Bar à cocktail", category: "Cocktail" },
  { id: 8, label: "Salon extérieur", category: "Cocktail" },
  { id: 9, label: "Allée d'entrée", category: "Réception" },
  { id: 10, label: "Ciel étoilé", category: "Réception" },
  { id: 11, label: "Espace cadeaux", category: "Cocktail" },
  { id: 12, label: "Mur photo", category: "Coutumier" },
];

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Tous");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      filter === "Tous"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  return (
    <section id="gallery" className="bg-cream py-14 sm:py-20 md:py-32">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerItem}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <p className="section-subtitle mb-3">Portfolio</p>
          <h2 className="section-title mb-4">Nos créations</h2>
          <p className="font-body text-ink/60">
            Chaque mariage, une histoire unique
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 min-h-[48px] font-body text-xs tracking-widest uppercase transition-colors border ${
                filter === f
                  ? "bg-navy text-cream border-navy"
                  : "border-navy/20 text-navy/70 hover:border-gold hover:text-navy"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          key={filter}
          initial="hidden"
          animate="visible"
          variants={staggerContainer(0.06)}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {filtered.map((item, i) => (
            <motion.button
              key={item.id}
              variants={staggerItem}
              onClick={() => setLightboxIndex(i)}
              className="text-left"
            >
              <Placeholder ratio="4/3" label={item.label} className="hover:opacity-90 transition-opacity" />
            </motion.button>
          ))}
        </motion.div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
