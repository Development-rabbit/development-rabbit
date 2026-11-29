"use client";

import { motion } from "framer-motion";
import { Compass, Map, PenTool, Code2, Rocket } from "lucide-react";
import Eyebrow from "../components/Eyebrow";

const steps = [
  {
    number: "01",
    title: "Discover",
    icon: Compass,
    description:
      "We explore your goals, audience, and vision to define the opportunity.",
  },
  {
    number: "02",
    title: "Strategize",
    icon: Map,
    description:
      "We map the project plan, tech stack, and experience strategy.",
  },
  {
    number: "03",
    title: "Design",
    icon: PenTool,
    description:
      "We craft interfaces, interactions, and aesthetics with usability in mind.",
  },
  {
    number: "04",
    title: "Develop",
    icon: Code2,
    description:
      "We build with precision using cutting-edge technologies.",
  },
  {
    number: "05",
    title: "Deliver",
    icon: Rocket,
    description:
      "We launch, optimize, and support the experience post go-live.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <Eyebrow className="mb-5">Our Process</Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              Precision at{" "}
              <span className="font-serif italic font-normal text-accent">
                every step.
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
            A proven process designed to turn your vision into powerful
            digital experiences.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connector running through the step badges */}
          <div className="absolute top-[3.25rem] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent hidden lg:block" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative rounded-3xl bg-white/70 border border-line p-6 backdrop-blur-sm hover:bg-white hover:border-accent/30 hover:-translate-y-2 hover:card-shadow-lg transition-all duration-500"
              >
                <div className="flex items-center justify-between mb-8">
                  {/* Raised badge — a small extruded tile */}
                  <div className="relative w-14 h-14">
                    <div className="absolute inset-0 translate-y-1.5 rounded-2xl bg-accent-deep" />
                    <div className="relative w-14 h-14 rounded-2xl bg-accent-panel flex items-center justify-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] group-hover:-translate-y-0.5 transition-transform duration-300">
                      <step.icon size={22} />
                    </div>
                  </div>
                  <span className="font-display text-4xl font-bold text-accent/15 group-hover:text-accent/30 transition-colors">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold mb-2">
                  {step.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
