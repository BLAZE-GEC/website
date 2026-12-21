"use client";

import { useEffect, useRef, useState } from "react";
import {
  LayoutGroup,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEventTelemetry } from "../hooks/useTelemetry";
import { BatonIgniteLoader } from "./BatonIgniteLoader";
import { NeuralNetworkBackground } from "./NeuralBackground";
import {
  FuseWaveDivider,
  GearOrbitsDivider,
  HistogramEmbersDivider,
  PaperPlanesDivider,
  RacetrackDivider,
} from "./artwork/Dividers";
import { GiantPlaneTransition } from "./artwork/GiantPlaneTransition";
import { SiteHeader } from "./sections/SiteHeader";
import { HeroSection } from "./sections/HeroSection";
import { RouteSection } from "./sections/RouteSection";
import { StepsSection } from "./sections/StepsSection";
import { TimelineSection } from "./sections/TimelineSection";
import { RulesSection } from "./sections/RulesSection";
import { PayloadSection } from "./sections/PayloadSection";
import { SponsorSection } from "./sections/SponsorSection";
import { CtaSection } from "./sections/CtaSection";
import { SiteFooter } from "./sections/SiteFooter";
import "../styles/baton-ignite.css";

export default function BatonIgniteFullPage() {
  const telemetry = useEventTelemetry({ smoothScroll: true });
  const [isDocked, setIsDocked] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const hasDockedRef = useRef(false);

  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsDocked((prev) => {
      const next = prev ? latest > 60 : latest > 115;
      if (next) hasDockedRef.current = true;
      return next;
    });
  });

  useEffect(() => {
    if (window.scrollY > 115) {
      hasDockedRef.current = true;
      setIsDocked(true);
      setHeroReady(true);
    }
  }, []);

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <BatonIgniteLoader onReveal={() => setHeroReady(true)} />
      <LayoutGroup id="baton-brand">
        <div className="b">
          <a href="#main-content" className="skip-link">
            SKIP TO CONTENT
          </a>
          <NeuralNetworkBackground />
          <motion.div
            className="scroll-progress"
            style={{ scaleX: smoothScroll }}
            aria-hidden="true"
          />

          <SiteHeader isDocked={isDocked} />

          <main id="main-content">
            <HeroSection
              telemetry={telemetry}
              isDocked={isDocked}
              heroReady={heroReady}
              hasDockedOnce={hasDockedRef.current}
            />
            <GiantPlaneTransition />
            <RouteSection telemetry={telemetry} />
            <StepsSection />
            <FuseWaveDivider />
            <TimelineSection />
            <RacetrackDivider />
            <RulesSection />
            <PaperPlanesDivider />
            <PayloadSection />
            <HistogramEmbersDivider />
            <SponsorSection />
            <GearOrbitsDivider />
            <CtaSection />
          </main>

          <SiteFooter />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
