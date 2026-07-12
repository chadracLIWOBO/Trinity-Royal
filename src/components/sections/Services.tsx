"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const SERVICES = [
  {
    icon: "🕯️",
    title: "Espace Pourparlers Coutumiers",
    description:
      "Portail d'entrée, gazonnement, hutte des mariés, trônes, mur photo.",
  },
  {
    icon: "🥂",
    title: "Espace Cocktail",
    description:
      "Bar à cocktail, salons extérieurs, couloir décoratif, espace photo.",
  },
  {
    icon: "💍",
    title: "Réception — Table d'honneur",
    description: "Backdrop, mobilier, art floral, décoration table des mariés.",
  },
  {
    icon: "🌸",
    title: "Décoration Tables Invités",
    description:
      "Tables, chaises, nappes, art de table, bouquets floraux, bougies.",
  },
  {
    icon: "🎁",
    title: "Espace Remise de Cadeaux",
    description:
      "Mobilier, backdrop, embellissement floral, photographies géantes.",
  },
  {
    icon: "✨",
    title: "Embellissement Général",
    description:
      "Allée d'entrée, lumières, ciel étoilé, piste de danse, art floral.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-14 sm:py-20 md:py-32">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerItem}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 md:mb-16"
        >
          <p className="section-subtitle mb-3">Ce que nous offrons</p>
          <h2 className="section-title mb-4">Nos domaines d&apos;expertise</h2>
          <p className="font-body text-ink/60">
            De la décoration à la coordination complète
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer(0.1)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.title}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="group bg-cream border border-gold/25 p-8 transition-colors duration-300 hover:border-gold"
            >
              <span className="text-3xl">{service.icon}</span>
              <h3 className="mt-5 font-display text-xl text-navy leading-snug">
                {service.title}
              </h3>
              <p className="mt-3 font-body text-sm text-ink/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
