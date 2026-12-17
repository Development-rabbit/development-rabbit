"use client";

import { motion } from "framer-motion";
import Eyebrow from "../components/Eyebrow";

const team = [
  {
    name: "Nathan King",
    role: "Digital Marketing Specialist",
    photo: "/team/nathan-king.webp",
  },
  {
    name: "Stephen Lewis",
    role: "Creative Director",
    photo: "/team/stephen-lewis.webp",
  },
  {
    name: "Priya Shankar",
    role: "Social Media Manager",
    photo: "/team/priya-shankar.webp",
  },
  {
    name: "Harsh Kulkarni",
    role: "Lead Web Designer",
    photo: "/team/harsh-kulkarni.webp",
  },
];

export default function Team() {
  return (
    <section id="team" className="relative py-28 md:py-36 overflow-hidden">
      <div
        aria-hidden
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <Eyebrow className="mb-5">Our Team</Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              The people behind{" "}
              <span className="font-serif italic font-normal text-accent">
                the work.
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
            Strategists, designers and marketers who turn bold ideas into
            products people love to use.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {team.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group rounded-3xl bg-white/80 border border-line p-2.5 sm:p-3 hover:bg-white hover:border-accent/30 hover:-translate-y-2 hover:card-shadow-lg transition-all duration-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-accent-light">
                <img
                  src={member.photo}
                  alt={`${member.name}, ${member.role} at Development Rabbit`}
                  width={560}
                  height={700}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Brand-blue wash that rises on hover */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-accent-deep/70 via-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>

              <div className="px-2 pt-4 pb-2">
                <h3 className="font-display text-base sm:text-lg font-bold leading-tight">
                  {member.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm text-muted">
                  <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-accent" />
                  {member.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
