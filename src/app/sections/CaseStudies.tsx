"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Megaphone, Rocket, type LucideIcon } from "lucide-react";
import Eyebrow from "../components/Eyebrow";

type Metric = {
  value: string;
  label: string;
  /** "result" is something we measured for the client; "benchmark" is a published industry figure */
  kind: "result" | "benchmark";
};

type CaseStudy = {
  client: string;
  category: string;
  title: string;
  href?: string;
  icon: LucideIcon;
  steps: { label: string; text: string }[];
  metrics: Metric[];
};

const caseStudies: CaseStudy[] = [
  {
    client: "Automate Lab",
    category: "SaaS & Automation Studio",
    title: "Automate Lab Lead Generation",
    href: "https://www.automatelab.in/",
    icon: Rocket,
    steps: [
      {
        label: "Problem",
        text: "Needed a steady flow of qualified enquiries.",
      },
      {
        label: "Solution",
        text: "Sharper positioning and targeted product marketing.",
      },
      {
        label: "Process",
        text: "Research → Positioning → Campaigns → Follow-up",
      },
      {
        label: "Result",
        text: "50 leads for its product and automation services.",
      },
    ],
    metrics: [
      { value: "50", label: "Leads generated", kind: "result" },
      {
        value: "3.8%",
        label: "SaaS landing-page conversion",
        kind: "benchmark",
      },
    ],
  },
  {
    client: "Open Fold Pvt Ltd",
    category: "Product Marketing",
    title: "Open Fold Product Launch",
    icon: Megaphone,
    steps: [
      {
        label: "Problem",
        text: "A young brand needing awareness from a standing start.",
      },
      {
        label: "Solution",
        text: "Clear messaging and creative tailored to each channel.",
      },
      {
        label: "Process",
        text: "Research → Messaging → Creative → Launch",
      },
      {
        label: "Result",
        text: "Product visibility and a foundation to keep growing.",
      },
    ],
    metrics: [
      {
        value: "6.6%",
        label: "Median landing-page conversion",
        kind: "benchmark",
      },
      {
        value: "12%",
        label: "Paid social landing-page conversion",
        kind: "benchmark",
      },
    ],
  },
];

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="relative py-28 md:py-36 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <Eyebrow className="mb-5">Case Studies</Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              Results that{" "}
              <span className="font-serif italic font-normal text-accent">
                speak for us.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-muted leading-relaxed max-w-md lg:text-right"
          >
            How we take products to market and turn attention into a qualified
            pipeline for the brands we partner with.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.client}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="group flex flex-col rounded-3xl bg-white/80 border border-line p-3 hover:bg-white hover:border-accent/30 hover:-translate-y-2 hover:card-shadow-lg transition-all duration-500"
            >
              {/* Blue header panel, same language as the hero */}
              <div className="relative overflow-hidden rounded-[1.25rem] bg-accent-panel p-5">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(70%_80%_at_20%_0%,rgba(255,255,255,0.22),transparent)]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 text-white/[0.08] bg-[linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_80%_80%_at_70%_30%,black_20%,transparent_80%)]"
                />

                <div className="relative flex items-center gap-4">
                  {/* Raised icon tile, as in the Process cards */}
                  <div className="relative w-12 h-12 shrink-0">
                    <div className="absolute inset-0 translate-y-1 rounded-xl bg-accent-deep/70" />
                    <div className="relative w-12 h-12 rounded-xl bg-white flex items-center justify-center text-accent shadow-[0_10px_30px_-12px_rgba(10,16,80,0.6)] group-hover:-translate-y-0.5 transition-transform duration-300">
                      <study.icon size={20} />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70 mb-1">
                      {study.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold leading-tight text-white">
                      {study.title}
                    </h3>
                  </div>

                  {study.href && (
                    <a
                      href={study.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${study.client}`}
                      className="shrink-0 self-start w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-accent transition-colors"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>

              {/* Problem → Result, numbered like the rest of the site */}
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-4 px-3 sm:px-4 pt-5 pb-1 flex-1">
                {study.steps.map((step, i) => (
                  <li key={step.label}>
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="font-display text-sm font-bold text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px w-5 bg-accent/30" />
                      <span className="font-display text-sm font-bold text-foreground">
                        {step.label}
                      </span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-5 rounded-2xl bg-accent-light border border-accent/10 grid grid-cols-2 divide-x divide-accent/15">
                {study.metrics.map((metric) => (
                  <div key={metric.label} className="px-5 py-4">
                    <span
                      className={`block font-display text-3xl sm:text-4xl font-bold tracking-tight ${
                        metric.kind === "result"
                          ? "text-gradient"
                          : "text-foreground"
                      }`}
                    >
                      {metric.value}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-muted">
                      {metric.label}
                    </span>
                    <span
                      className={`mt-2 inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        metric.kind === "result"
                          ? "bg-accent text-white"
                          : "bg-white border border-line text-muted"
                      }`}
                    >
                      {metric.kind === "result"
                        ? "Client result"
                        : "Industry benchmark"}
                    </span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
