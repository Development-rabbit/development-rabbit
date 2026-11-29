"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import DynamicHeroScene from "../components/DynamicHeroScene";
import Eyebrow from "../components/Eyebrow";

const stats = [
  { value: "100+", label: "Products shipped" },
  { value: "23+", label: "Brands trust us" },
  { value: "8", label: "Core services" },
];

// Glass labels that float around the 3D sculpture
const chips = [
  { label: "AR / VR Experiences", className: "top-[8%] left-[2%] sm:left-[6%]", delay: 0.9 },
  { label: "AI Agents", className: "top-[18%] right-[2%] sm:right-[4%]", delay: 1.05 },
  { label: "Data Annotation", className: "bottom-[14%] left-[4%] sm:left-[10%]", delay: 1.2 },
  { label: "Web & Embedded", className: "bottom-[6%] right-[4%] sm:right-[8%]", delay: 1.35 },
];

export default function Hero() {
  return (
    <section className="relative px-3 sm:px-5 lg:px-8 pt-[5.75rem] sm:pt-24 pb-4">
      <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] bg-accent-panel noise shadow-[0_50px_120px_-50px_rgba(28,38,168,0.55)]">
        {/* Depth: soft highlight, deep glow and a fading blueprint grid */}
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_60%_at_25%_0%,rgba(255,255,255,0.22),transparent)]" />
        <div aria-hidden className="absolute -bottom-40 -right-20 w-[520px] md:w-[720px] h-[520px] md:h-[720px] bg-accent-deep/50 rounded-full blur-[160px] pointer-events-none" />
        <div
          aria-hidden
          className="absolute inset-0 text-white/[0.07] bg-[linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black_20%,transparent_75%)] pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-8 sm:pt-10 lg:pt-12">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-4 items-center">
            {/* Copy */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-5"
              >
                <Eyebrow tone="dark">Immersive tech studio</Eyebrow>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0, 0, 0.2, 1] }}
                className="font-instrument text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-[-0.02em] text-white mb-6"
              >
                <span className="block font-sans text-sm sm:text-base font-medium leading-snug tracking-normal text-white/75 mb-4">
                  Development Rabbit — AR, VR, AI, Data Annotation &amp; Custom
                  Software Development Agency
                </span>
                You Dream,
                <br />
                We{" "}
                <span className="font-serif italic font-normal tracking-normal">
                  Design.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.7 }}
                className="text-base sm:text-lg text-white/75 max-w-xl leading-relaxed mb-9"
              >
                A premium development agency for visionary brands and
                high-growth companies. We design and build advanced AR, VR, and web
                experiences, label the data that trains your AI, and improve your
                SEO, GEO visibility.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full pl-7 pr-2.5 py-2.5 w-full sm:w-auto font-display font-semibold text-sm bg-white text-accent hover:bg-white/90 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_18px_40px_-12px_rgba(10,16,80,0.5)]"
                >
                  Book a Strategy Call
                  <span className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight size={15} />
                  </span>
                </a>
                <a
                  href="#work"
                  className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 w-full sm:w-auto font-display font-semibold text-sm text-white border border-white/30 bg-white/5 backdrop-blur-sm hover:bg-white/15 hover:-translate-y-0.5 transition-all duration-300"
                >
                  View Our Work
                  <ArrowUpRight size={17} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </motion.div>

              <motion.dl
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.7 }}
                className="mt-8 grid grid-cols-3 max-w-md divide-x divide-white/15 border-t border-white/15 pt-6"
              >
                {stats.map((stat) => (
                  <div key={stat.label} className="px-4 first:pl-0">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {stat.value}
                    </dd>
                    <dd className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-white/60">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* 3D sculpture */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 1.1, ease: [0, 0, 0.2, 1] }}
              className="relative h-[300px] sm:h-[400px] lg:h-[480px]"
            >
              <DynamicHeroScene className="h-full w-full" />

              {chips.map((chip) => (
                <motion.span
                  key={chip.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: chip.delay, duration: 0.6 }}
                  className={`absolute ${chip.className} pointer-events-none bg-white/15 border border-white/25 rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-white shadow-[0_10px_30px_-12px_rgba(10,16,80,0.6)]`}
                >
                  {chip.label}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Giant wordmark, cropped by the panel edge */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: [0, 0, 0.2, 1] }}
            aria-hidden
            className="select-none pointer-events-none text-center mt-6 sm:mt-8"
          >
            {/* Mobile: stacks into two lines */}
            <span className="block sm:hidden font-instrument font-bold leading-[0.8] tracking-[-0.04em] text-[clamp(2rem,10.5vw,3.5rem)] bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent translate-y-[14%]">
              DEVELOPMENT
              <br />
              RABBIT
            </span>

            {/* Desktop and up: stays on one line */}
            <span className="hidden sm:inline-block whitespace-nowrap font-instrument font-bold leading-[0.8] tracking-[-0.04em] text-[clamp(2.25rem,9vw,6.5rem)] bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent translate-y-[14%]">
              DEVELOPMENT RABBIT
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
