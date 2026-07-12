"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative h-[85vh] md:h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* TODO: remplacer par une vidéo/slideshow depuis /public/images/hero/ */}
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <div
          className="h-[130%] w-full"
          style={{
            background:
              "linear-gradient(135deg, #12234f 0%, #0D1B3E 55%, #060D1F 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 30%, #C9A84C 0, transparent 30%), radial-gradient(circle at 85% 70%, #C9A84C 0, transparent 30%)",
          }}
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-navy/60" />

      <motion.div
        variants={staggerContainer(0.15, 0.2)}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl"
      >
        <motion.span
          variants={staggerItem}
          className="flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-full border border-gold mb-6 font-display text-2xl md:text-3xl text-gold-light"
        >
          TR
        </motion.span>

        <motion.p
          variants={staggerItem}
          className="font-body text-xs md:text-sm tracking-[0.3em] uppercase text-gold-light/90 mb-4"
        >
          Join us — Trinity Royal vous accompagne
        </motion.p>

        <motion.h1
          variants={staggerItem}
          className="font-script text-6xl md:text-8xl text-cream leading-none mb-4"
        >
          Trinity Royal
        </motion.h1>

        <motion.div variants={staggerItem} className="w-20 h-px bg-gold mb-5" />

        <motion.p
          variants={staggerItem}
          className="font-body text-sm md:text-base tracking-[0.25em] uppercase text-cream/80 mb-6"
        >
          Décoration · Événementiel · Service
        </motion.p>

        <motion.p
          variants={staggerItem}
          className="font-display italic text-lg md:text-2xl text-cream/90 mb-10 max-w-xl"
        >
          &laquo; Chaque mariage est une œuvre d&apos;art. Nous en sommes les
          artistes. &raquo;
        </motion.p>

        <motion.div
          variants={staggerItem}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button onClick={() => scrollTo("#services")} className="btn-gold">
            Découvrir nos prestations
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="btn-outline-gold"
          >
            Nous contacter
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
