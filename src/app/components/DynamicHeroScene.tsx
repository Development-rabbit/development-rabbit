"use client";

import dynamic from "next/dynamic";
import type { SceneVariant } from "./HeroScene";

// WebGL only runs in the browser, so the scene loads after the page renders.
// The glow placeholder holds the space so nothing shifts when it arrives.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-48 h-48 rounded-full bg-white/25 blur-3xl animate-pulseGlow" />
    </div>
  ),
});

export default function DynamicHeroScene({
  variant = "hero",
  className = "",
}: {
  variant?: SceneVariant;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <HeroScene variant={variant} />
    </div>
  );
}
