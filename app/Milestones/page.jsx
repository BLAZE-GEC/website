"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import TiltCard from "@/components/ui/TiltCard";

const milestones = [
  {
    id: "matrix",
    title: "MATRIX 2026",
    subtitle: "National MATLAB & Simulink AI Hackathon",
    description:
      "A premier 4-week national-level AI & engineering challenge organized by Ideator Club GECT in collaboration with MathWorks and CoreEL Technologies, tackling real-world problems in Agriculture and Disaster Management.",
    image: "/assests/matrix_poster.jpeg",
    badge: "Flagship Hackathon",
    date: "2026",
    location: "GEC Thrissur • National",
    href: "/Matrix",
    cta: "Explore MATRIX",
  },
  {
    id: "srishti",
    title: "Srishti 2025",
    subtitle: "Flagship Innovation & Prototyping Challenge",
    description:
      "Ideator's signature build-and-deliver technical event focused on crafting, engineering, and shipping real hardware and software solutions across Sustainable Living, AgriTech, IoT & AI, and Affordable Healthcare.",
    image: "/assests/s/Shristi.png",
    badge: "Technical Flagship",
    date: "2025",
    location: "GEC Thrissur",
    href: "/shrishti",
    cta: "Explore Srishti",
  },
];

export default function MilestonesPage() {
  return (
    <main className="container mx-auto px-4 pt-12 pb-20 min-h-[80vh]">
      <RevealOnScroll className="text-center mb-12 max-w-2xl mx-auto">
        <span className="inline-block border border-accent/40 text-accent text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          Former Technical Flagships
        </span>
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-4">
          Club Milestones
        </h1>
        <p className="text-secondary text-sm md:text-base leading-relaxed">
          Explore the landmark technical events and national hackathons hosted by
          Club Ideator GECT — where student makers engineered ideas into real-world prototypes.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {milestones.map((item, index) => (
          <RevealOnScroll key={item.id} delay={index * 0.1} className="h-full">
            <TiltCard
              maxTilt={5}
              className="bg-cardBg rounded-2xl overflow-hidden shadow-md border border-primary/10 h-full flex flex-col"
            >
              <Link
                href={item.href}
                className="relative w-full h-[260px] md:h-[300px] overflow-hidden block group flex-shrink-0"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <span className="absolute top-4 left-4 bg-accent text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                  {item.badge}
                </span>
              </Link>

              <div className="p-6 flex flex-col flex-1">
                <h2 className="font-heading text-2xl font-bold text-primary">
                  {item.title}
                </h2>
                <p className="text-sm font-semibold text-accent mt-1">
                  {item.subtitle}
                </p>

                <p className="text-sm md:text-base text-secondary leading-relaxed mt-3 mb-5 flex-1">
                  {item.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-textMuted mb-5">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-accent" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-accent" />
                    {item.location}
                  </span>
                </div>

                <Link
                  href={item.href}
                  className="mt-auto inline-flex items-center justify-center gap-2 w-full bg-accent hover:bg-accent-hover text-white text-sm font-semibold py-3 px-5 rounded-full transition-colors"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </TiltCard>
          </RevealOnScroll>
        ))}
      </div>
    </main>
  );
}
