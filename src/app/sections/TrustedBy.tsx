"use client";

import { motion } from "framer-motion";

const brands = [
  "CUMMINS",
  "TATA",
  "AIIMS PATNA",
  "AONIX",
  "AEGIXCORE",
  "DEFENCEVR",
  "NURSINGVR",
];

export default function TrustedBy() {
  // Two copies back-to-back so the strip loops seamlessly at -50%
  const track = [...brands, ...brands];

  return (
    <section className="relative py-14">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-muted mb-8 px-6"
      >
        Trusted by innovative brands
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {track.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              aria-hidden={i >= brands.length || undefined}
              className="flex items-center gap-10 md:gap-16 pr-10 md:pr-16 text-lg md:text-2xl font-display font-bold tracking-wider text-foreground/30 hover:text-accent transition-colors whitespace-nowrap"
            >
              {brand}
              <span className="text-accent/30 text-base">✦</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
