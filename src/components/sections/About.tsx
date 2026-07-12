"use client";

import { motion } from "framer-motion";
import Placeholder from "@/components/ui/Placeholder";
import Counter from "@/components/ui/Counter";
import { fadeUp, viewportOnce } from "@/lib/animations";

export default function About() {
  return (
    <section id="about" className="bg-cream py-14 sm:py-20 md:py-32">
      <div className="max-w-content mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-8 md:gap-20 items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          {/* TODO: remplacer par la photo principale équipe/décoration depuis /public/images/about/ */}
          <Placeholder ratio="4/3" label="Trinity Royal — L'équipe" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <p className="section-subtitle mb-3">Notre histoire</p>
          <h2 className="section-title mb-6">
            L&apos;excellence au service de votre bonheur
          </h2>
          <div className="space-y-4 font-body text-sm md:text-base text-ink/80 leading-relaxed">
            <p>
              Trinity Royal est une agence spécialisée dans la décoration et
              l&apos;organisation événementielle à Libreville, Gabon.
            </p>
            <p>
              Depuis notre création, nous accompagnons les couples les plus
              exigeants dans la réalisation de leur mariage de rêve — des
              pourparlers coutumiers à la grande réception, chaque espace est
              pensé, conçu et réalisé avec soin.
            </p>
            <p>
              Notre signature&nbsp;: l&apos;alliance entre les traditions
              gabonaises et une élégance contemporaine qui fait de chaque
              célébration un souvenir inoubliable.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-gold/30 pt-8">
            <Counter value={150} suffix="+" label="Mariages réalisés" />
            <Counter value={5} suffix="★" label="Satisfaction" />
            <Counter value={10} suffix="+" label="Ans d'expérience" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
