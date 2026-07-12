"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/animations";

const EVENT_TYPES = ["Coutumier", "Civil", "Religieux", "Autre"];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = data.get("name") as string;
    const phone = data.get("phone") as string;
    const email = data.get("email") as string;
    const eventType = data.get("eventType") as string;
    const date = data.get("date") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(`Demande de devis — ${name || "Nouveau contact"}`);
    const body = encodeURIComponent(
      `Nom & Prénom : ${name}\n` +
        `Téléphone / WhatsApp : ${phone}\n` +
        `Email : ${email}\n` +
        `Type d'événement : ${eventType}\n` +
        `Date prévue : ${date}\n\n` +
        `Message :\n${message}`
    );

    window.location.href = `mailto:ltrinityroyal@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-navy text-cream py-14 sm:py-20 md:py-32">
      <div className="max-w-content mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-10 lg:gap-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <p className="font-body text-sm tracking-[0.2em] uppercase text-gold-light/80 mb-3">
            Parlons de votre projet
          </p>
          <h2 className="font-display text-3xl md:text-5xl mb-8">
            Demandez votre devis
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                name="name"
                type="text"
                placeholder="Nom & Prénom"
                required
                className="bg-transparent border border-cream/25 px-4 py-3 min-h-[48px] font-body text-sm placeholder:text-cream/40 focus:border-gold outline-none transition-colors"
              />
              <input
                name="phone"
                type="tel"
                placeholder="Téléphone / WhatsApp *"
                required
                className="bg-transparent border border-cream/25 px-4 py-3 min-h-[48px] font-body text-sm placeholder:text-cream/40 focus:border-gold outline-none transition-colors"
              />
            </div>

            <input
              name="email"
              type="email"
              placeholder="Email"
              className="w-full bg-transparent border border-cream/25 px-4 py-3 min-h-[48px] font-body text-sm placeholder:text-cream/40 focus:border-gold outline-none transition-colors"
            />

            <div className="grid sm:grid-cols-2 gap-5">
              <select
                name="eventType"
                required
                defaultValue=""
                className="bg-transparent border border-cream/25 px-4 py-3 min-h-[48px] font-body text-sm text-cream/80 focus:border-gold outline-none transition-colors"
              >
                <option value="" disabled className="text-navy">
                  Type d&apos;événement
                </option>
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type} className="text-navy">
                    {type}
                  </option>
                ))}
              </select>
              <input
                name="date"
                type="date"
                className="bg-transparent border border-cream/25 px-4 py-3 min-h-[48px] font-body text-sm text-cream/80 focus:border-gold outline-none transition-colors"
              />
            </div>

            <textarea
              name="message"
              placeholder="Message libre"
              rows={4}
              className="w-full bg-transparent border border-cream/25 px-4 py-3 font-body text-sm placeholder:text-cream/40 focus:border-gold outline-none transition-colors resize-none"
            />

            <button type="submit" className="btn-gold w-full sm:w-auto">
              Envoyer ma demande
            </button>

            {submitted && (
              <p className="font-body text-xs text-gold-light">
                Votre client mail va s&apos;ouvrir pour finaliser l&apos;envoi.
              </p>
            )}
          </form>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="flex flex-col justify-center gap-8 border-t lg:border-t-0 lg:border-l border-cream/15 pt-10 lg:pt-0 lg:pl-16"
        >
          <div>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-light/80 mb-2">
              Adresse
            </p>
            <p className="font-display text-xl">📍 Libreville, Gabon</p>
          </div>
          <div>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-light/80 mb-2">
              Téléphone
            </p>
            <a href="tel:+24106140467" className="font-display text-xl hover:text-gold-light transition-colors">
              📞 +241 06 14 04 67
            </a>
          </div>
          <div>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-light/80 mb-2">
              WhatsApp
            </p>
            <a
              href="https://wa.me/24106140467"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xl hover:text-gold-light transition-colors"
            >
              💬 +241 06 14 04 67
            </a>
          </div>
          <div>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-gold-light/80 mb-2">
              Email
            </p>
            <a
              href="mailto:ltrinityroyal@gmail.com"
              className="font-display text-xl hover:text-gold-light transition-colors"
            >
              📧 ltrinityroyal@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
