"use client";

import { motion } from "framer-motion";
import { Target, Eye, Check } from "lucide-react";
import Eyebrow from "../components/Eyebrow";

const pillars = [
  {
    title: "Our Mission",
    icon: Target,
    text: "To deliver world-class digital solutions that convert everyday traffic into predictable sales pipelines for scaling businesses.",
  },
  {
    title: "Our Vision",
    icon: Eye,
    text: "To lead the digital space by pairing premium artistic aesthetics with elite technical frameworks to build enduring brand authority.",
  },
];

const achievements = [
  "Helped client brands secure over ₹50Cr in collective venture funding.",
  "Managed ₹10Cr+ in advertising budget with a consistent positive return.",
];

export default function Founder() {
  return (
    <section id="founder" className="relative py-28 md:py-36 overflow-hidden">
      <div
        aria-hidden
        className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-center">
        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative max-w-md w-full mx-auto lg:mx-0"
        >
          {/* Blue panel peeking out behind the photo, like the hero */}
          <div
            aria-hidden
            className="absolute -inset-3 sm:-inset-4 translate-x-4 translate-y-4 sm:translate-x-6 sm:translate-y-6 rounded-[2rem] bg-accent-panel"
          />
          <div className="relative rounded-[1.75rem] bg-white border border-line p-3 card-shadow-lg">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-accent-light">
              <img
                src="/team/tarun-bansal.webp"
                alt="Tarun Bansal, Founder and Chief Strategist at Development Rabbit"
                width={445}
                height={556}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="px-2 pt-4 pb-2 flex items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold leading-tight">
                  Tarun Bansal
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Founder &amp; Chief Strategist
                </p>
              </div>
            </div>
          </div>

          {/* Floating experience badge */}
          <div className="absolute -top-4 -left-3 sm:-left-5 bg-white rounded-2xl border border-line shadow-md px-4 py-3 -rotate-3">
            <span className="block font-display text-2xl font-bold text-gradient leading-none">
              12+
            </span>
            <span className="block mt-1 text-[11px] font-semibold text-muted">
              Years of experience
            </span>
          </div>
        </motion.div>

        {/* Story */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <Eyebrow className="mb-5">Founder&apos;s Vision</Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
              Built on strategy,{" "}
              <span className="font-serif italic font-normal text-accent">
                driven by results.
              </span>
            </h2>
            <p className="mt-6 text-muted leading-relaxed max-w-2xl">
              Tarun Bansal has over 12 years of core industry experience
              scaling Indian and international digital enterprises. Under his
              strategic direction, over 120 brands have achieved a
              high-performance digital presence, scaling their conversion
              channels and optimising marketing ROI.
            </p>
          </motion.div>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className="group rounded-3xl bg-white/80 border border-line p-5 hover:bg-white hover:border-accent/30 hover:-translate-y-1 hover:card-shadow-lg transition-all duration-500"
              >
                <div className="relative w-11 h-11 mb-4">
                  <div className="absolute inset-0 translate-y-1 rounded-xl bg-accent-deep" />
                  <div className="relative w-11 h-11 rounded-xl bg-accent-panel flex items-center justify-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                    <pillar.icon size={18} />
                  </div>
                </div>
                <h3 className="font-display text-lg font-bold mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 rounded-3xl bg-accent-light border border-accent/10 p-5 sm:p-6"
          >
            <h3 className="font-display text-lg font-bold mb-3">
              Key Achievements
            </h3>
            <ul className="space-y-2.5">
              {achievements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground/80 leading-relaxed">
                  <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-accent text-white flex items-center justify-center">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
