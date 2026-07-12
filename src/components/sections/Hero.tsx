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
      className="relative h-[80vh] sm:h-[85vh] md:h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* TODO: remplacer par une vraie photo/vidéo depuis /public/images/hero/ (ex: <Image src="/images/hero/hero-1.jpg" fill className="object-cover" />) */}
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <div
          className="h-[130%] w-full"
          style={{
            background:
              "linear-gradient(135deg, #16295c 0%, #0D1B3E 50%, #060D1F 100%)",
          }}
        />
        {/* lumières / bokeh dorés, simulent une soirée éclairée en attendant la vraie photo */}
        <div
          className="absolute inset-0"
          style={{
            filter: "blur(18px)",
            backgroundImage:
              "radial-gradient(circle at 12% 22%, rgba(232,201,122,0.9) 0, transparent 3%), radial-gradient(circle at 28% 14%, rgba(232,201,122,0.7) 0, transparent 2%), radial-gradient(circle at 45% 30%, rgba(201,168,76,0.6) 0, transparent 1.5%), radial-gradient(circle at 68% 12%, rgba(232,201,122,0.8) 0, transparent 2.5%), radial-gradient(circle at 85% 25%, rgba(232,201,122,0.85) 0, transparent 3%), radial-gradient(circle at 92% 55%, rgba(232,201,122,0.6) 0, transparent 2%), radial-gradient(circle at 78% 78%, rgba(201,168,76,0.65) 0, transparent 2.5%), radial-gradient(circle at 20% 75%, rgba(232,201,122,0.6) 0, transparent 2%), radial-gradient(circle at 50% 88%, rgba(201,168,76,0.5) 0, transparent 1.5%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 30%, #C9A84C 0, transparent 30%), radial-gradient(circle at 85% 70%, #C9A84C 0, transparent 30%)",
          }}
        />
        {/* grain subtil pour casser l'effet "plat" du placeholder */}
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-navy/55" />

      <motion.div
        variants={staggerContainer(0.12, 0.15)}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl"
      >
        <motion.span
          variants={staggerItem}
          className="flex h-14 w-14 sm:h-20 sm:w-20 md:h-24 md:w-24 items-center justify-center rounded-full border border-gold mb-3 sm:mb-5 md:mb-6 font-display text-base sm:text-2xl md:text-3xl text-gold-light"
        >
          TR
        </motion.span>

        <motion.p
          variants={staggerItem}
          className="font-body text-[10px] sm:text-xs md:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-gold-light/90 mb-2 sm:mb-3 md:mb-4"
        >
          Join us — Trinity Royal vous accompagne
        </motion.p>

        <motion.h1
          variants={staggerItem}
          className="font-script text-4xl sm:text-6xl md:text-8xl text-cream leading-none mb-2 sm:mb-3 md:mb-4"
        >
          Trinity Royal
        </motion.h1>

        <motion.div
          variants={staggerItem}
          className="w-12 sm:w-16 md:w-20 h-px bg-gold mb-3 sm:mb-4 md:mb-5"
        />

        <motion.p
          variants={staggerItem}
          className="font-body text-xs sm:text-sm md:text-base tracking-[0.15em] sm:tracking-[0.25em] uppercase text-cream/80 mb-3 sm:mb-5 md:mb-6"
        >
          Décoration · Événementiel · Service
        </motion.p>

        <motion.p
          variants={staggerItem}
          className="font-display italic text-sm sm:text-lg md:text-2xl text-cream/90 mb-5 sm:mb-8 md:mb-10 max-w-xl px-2"
        >
          &laquo; Chaque mariage est une œuvre d&apos;art. Nous en sommes les
          artistes. &raquo;
        </motion.p>

        <motion.div
          variants={staggerItem}
          className="flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4"
        >
          <button
            onClick={() => scrollTo("#services")}
            className="btn-gold text-[11px] sm:text-xs md:text-sm px-5 sm:px-7 md:px-8 py-2.5 sm:py-3 md:py-3.5 min-h-[44px]"
          >
            Découvrir nos prestations
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="btn-outline-gold text-[11px] sm:text-xs md:text-sm px-5 sm:px-7 md:px-8 py-2.5 sm:py-3 md:py-3.5 min-h-[44px]"
          >
            Nous contacter
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
