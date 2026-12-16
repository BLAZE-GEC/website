"use client";

import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import "./styles/baton-ignite.css";
import { MOTION_EASE } from "./data/event";
import { useEventTelemetry } from "./hooks/useTelemetry";
import { BatonBadge } from "./components/BatonBadge";
import { CountdownUnit } from "./components/CountdownUnit";
import { NeuralNetworkBackground } from "./components/NeuralBackground";
import { SocialLinksRow } from "./components/SocialLinksRow";

export default function BatonIgniteComingSoonPage() {
  const telemetry = useEventTelemetry();

  return (
    <MotionConfig reducedMotion="user">
      <div className="b">
        <a href="#main-content" className="skip-link">
          SKIP TO CONTENT
        </a>
        <NeuralNetworkBackground />

        <header className="nv">
          <div className="nv-logo-slot">
            <div className="nv-collab">
              <Link href="/" aria-label="Ideator Club Home">
                <img
                  src="/assets/baton-ignite/ideator-innovation-logo.png"
                  alt="Ideator Centre for Innovation"
                  className="nv-collab-ideator"
                />
              </Link>
              <span className="nv-collab-x" aria-hidden="true">
                ×
              </span>
              <BatonBadge variant="nav" />
            </div>
          </div>

          <Link href="/" className="btn">
            <span className="arrow">←</span> BACK TO IDEATOR
          </Link>
        </header>

        <main
          id="main-content"
          className="cs-neural"
          style={{
            minHeight: "calc(100vh - 93px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "56px 24px",
          }}
        >
          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: MOTION_EASE }}
            style={{
              width: "min(680px, 100%)",
              background: "rgba(7, 23, 56, 0.84)",
              border: "1px solid var(--ln)",
              padding: "clamp(32px, 5vw, 56px)",
              textAlign: "center",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
          >
            <div
              className="lb"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                color: "var(--or)",
                marginBottom: 24,
              }}
            >
              <span className="live-dot" /> COMING SOON
            </div>

            <div style={{ maxWidth: 340, margin: "0 auto 14px" }}>
              <img
                src="/assets/baton-ignite/baton-ignite-logo.png"
                alt="Baton Ignite 2027"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>

            <div
              className="hero-year-row"
              style={{ justifyContent: "center", marginTop: 8 }}
            >
              <span className="hero-year-rule" aria-hidden="true" />
              <span className="hero-year" data-text="2027">
                2027
              </span>
              <span className="hero-year-rule" aria-hidden="true" />
            </div>

            <h1
              style={{
                fontSize: "clamp(30px, 4.5vw, 48px)",
                marginTop: 22,
                lineHeight: 1.08,
              }}
            >
              The fuse is almost lit.
            </h1>

            <p
              style={{
                color: "#C9C4B8",
                maxWidth: 480,
                margin: "16px auto 0",
                fontSize: 16,
              }}
            >
              Ideator Club GECT × Baton Systems present a two-day AI &amp; ML
              (Finance) hackathon. Full mission brief, timeline, and
              registrations are launching shortly.
            </p>

            <div
              style={{
                maxWidth: 460,
                margin: "34px auto 0",
                textAlign: "left",
              }}
            >
              <div
                className="lb"
                style={{ textAlign: "center", marginBottom: 10 }}
              >
                GRAND FINALE STARTS IN
              </div>
              <div className="cdn">
                <CountdownUnit value={telemetry.d} label="DAYS" />
                <CountdownUnit value={telemetry.h} label="HOURS" />
                <CountdownUnit value={telemetry.m} label="MINS" />
                <CountdownUnit value={telemetry.s} label="SECS" />
              </div>
            </div>

            <div
              style={{
                marginTop: 34,
                paddingTop: 28,
                borderTop: "1px solid var(--ln)",
              }}
            >
              <SocialLinksRow direction="row" />
            </div>

            <div style={{ marginTop: 28 }}>
              <Link href="/" className="btn-ghost">
                ← RETURN TO IDEATOR WEBSITE
              </Link>
            </div>
          </motion.section>
        </main>
      </div>
    </MotionConfig>
  );
}
