"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import events from "./Events/eventsData";
import galleryPhotos from "./Gallery/galleryData";
import TiltCard from "@/components/ui/TiltCard";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SupportersSection from "@/components/SupportersSection";
import MerchTile from "@/components/MerchTile";

// Hero slides — using real club photos already in /public/assests
const heroSlides = [
  {
    img: "/assets/baton/poster-bg.jpg",
    title: "BATON IGNITE 2027 — Live Now!",
    desc: "Ideator GECT × Baton Systems present an AI & Machine Learning Hackathon. Grand Finale: 17–18 Jan 2027 • ₹55,000 Prize Pool • Free Registration.",
    cta: "REGISTER NOW",
    href: "/BatonIgnite",
    imgClassName: "object-cover object-[50%_65%]",
  },
  {
    img: "/assests/matrix_poster.jpeg",
    title: "Matrix 2026: Ideate, Build, Innovate",
    desc: "Join Ideator's flagship hackathon Matrix",
    cta: "Know More",
    href: "/Matrix",
  },
  {
    img: "/assests/inaugration.jpg",
    title: "Where Visionary Ideas Become Reality",
    desc: "Join GECT's premier engineering and maker club. Build physical prototypes, participate in Srishti, and shape tomorrow's technology.",
    cta: "EXPLORE LAB",
    href: "/About",
  },
  {
    img: "/assests/iotwork.jpg",
    title: "Weekly Ideation & Build Nights",
    desc: "Participate in regular technical sprints, embedded systems hackathons, and prototype reviews hosted by senior makers.",
    cta: "VIEW PROJECTS",
    href: "/Projects",
  },
  {
    img: "/assests/cpwork2023.jpg",
    title: "24/7 Student Managed Makerspace",
    desc: "Access high-grade machinery, 3D printers, and active mentorship networks. Our workspace never sleeps because ideas don't either.",
    cta: "JOIN OUR COMMUNITY",
    href: "/Contact?type=apply",
  },
];

const aboutGridImages = [
  { src: "/assests/ideate.jpg", alt: "Lab Work" },
  { src: "/assests/ideathon.jpg", alt: "3D Printing" },
  { src: "/assests/placementpgm.jpg", alt: "Brainstorming" },
];

function BatonPosterSlide() {
  return (
    <Link
      href="/BatonIgnite"
      className="relative w-full h-full flex flex-col justify-between p-5 pb-12 bg-[#040B1A] text-white group overflow-hidden"
    >
      {/* Official Generated Poster Backdrop */}
      <Image
        src="/assets/baton/poster-bg.jpg"
        alt="Baton Ignite 2027 Poster"
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040B1A]/90 via-[#040B1A]/35 to-[#040B1A]/85" />

      {/* Top co-branded logos */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
          <Image
            src="/assests/ideator_white.png"
            alt="Ideator Club"
            width={70}
            height={20}
            className="h-4 w-auto object-contain"
          />
          <span className="text-white/50 text-[10px]">×</span>
          <Image
            src="/assets/baton/baton-white-color.png"
            alt="Baton Systems"
            width={70}
            height={20}
            className="h-4 w-auto object-contain"
          />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F46A25] text-white shadow">
          17–18 Jan 2027
        </span>
      </div>

      {/* Center poster headline */}
      <div className="relative z-10 my-auto text-center px-2">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#38BDF8] mb-1">
          AI &amp; Machine Learning Hackathon
        </span>
        <h2
          className="font-heading text-2xl sm:text-3xl font-bold tracking-tight leading-tight"
          style={{ color: "#ffffff", textShadow: "0 2px 12px rgba(0,0,0,0.45)" }}
        >
          BATON IGNITE <span className="text-[#FF8C4B]">2027</span>
        </h2>
        <p className="text-xs text-white/80 mt-2">
          ₹55,000 Prize Pool • Baton Systems Recruitment Track
        </p>
        <span className="inline-flex items-center gap-1.5 mt-3 px-4 py-1.5 rounded-full bg-white text-[#040B1A] text-xs font-bold group-hover:bg-[#38BDF8] transition-colors">
          Explore Event →
        </span>
      </div>
    </Link>
  );
}

// Cyclic smooth looping slideshow component (3s auto-changing slides + scrolling marquee banner)
function UpcomingSlideshowTile() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Sequence: Baton Ignite 2027 -> Smart GECT -> Baton Ignite 2027 (Cloned for smooth forward transition)
  const slides = [
    {
      type: "baton-poster",
      key: "baton-1",
    },
    {
      type: "image",
      image: "/assests/events1/smartgect.png",
      key: "smartgect",
    },
    {
      type: "baton-poster",
      key: "baton-clone",
    },
  ];

  const uniqueSlideCount = slides.length - 1;

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // When the transition hits the final cloned slide, instantly snap back to 0 without animation
  const handleTransitionEnd = () => {
    if (currentSlide === slides.length - 1 && slides.length > 1) {
      setIsTransitioning(false);
      setCurrentSlide(0);
      setTimeout(() => setIsTransitioning(true), 50);
    }
  };

  return (
    <TiltCard className="relative rounded-2xl overflow-hidden shadow-sm h-[340px]" maxTilt={4}>
      {/* Sliding Track for Backgrounds / Posters */}
      <div
        className="absolute inset-0 flex"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
          transition: isTransitioning && slides.length > 1 ? "transform 0.7s ease-in-out" : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {slides.map((slide) => (
          <div key={slide.key} className="min-w-full h-full relative flex-shrink-0">
            {slide.type === "baton-poster" ? (
              <BatonPosterSlide />
            ) : (
              <>
                <Image
                  src={slide.image}
                  alt={slide.titleTop || "Upcoming Event Poster"}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              </>
            )}
          </div>
        ))}
      </div>

      {/* Slide Indicator Dots */}
      <div className="absolute bottom-10 right-3 z-20 flex gap-1.5">
        {Array.from({ length: uniqueSlideCount }).map((_, idx) => {
          const activeIdx = currentSlide % uniqueSlideCount;
          return (
            <button
              key={idx}
              type="button"
              aria-label={`Show upcoming slide ${idx + 1}`}
              onClick={() => {
                setIsTransitioning(true);
                setCurrentSlide(idx);
              }}
              className={`w-2 h-2 rounded-full transition-colors ${
                activeIdx === idx ? "bg-accent" : "bg-white/45"
              }`}
            />
          );
        })}
      </div>

      {/* Continuous Marquee Banner at the Bottom */}
      <div className="absolute bottom-0 left-0 w-full bg-accent overflow-hidden py-2 z-10">
        <div className="ticker-track">
          <span className="ticker-text">
            ● BATON IGNITE 2027 • AI &amp; ML HACKATHON • 17–18 JAN 2027 • LIVE NOW •&nbsp;
          </span>
          <span className="ticker-text">
            ● BATON IGNITE 2027 • AI &amp; ML HACKATHON • 17–18 JAN 2027 • LIVE NOW •&nbsp;
          </span>
        </div>
      </div>

      <style jsx>{`
        .ticker-track {
          display: flex;
          width: max-content;
          white-space: nowrap;
          animation: tickerScrollLocal 12s linear infinite;
        }
        .ticker-text {
          color: white;
          font-weight: 700;
          font-size: 0.8rem;
          letter-spacing: 1px;
          display: inline-block;
        }
        @keyframes tickerScrollLocal {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </TiltCard>
  );
}

export default function Home() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const confetti = (await import("canvas-confetti")).default;
    confetti({
      particleCount: 80,
      spread: 50,
      colors: ["#d28b26", "#1a261c"],
    });
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <main className="container mx-auto px-4 pt-8 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-8">

        {/* LEFT COLUMN — Carousel + About */}
        <RevealOnScroll>
          <div className="relative w-full h-[420px] md:h-[520px] rounded-2xl overflow-hidden shadow-lg">
            {heroSlides.map((s, i) => (
              <div
                key={i}
                className="absolute inset-0 transition-transform duration-700 ease-in-out"
                style={{
                  transform: `translateX(${(i - slide) * 100}%)`,
                }}
              >
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  priority={i === 0}
                  className={s.imgClassName || "object-cover"}
                />

                <div
                  className="absolute bottom-0 left-0 right-0 px-4 py-3 md:px-6 md:py-4"
                  style={{
                    background: "rgba(26, 38, 28, 0.6)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    borderTop: "1px solid rgba(255, 255, 255, 0.15)",
                  }}
                >
                  <h2
                    className="font-heading text-lg md:text-2xl font-bold mb-1 max-w-lg"
                    style={{ color: "#ffffff" }}
                  >
                    {s.title}
                  </h2>
                  <p
                    className="text-xs md:text-sm mb-3 max-w-md"
                    style={{ color: "rgba(255,255,255,0.85)" }}
                  >
                    {s.desc}
                  </p>
                  <Link
                    href={s.href}
                    className="inline-block bg-accent hover:bg-accent-hover text-white text-xs md:text-sm font-semibold tracking-wide px-4 py-2 rounded-md transition-colors"
                  >
                    {s.cta}
                  </Link>
                </div>
              </div>
            ))}

            <div className="absolute top-4 right-6 z-20 flex gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setSlide(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === slide ? "bg-accent" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          <TiltCard className="bg-cardBg rounded-2xl p-6 md:p-10 mt-8 shadow-sm" maxTilt={4}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
              About Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-6">
              <div className="flex justify-center md:justify-start">
                <Image
                  src="/assests/idtr_logo_nw.png"
                  alt="Ideator Club Logo"
                  width={110}
                  height={110}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="font-bold text-lg text-primary">Who we are</h3>
                <p className="text-secondary text-sm md:text-base leading-relaxed">
                  Club Ideator is the premier innovation hub of Government Engineering College,
                  Thrissur. Founded in 2014, the club bridges the gap between theoretical
                  engineering and actual product prototyping. We manage a fully-equipped maker
                  lab, offering 24/7 workspace access to active builders, hackers, and creators.
                </p>
                <p className="text-secondary text-sm md:text-base leading-relaxed">
                  Inspired by the visionary work of the late DRDO scientist K.P. Shaju, we strive
                  to bring technical excellence to life. We guide student teams through product
                  development, patent drafting, and seed funding acquisitions.
                </p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {aboutGridImages.map((img) => (
                    <div key={img.src} className="relative aspect-square rounded-lg overflow-hidden">
                      <Image src={img.src} alt={img.alt} fill className="object-cover" />
                    </div>
                  ))}
                </div>
                <blockquote className="font-heading italic text-lg text-secondary border-l-4 border-accent pl-4 mt-2">
                  &quot;Innovation is seeing what everybody has seen, and thinking what nobody has thought.&quot;
                </blockquote>
              </div>
            </div>
          </TiltCard>
        </RevealOnScroll>

        {/* RIGHT COLUMN — Events, Gallery, Newsletter */}
        <RevealOnScroll delay={0.15} className="flex flex-col gap-8">

          {/* Upcoming Events Sliding Widget */}
          <UpcomingSlideshowTile />

          {/* Merch Store */}
          <MerchTile />

          {/* Gallery widget */}
          <TiltCard className="bg-cardBg rounded-2xl p-6 shadow-sm" maxTilt={4}>
            <h3 className="font-heading text-2xl font-bold text-primary mb-4">Gallery</h3>
            <div className="grid grid-cols-3 gap-2">
              {galleryPhotos.slice(0, 6).map((photo) => (
                <div key={photo.id} className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer">
                  <Image src={photo.src} alt={photo.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
                </div>
              ))}
            </div>
            <Link
              href="/Gallery"
              className="block text-center mt-5 border border-primary/20 hover:border-accent hover:text-accent text-primary text-sm font-semibold py-2.5 rounded-md transition-colors"
            >
              VIEW FULL GALLERY
            </Link>
          </TiltCard>

          {/* Newsletter */}
          <TiltCard className="relative rounded-2xl overflow-hidden shadow-sm min-h-[220px] flex items-end" maxTilt={4}>
            <Image
              src="/assests/iotwork.jpg"
              alt="Makerspace Abstract"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-primary/85" />
            <div className="relative z-10 p-6 w-full">
              <h3
                className="font-heading text-xl font-bold mb-2"
                style={{ color: "#FFFFFF" }}
              >
                Stay Updated with Ideator
              </h3>

              <p
                className="text-sm mb-4"
                style={{ color: "rgba(255,255,255,0.85)" }}
              >
                Never miss workshop alerts, recruitment drives, and project showcases.
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="rounded-md px-3 py-2 text-sm text-primary outline-none"
                />
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent-hover text-white text-sm font-semibold py-2.5 rounded-md transition-colors"
                >
                  SUBSCRIBE
                </button>
              </form>
              {subscribed && (
                <p className="text-accent-light text-xs mt-3">
                  Awesome! You&apos;re subscribed to GECT Ideator updates. 🎉
                </p>
              )}
            </div>
          </TiltCard>

        </RevealOnScroll>
      </div>

      <SupportersSection />
    </main>
  );
}
