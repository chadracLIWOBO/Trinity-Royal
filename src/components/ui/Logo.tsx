interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

// TODO: remplacer par /public/logo.png (upload du logo officiel Trinity Royal) via next/image
export default function Logo({ variant = "light", className = "" }: LogoProps) {
  const ring = variant === "light" ? "border-gold" : "border-navy";
  const text = variant === "light" ? "text-gold-light" : "text-navy";
  const sub = variant === "light" ? "text-cream" : "text-navy";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${ring} font-display text-lg ${text}`}
      >
        TR
      </span>
      <span className={`font-display text-lg tracking-[0.15em] uppercase ${sub}`}>
        Trinity Royal
      </span>
    </div>
  );
}
