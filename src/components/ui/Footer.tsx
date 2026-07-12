import Logo from "./Logo";

const LINKS = [
  { label: "Prestations", href: "#services" },
  { label: "Réalisations", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-cream">
      <div className="max-w-content mx-auto px-6 md:px-10 py-12 md:py-16 grid gap-10 md:gap-12 md:grid-cols-3">
        <div>
          <Logo variant="light" />
          <p className="mt-4 font-body text-sm tracking-widest uppercase text-cream/60">
            Décoration · Événementiel · Service
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg text-gold-light mb-4">Liens rapides</h3>
          <ul className="space-y-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-body text-sm text-cream/70 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-gold-light mb-4">Contact</h3>
          <ul className="space-y-2 font-body text-sm text-cream/70">
            <li>📍 Libreville, Gabon</li>
            <li>
              <a href="tel:+24106140467" className="hover:text-gold-light transition-colors">
                📞 +241 06 14 04 67
              </a>
            </li>
            <li>
              <a
                href="mailto:ltrinityroyal@gmail.com"
                className="hover:text-gold-light transition-colors"
              >
                📧 ltrinityroyal@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="max-w-content mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs font-body text-cream/40">
          <p>© {new Date().getFullYear()} Trinity Royal. Tous droits réservés.</p>
          <p>Site réalisé par Chadrac Studio</p>
        </div>
      </div>
    </footer>
  );
}
