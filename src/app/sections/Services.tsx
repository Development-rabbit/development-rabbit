"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Box,
  Glasses,
  Globe,
  Sparkles,
  Bot,
  Lightbulb,
  TrendingUp,
  SearchCheck,
  Tags,
  Magnet,
  UserPlus,
  ArrowUpRight,
  ArrowRight,
  X,
  type LucideIcon,
} from "lucide-react";
import TiltCard from "../components/TiltCard";
import Eyebrow from "../components/Eyebrow";
import { projects } from "../data/projects";
import type { ServiceId } from "../data/services";

function ArMockup() {
  return (
    <div className="relative h-40 mb-6 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 border border-line overflow-hidden shadow-inner">
      {/* dot-grid texture */}
      <div className="absolute inset-0 text-white/25 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* mesh glow blobs */}
      <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-cyan-300/40 blur-2xl" />
      <div className="absolute -bottom-8 -right-4 w-28 h-28 rounded-full bg-blue-800/30 blur-2xl" />

      {/* scan corners */}
      <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-white/50 rounded-tl-md" />
      <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-white/50 rounded-tr-md" />
      <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-white/50 rounded-bl-md" />
      <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-white/50 rounded-br-md" />

      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-1">
        <div className="absolute w-14 h-14 rounded-xl bg-white/40 blur-lg" />
        <div className="relative w-14 h-14 rounded-xl bg-white shadow-lg border border-line flex items-center justify-center rotate-6">
          <Box size={24} className="text-blue-600" />
        </div>
      </div>

      <div className="absolute -bottom-2 -right-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-line px-3 py-1.5 flex items-center gap-1.5 -rotate-3 transition-transform duration-500 group-hover:rotate-0">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
        </span>
        <span className="text-[10px] font-semibold text-foreground">
          Live Preview
        </span>
      </div>
    </div>
  );
}

function VrMockup() {
  return (
    <div className="relative h-40 mb-6 rounded-2xl bg-gradient-to-br from-violet-600 via-purple-500 to-fuchsia-400 border border-line overflow-hidden flex items-center justify-center shadow-inner">
      {/* diagonal stripe texture */}
      <div className="absolute inset-0 text-white/10 bg-[repeating-linear-gradient(45deg,currentColor_0px,currentColor_1px,transparent_1px,transparent_12px)]" />

      {/* mesh glow blobs */}
      <div className="absolute -top-8 right-6 w-24 h-24 rounded-full bg-fuchsia-300/40 blur-2xl" />
      <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-purple-800/30 blur-2xl" />

      <div className="absolute w-24 h-16 rounded-xl bg-white/30 border border-white/40 shadow-sm rotate-[-10deg] -translate-x-10" />
      <div className="absolute w-24 h-16 rounded-xl bg-white/60 border border-white/50 shadow-sm rotate-6 translate-x-9 translate-y-2" />

      <div className="relative z-10 w-16 h-16 rounded-2xl bg-white shadow-lg border border-line flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
        <Glasses size={26} className="text-violet-600" />
      </div>

      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-full shadow-md border border-line w-9 h-9 flex items-center justify-center rotate-6 transition-transform duration-500 group-hover:rotate-0">
        <Sparkles size={14} className="text-violet-600" />
      </div>

      <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-line px-3 py-1.5 -rotate-3 transition-transform duration-500 group-hover:rotate-0">
        <span className="text-[10px] font-semibold text-foreground">
          360° View
        </span>
      </div>
    </div>
  );
}

function AiAgentMockup() {
  return (
    <div className="relative h-40 mb-6 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-yellow-400 border border-line overflow-hidden shadow-inner">
      {/* node-grid texture */}
      <div className="absolute inset-0 text-white/20 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px]" />

      {/* mesh glow blobs */}
      <div className="absolute -top-8 -right-6 w-24 h-24 rounded-full bg-yellow-200/40 blur-2xl" />
      <div className="absolute -bottom-6 -left-8 w-28 h-28 rounded-full bg-orange-800/30 blur-2xl" />

      {/* orbiting nodes representing an agent's workflow */}
      <span className="absolute top-8 left-9 w-1.5 h-1.5 rounded-full bg-white/70" />
      <span className="absolute top-14 right-10 w-1.5 h-1.5 rounded-full bg-white/70" />
      <span className="absolute bottom-16 left-16 w-1.5 h-1.5 rounded-full bg-white/70" />

      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-1">
        <div className="absolute w-14 h-14 rounded-xl bg-white/40 blur-lg" />
        <div className="relative w-14 h-14 rounded-xl bg-white shadow-lg border border-line flex items-center justify-center -rotate-6">
          <Bot size={24} className="text-orange-600" />
        </div>
      </div>

      <div className="absolute -bottom-2 -right-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-line px-3 py-1.5 flex items-center gap-1.5 -rotate-3 transition-transform duration-500 group-hover:rotate-0">
        <span className="flex items-center gap-0.5">
          <span className="w-1 h-1 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.3s]" />
          <span className="w-1 h-1 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.15s]" />
          <span className="w-1 h-1 rounded-full bg-orange-500 animate-bounce" />
        </span>
        <span className="text-[10px] font-semibold text-foreground">
          Agent Active
        </span>
      </div>
    </div>
  );
}

function DataAnnotationMockup() {
  return (
    <div className="relative h-40 mb-6 rounded-2xl bg-gradient-to-br from-rose-600 via-pink-500 to-orange-300 border border-line overflow-hidden shadow-inner">
      {/* pixel-grid texture */}
      <div className="absolute inset-0 text-white/15 bg-[linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* mesh glow blobs */}
      <div className="absolute -top-8 -left-6 w-24 h-24 rounded-full bg-pink-200/40 blur-2xl" />
      <div className="absolute -bottom-8 -right-6 w-28 h-28 rounded-full bg-rose-900/30 blur-2xl" />

      {/* bounding boxes being labelled */}
      <div className="absolute top-6 left-6 w-20 h-16 rounded-md border-2 border-white/90 transition-transform duration-500 group-hover:-translate-y-1">
        <span className="absolute -top-2.5 left-1 bg-white rounded px-1.5 text-[9px] font-semibold text-rose-600">
          car 0.98
        </span>
      </div>
      <div className="absolute top-12 right-8 w-14 h-20 rounded-md border-2 border-dashed border-white/80 transition-transform duration-500 group-hover:translate-y-1">
        <span className="absolute -top-2.5 left-1 bg-white rounded px-1.5 text-[9px] font-semibold text-rose-600">
          person
        </span>
      </div>

      <div className="absolute -bottom-2 -left-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-line px-3 py-1.5 flex items-center gap-1.5 rotate-3 transition-transform duration-500 group-hover:rotate-0">
        <Tags size={12} className="text-rose-600" />
        <span className="text-[10px] font-semibold text-foreground">
          QA Verified
        </span>
      </div>
    </div>
  );
}

function LeadGenMockup() {
  return (
    <div className="relative h-40 mb-6 rounded-2xl bg-accent-panel border border-line overflow-hidden shadow-inner">
      {/* dot-grid texture */}
      <div className="absolute inset-0 text-white/20 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px]" />

      {/* mesh glow blobs */}
      <div className="absolute -top-8 -left-6 w-28 h-28 rounded-full bg-white/25 blur-2xl" />
      <div className="absolute -bottom-8 -right-6 w-28 h-28 rounded-full bg-accent-deep/50 blur-2xl" />

      {/* funnel: wide traffic narrowing to qualified leads */}
      <div className="absolute inset-y-0 left-6 flex flex-col justify-center gap-1.5">
        <span className="h-2.5 w-24 rounded-full bg-white/35" />
        <span className="h-2.5 w-[4.5rem] rounded-full bg-white/55 ml-3" />
        <span className="h-2.5 w-12 rounded-full bg-white/80 ml-6" />
        <span className="h-2.5 w-6 rounded-full bg-white ml-9" />
      </div>

      <div className="absolute inset-y-0 right-10 flex items-center transition-transform duration-500 group-hover:-translate-y-1">
        <div className="absolute w-14 h-14 rounded-xl bg-white/40 blur-lg" />
        <div className="relative w-14 h-14 rounded-xl bg-white shadow-lg border border-line flex items-center justify-center -rotate-6">
          <Magnet size={24} className="text-accent" />
        </div>
      </div>

      <div className="absolute -bottom-2 -right-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-line px-3 py-1.5 flex items-center gap-1.5 -rotate-3 transition-transform duration-500 group-hover:rotate-0">
        <UserPlus size={12} className="text-accent" />
        <span className="text-[10px] font-semibold text-foreground">
          New Lead
        </span>
      </div>
    </div>
  );
}

function ConsultancyMockup() {
  return (
    <div className="relative h-40 mb-6 rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-sky-400 border border-line overflow-hidden flex items-center justify-center shadow-inner">
      {/* dot-grid texture */}
      <div className="absolute inset-0 text-white/20 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* mesh glow blobs */}
      <div className="absolute -top-6 right-8 w-24 h-24 rounded-full bg-sky-200/40 blur-2xl" />
      <div className="absolute -bottom-8 -left-6 w-28 h-28 rounded-full bg-indigo-900/30 blur-2xl" />

      {/* growth bars representing strategic insight */}
      <div className="absolute bottom-5 left-6 flex items-end gap-1.5">
        <span className="w-2 h-4 rounded-sm bg-white/40" />
        <span className="w-2 h-7 rounded-sm bg-white/55" />
        <span className="w-2 h-10 rounded-sm bg-white/75" />
      </div>

      <div className="relative z-10 w-16 h-16 rounded-2xl bg-white shadow-lg border border-line flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
        <Lightbulb size={26} className="text-indigo-600" />
      </div>

      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-full shadow-md border border-line w-9 h-9 flex items-center justify-center rotate-6 transition-transform duration-500 group-hover:rotate-0">
        <TrendingUp size={14} className="text-indigo-600" />
      </div>

      <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-line px-3 py-1.5 -rotate-3 transition-transform duration-500 group-hover:rotate-0">
        <span className="text-[10px] font-semibold text-foreground">
          Strategic Fit
        </span>
      </div>
    </div>
  );
}

function WebMockup() {
  return (
    <div className="relative h-40 mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-400 border border-line overflow-hidden shadow-inner">
      {/* blueprint grid texture */}
      <div className="absolute inset-0 text-white/20 bg-[linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* mesh glow blobs */}
      <div className="absolute -top-8 -right-6 w-24 h-24 rounded-full bg-cyan-200/40 blur-2xl" />
      <div className="absolute -bottom-8 left-8 w-24 h-24 rounded-full bg-emerald-800/30 blur-2xl" />

      <div className="absolute inset-x-5 top-4 bottom-4 rounded-xl bg-white shadow-lg border border-line overflow-hidden -rotate-1 transition-transform duration-500 group-hover:rotate-0">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-line">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
          <div className="ml-2 h-2.5 flex-1 rounded-md bg-line" />
        </div>
        <div className="p-3 space-y-2">
          <div className="h-2.5 w-2/3 rounded-full bg-emerald-500/40" />
          <div className="h-1.5 w-full rounded-full bg-line" />
          <div className="h-1.5 w-5/6 rounded-full bg-line" />
          <div className="flex gap-1.5 pt-1">
            <div className="h-6 flex-1 rounded-md bg-emerald-50 border border-line" />
            <div className="h-6 w-6 rounded-md bg-emerald-500/20 border border-line" />
          </div>
        </div>
      </div>

      <div className="absolute -bottom-2 -right-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-line px-3 py-1.5 flex items-center gap-1.5 -rotate-3 transition-transform duration-500 group-hover:rotate-0">
        <Globe size={12} className="text-emerald-600" />
        <span className="text-[10px] font-semibold text-foreground">
          Responsive
        </span>
      </div>
    </div>
  );
}

function OptimizationMockup() {
  return (
    <div className="relative h-40 mb-6 rounded-2xl bg-gradient-to-br from-cyan-600 via-teal-500 to-emerald-400 border border-line overflow-hidden shadow-inner">
      <div className="absolute inset-0 text-white/20 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute -top-8 -right-6 w-28 h-28 rounded-full bg-emerald-200/40 blur-2xl" />
      <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-cyan-900/30 blur-2xl" />

      <div className="absolute left-6 right-6 bottom-6 flex items-end gap-2 h-16">
        <span className="flex-1 h-6 rounded-t-md bg-white/40" />
        <span className="flex-1 h-10 rounded-t-md bg-white/55" />
        <span className="flex-1 h-14 rounded-t-md bg-white/75" />
        <span className="flex-1 h-16 rounded-t-md bg-white" />
      </div>

      <div className="relative z-10 w-16 h-16 mx-auto mt-12 rounded-2xl bg-white shadow-lg border border-line flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
        <SearchCheck size={26} className="text-teal-600" />
      </div>

      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-line px-3 py-1.5 rotate-3 transition-transform duration-500 group-hover:rotate-0">
        <span className="text-[10px] font-semibold text-foreground">Growth Signals</span>
      </div>
    </div>
  );
}

type Service = {
  id: ServiceId;
  icon: LucideIcon;
  title: string;
  description: string;
  Mockup: () => JSX.Element;
  tint: string;
};

const services: Service[] = [
  {
    id: "lead-generation",
    icon: Magnet,
    title: "Lead Generation",
    description:
      "Campaigns, funnels, and landing pages that turn attention into qualified enquiries.",
    Mockup: LeadGenMockup,
    tint: "text-accent",
  },
  {
    id: "ai-automations",
    icon: Bot,
    title: "AI Automations",
    description:
      "AI agents and automated workflows that take repetitive work off your team's plate.",
    Mockup: AiAgentMockup,
    tint: "text-orange-600",
  },
  {
    id: "seo-geo",
    icon: SearchCheck,
    title: "SEO & GEO",
    description:
      "Search and generative-engine optimisation so the right people — and AI assistants — find you.",
    Mockup: OptimizationMockup,
    tint: "text-teal-600",
  },
  {
    id: "web",
    icon: Globe,
    title: "Web Development",
    description:
      "High-performance websites and web apps built for scale and usability.",
    Mockup: WebMockup,
    tint: "text-emerald-600",
  },
  {
    id: "ar",
    icon: Box,
    title: "AR Development",
    description:
      "Augmented experiences that connect your brand with the real world.",
    Mockup: ArMockup,
    tint: "text-blue-600",
  },
  {
    id: "vr",
    icon: Glasses,
    title: "VR Development",
    description:
      "Virtual experiences that immerse, engage, and leave a lasting impact.",
    Mockup: VrMockup,
    tint: "text-violet-600",
  },
  {
    id: "data-annotation",
    icon: Tags,
    title: "Data Annotation & Labelling",
    description:
      "Accurately labelled image, video, text, and audio data — with quality checks — to train reliable AI and machine learning models.",
    Mockup: DataAnnotationMockup,
    tint: "text-rose-600",
  },
  {
    id: "consultancy",
    icon: Lightbulb,
    title: "Software Consultancy",
    description:
      "Strategic guidance and architecture to help you build the right thing.",
    Mockup: ConsultancyMockup,
    tint: "text-indigo-600",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Services() {
  const [active, setActive] = useState<Service | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      {/* Dot-grid texture, faded out at the edges */}
      <div
        aria-hidden
        className="absolute inset-0 text-accent/[0.09] bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_30%,transparent_100%)] pointer-events-none -z-10"
      />
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[700px] h-[700px] bg-accent/10 rounded-full blur-[140px] pointer-events-none -z-10"
      />
      <div
        aria-hidden
        className="absolute bottom-0 right-0 translate-y-1/3 w-[450px] h-[450px] bg-accent-blue/10 rounded-full blur-[130px] pointer-events-none -z-10"
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <Eyebrow className="mb-5">What we do</Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              Immersive. Intuitive.{" "}
              <span className="font-serif italic font-normal text-accent">
                Impactful.
              </span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-muted leading-relaxed max-w-md lg:text-right"
          >
            Eight disciplines under one roof — we craft future-ready digital
            and growth solutions across technology and business operations.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5"
        >
          {services.map((service, i) => (
            <motion.div key={service.id} variants={itemVariants} className="h-full">
              <TiltCard className="h-full">
                <button
                  type="button"
                  onClick={() => setActive(service)}
                  aria-haspopup="dialog"
                  className="spotlight group relative flex flex-col w-full text-left bg-surface-light border border-line rounded-3xl p-6 h-full [transform-style:preserve-3d] hover:bg-white hover:border-accent/30 hover:card-shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 transition-colors duration-300"
                >
                  {/* Mockup and title sit above the card face for real depth on tilt */}
                  <div className="w-full [transform:translateZ(40px)]">
                    <service.Mockup />
                  </div>

                  <div className="flex flex-1 flex-col w-full [transform:translateZ(24px)]">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <service.icon size={18} className={`${service.tint} shrink-0`} />
                        <h3 className="font-display text-xl font-bold leading-tight">
                          {service.title}
                        </h3>
                      </div>
                      <span className="font-display text-xs font-semibold text-foreground/25">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="text-muted text-[15px] leading-relaxed">
                      {service.description}
                    </p>

                    <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      View products
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Portalled to <body> so it always sits above the fixed navbar */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {active && (
              <ProductsDialog service={active} onClose={() => setActive(null)} />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
function ProductsDialog({
  service,
  onClose,
}: {
  service: Service;
  onClose: () => void;
}) {
  // Products built with this service come first, then the rest of the portfolio
  const related = projects.filter((p) => p.services.includes(service.id));
  const others = projects.filter((p) => !p.services.includes(service.id));
  const list = [...related, ...others];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-[rgba(14,18,51,0.6)] cursor-default"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="products-dialog-title"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative w-full sm:max-w-4xl max-h-[88vh] flex flex-col rounded-t-[2rem] sm:rounded-[2rem] bg-background border border-line card-shadow-lg overflow-hidden"
      >
        {/* Header in the hero's blue */}
        <div className="relative shrink-0 bg-accent-panel px-6 sm:px-8 py-6">
          <div
            aria-hidden
            className="absolute inset-0 text-white/[0.08] bg-[linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:28px_28px]"
          />
          <div className="relative flex items-start gap-4 pr-10">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-white flex items-center justify-center text-accent shadow-[0_10px_30px_-12px_rgba(10,16,80,0.6)]">
              <service.icon size={20} />
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70 mb-1">
                Our products
              </span>
              <h3
                id="products-dialog-title"
                className="font-display text-2xl font-bold leading-tight text-white"
              >
                {service.title}
              </h3>
              <p className="mt-1.5 text-sm text-white/75 max-w-xl">
                {service.description}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-accent transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain p-4 sm:p-6">
          <ul className="grid sm:grid-cols-2 gap-4">
            {list.map((project) => {
              const isRelated = project.services.includes(service.id);
              return (
                <li key={project.title}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/item flex gap-4 items-center rounded-2xl bg-white border border-line p-2.5 hover:border-accent/30 hover:card-shadow transition-all"
                  >
                    <div className="w-28 sm:w-32 aspect-[1000/542] shrink-0 overflow-hidden rounded-xl bg-accent-light">
                      <img
                        src={project.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover/item:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <h4 className="font-display font-bold leading-tight">
                          {project.title}
                        </h4>
                        {isRelated && (
                          <span className="shrink-0 rounded-full bg-accent text-white px-2 py-0.5 text-[10px] font-semibold">
                            Related
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted mt-0.5 truncate">
                        {project.category}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 mr-1 text-muted group-hover/item:text-accent group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex justify-center">
            <a
              href="/projects/"
              className="inline-flex items-center gap-2 rounded-full bg-accent text-white px-5 py-2.5 text-sm font-semibold hover:bg-accent-deep transition-colors"
            >
              View all projects
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
