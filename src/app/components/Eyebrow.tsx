interface EyebrowProps {
  children: React.ReactNode;
  /** "light" for the page background, "dark" for the blue accent panels */
  tone?: "light" | "dark";
  className?: string;
}

export default function Eyebrow({ children, tone = "light", className = "" }: EyebrowProps) {
  const toneClass =
    tone === "dark"
      ? "border-white/25 bg-white/10 text-white/85 backdrop-blur-sm"
      : "border-accent/15 bg-white/70 text-accent";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase ${toneClass} ${className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full animate-pulseGlow ${
          tone === "dark" ? "bg-white" : "bg-accent"
        }`}
      />
      {children}
    </span>
  );
}
