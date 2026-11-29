"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import DynamicHeroScene from "../components/DynamicHeroScene";
import Eyebrow from "../components/Eyebrow";

export default function CTA() {
  return (
    <section id="contact" className="relative px-3 sm:px-5 lg:px-8 py-4 md:py-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] bg-accent-panel noise shadow-[0_50px_120px_-50px_rgba(28,38,168,0.55)]"
      >
        {/* Glow accents */}
        <div
          aria-hidden
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/15 blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute -bottom-40 -right-24 w-[28rem] h-[28rem] rounded-full bg-accent-deep/60 blur-[130px] pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute inset-0 text-white/[0.07] bg-[linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_70%_at_75%_50%,black_20%,transparent_75%)] pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 grid lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="py-16 md:py-24 text-center lg:text-left">
            <Eyebrow tone="dark" className="mb-6">Ready when you are</Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-white mb-6">
              Let&apos;s build something{" "}
              <span className="font-serif italic font-normal">extraordinary</span>{" "}
              together.
            </h2>
            <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
              Tell us where you want to go — we&apos;ll design and build the
              immersive experience that gets you there.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="mailto:support@developmentrabbit.com"
                className="group inline-flex items-center justify-center gap-3 rounded-full pl-7 pr-2.5 py-2.5 font-display font-semibold text-sm bg-white text-accent hover:bg-white/90 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_18px_40px_-12px_rgba(10,16,80,0.5)]"
              >
                Book a Strategy Call
                <span className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight size={15} />
                </span>
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display font-semibold text-sm text-white border border-white/30 bg-white/5 backdrop-blur-sm hover:bg-white/15 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Mail size={16} />
                All contact options
              </a>
            </div>
          </div>

          <DynamicHeroScene variant="cta" className="h-[300px] sm:h-[360px] lg:h-[460px] -mt-6 lg:mt-0" />
        </div>
      </motion.div>
    </section>
  );
}
