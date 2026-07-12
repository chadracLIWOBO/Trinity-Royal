"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const STEPS = [
  {
    icon: "📞",
    title: "Premier contact",
    description:
      "Vous nous appelez ou remplissez le formulaire. On échange sur votre vision.",
  },
  {
    icon: "📋",
    title: "Devis personnalisé",
    description:
      "Nous élaborons une proposition sur mesure selon vos espaces et vos envies.",
  },
  {
    icon: "✅",
    title: "Validation & Contrat",
    description: "Vous validez le devis, on signe le contrat. Le rêve prend forme.",
  },
  {
    icon: "🎊",
    title: "Jour J",
    description: "Nous gérons tout. Vous profitez. Vos invités s'émerveillent.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="bg-white py-14 sm:py-20 md:py-32">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerItem}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 md:mb-20"
        >
          <p className="section-subtitle mb-3">Notre méthode</p>
          <h2 className="section-title">Comment ça se passe ?</h2>
        </motion.div>

        <div ref={ref} className="relative">
          {/* desktop horizontal line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-navy/10">
            <motion.div style={{ width: lineWidth }} className="h-px bg-gold" />
          </div>
          {/* mobile vertical line */}
          <div className="md:hidden absolute top-0 bottom-0 left-8 w-px bg-navy/10">
            <motion.div style={{ height: lineHeight }} className="w-px bg-gold" />
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer(0.15)}
            className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6"
          >
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                variants={staggerItem}
                className="relative flex md:flex-col items-start md:items-center gap-5 md:gap-0 md:text-center"
              >
                <span className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cream border-2 border-gold text-2xl">
                  {step.icon}
                </span>
                <div className="md:mt-6">
                  <p className="font-body text-xs tracking-widest uppercase text-gold mb-1">
                    Étape {i + 1}
                  </p>
                  <h3 className="font-display text-xl text-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-ink/70 leading-relaxed max-w-[26ch] md:mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
