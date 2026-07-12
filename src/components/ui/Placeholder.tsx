interface PlaceholderProps {
  ratio?: "16/9" | "4/3" | "1/1" | "3/4" | "9/16";
  label?: string;
  className?: string;
  dark?: boolean;
}

const ratioClass: Record<string, string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
  "9/16": "aspect-[9/16]",
};

// TODO: remplacer par de vraies images depuis /public/images/... via next/image
export default function Placeholder({
  ratio = "4/3",
  label,
  className = "",
  dark = true,
}: PlaceholderProps) {
  return (
    <div
      className={`relative w-full overflow-hidden ${ratioClass[ratio]} ${className}`}
      style={{
        background: dark
          ? "linear-gradient(135deg, #0D1B3E 0%, #060D1F 100%)"
          : "linear-gradient(135deg, #12234f 0%, #0D1B3E 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #C9A84C 0, transparent 35%), radial-gradient(circle at 80% 80%, #C9A84C 0, transparent 35%)",
        }}
      />
      <div className="absolute inset-3 border border-gold/30" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="font-display text-4xl md:text-5xl text-gold-light tracking-wider">
          TR
        </span>
        {label && (
          <span className="font-body text-[10px] md:text-xs tracking-[0.2em] uppercase text-cream/50 px-4 text-center">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
