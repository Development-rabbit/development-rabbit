import type { ServiceId } from "./services";

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  href: string;
  /** Services this product showcases; drives the related list in the service pop-ups */
  services: ServiceId[];
}

export const projects: Project[] = [
  {
    title: "Outdoor Supply Central",
    category: "Outdoor Gear Marketplace",
    description: "A marketplace for new and pre-owned camping, hiking, fishing and survival gear.",
    image: "/outdoorsupplycentral.webp",
    href: "https://outdoorsupplycentral.com/",
    services: ["web", "seo-geo"],
  },
  {
    title: "IndustryVR",
    category: "Industrial Training",
    description: "VR simulations for manufacturing, logistics, and workplace safety.",
    image: "/industryvr.webp",
    href: "https://industryvr.in/",
    services: ["vr"],
  },
  {
    title: "NursingVR",
    category: "Healthcare Education",
    description: "Immersive training for nursing professionals and clinical staff.",
    image: "/nursingvr.webp",
    href: "https://nursingvr.in/",
    services: ["vr"],
  },
  {
    title: "DefenceVR",
    category: "Defence Simulation",
    description: "High-fidelity virtual training for defence and tactical readiness.",
    image: "/defencevr.webp",
    href: "https://defencevr.in/",
    services: ["vr"],
  },
  {
    title: "SchoolVR",
    category: "Immersive Education",
    description: "Virtual classrooms and interactive learning experiences for students.",
    image: "/schoolvr.webp",
    href: "https://schoolvr.us/",
    services: ["vr"],
  },
  {
    title: "Aonix",
    category: "Digital Platform",
    description: "A modern web platform designed for a forward-thinking tech brand.",
    image: "/aonix.webp",
    href: "https://aonix.in/",
    services: ["web"],
  },
  {
    title: "AegixCore",
    category: "Core Technology",
    description: "The foundational platform powering next-generation immersive solutions.",
    image: "/aegixcore.webp",
    href: "https://www.aegixcore.com/",
    services: ["web"],
  },
];
