"use client";

import { motion } from "framer-motion";
import {
  MOTION_EASE,
  QUICK_FACTS,
  REGISTER_URL,
  SCROLL_VIEWPORT,
} from "../../data/event";
import { BatonBadge } from "../BatonBadge";
import { CountdownUnit } from "../CountdownUnit";
import { HeroLogoEffects } from "../artwork/BrandMarks";

export function HeroSection({
  telemetry,
  isDocked,
  heroReady,
  hasDockedOnce,
}) {
  return (
    <section className="sec" style={{ paddingTop: 72, paddingBottom: 72 }}>
      <div
        className="hr"
        style={{
          display: "grid",
          gridTemplateColumns: "1.35fr 1fr",
          gap: 56,
          alignItems: "center",
        }}
      >
        <div>
          <motion.div
            className="lb"
            style={{
              display: "inline-flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px 14px",
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
          >
            <span>AI &amp; ML HACKATHON</span>
            <span
              style={{
                color: "var(--or)",
                border: "1px solid rgba(242, 107, 29, 0.55)",
                background: "rgba(242, 107, 29, 0.12)",
                padding: "4px 10px",
                borderRadius: 4,
              }}
            >
              REGISTRATION EXTENDED TILL 30 DEC 2026 · FREE REGISTRATION
            </span>
          </motion.div>

          <h1 className="sr-only-h1">Baton Ignite 2027</h1>
          <div className="hero-logo-stage">
            {!isDocked && (
              <motion.div
                layoutId="baton-brand-logo"
                initial={hasDockedOnce ? false : { opacity: 0, x: -140 }}
                animate={
                  heroReady || hasDockedOnce
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -140 }
                }
                transition={{
                  layout: { duration: 0.55, ease: MOTION_EASE },
                  opacity: { duration: 0.52, ease: MOTION_EASE },
                  x: { duration: 0.72, ease: MOTION_EASE },
                }}
                className="hero-logo-wrap"
              >
                <img
                  src="/assets/baton-ignite/baton-ignite-logo.png"
                  alt="Baton Ignite 2027"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    position: "relative",
                    zIndex: 1,
                  }}
                />
                <HeroLogoEffects
                  active={heroReady || hasDockedOnce}
                  instant={hasDockedOnce}
                />
              </motion.div>
            )}
          </div>

          <motion.div
            className="hero-year-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: isDocked ? 0.12 : 1,
              y: isDocked ? -6 : 0,
            }}
            transition={{
              duration: 0.4,
              delay: hasDockedOnce ? 0 : 0.3,
              ease: MOTION_EASE,
            }}
          >
            <span className="hero-year" data-text="2027">
              2027
            </span>
            <span className="hero-year-rule" aria-hidden="true" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: MOTION_EASE }}
            style={{
              fontSize: 20,
              maxWidth: 640,
              margin: "32px 0 0",
              color: "#D8D3C7",
            }}
          >
            A two-day AI and ML (Finance) hackathon for final-year BE, BTech,
            BCA, MCA &amp; MTech students from any stream. Send in a proposal,
            make the top 20, then solve a live challenge at the Grand Finale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease: MOTION_EASE }}
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              marginTop: 36,
            }}
          >
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              REGISTER YOUR TEAM <span className="arrow">→</span>
            </a>
            <a href="#fuse" className="btn btn-ghost">
              HOW IT WORKS
            </a>
          </motion.div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            minWidth: 0,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: MOTION_EASE }}
            style={{
              border: "1px solid var(--ln)",
              padding: 34,
              background: "rgba(9, 29, 72, 0.78)",
            }}
          >
            <div className="lb">EVENT STATUS</div>
            <div
              style={{
                color: "var(--or)",
                fontSize: 12,
                letterSpacing: ".2em",
                marginTop: 22,
              }}
            >
              <span className="live-dot" />
              RIGHT NOW
            </div>
            <div
              className="y"
              style={{ fontSize: 34, margin: "6px 0 8px", lineHeight: 1 }}
            >
              {telemetry.phase}
            </div>
            <div style={{ color: "#C9C4B8", whiteSpace: "pre-line" }}>
              {telemetry.phaseNote}
            </div>
            <div
              style={{
                borderTop: "1px solid var(--ln)",
                marginTop: 24,
                paddingTop: 20,
              }}
            >
              <div className="lb">NEXT MILESTONE</div>
              <div
                className="y"
                style={{ fontSize: 24, marginTop: 6, lineHeight: 1.1 }}
              >
                {telemetry.next}{" "}
                <span style={{ color: "var(--or)" }}>· {telemetry.nextIn}</span>
              </div>
            </div>
            <div
              style={{
                borderTop: "1px solid var(--ln)",
                marginTop: 24,
                paddingTop: 20,
              }}
            >
              <div className="lb">{telemetry.countdownLabel}</div>
              <div className="cdn">
                <CountdownUnit value={telemetry.d} label="DAYS" />
                <CountdownUnit value={telemetry.h} label="HOURS" />
                <CountdownUnit value={telemetry.m} label="MINS" />
                <CountdownUnit value={telemetry.s} label="SECS" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero-collab"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, delay: 0.1, ease: MOTION_EASE }}
      >
        <div className="hero-collab-item">
          <div className="lb" style={{ marginBottom: 16 }}>
            OFFICIAL SPONSOR
          </div>
          <div className="hero-collab-logo">
            <BatonBadge variant="hero" />
          </div>
        </div>
        <div className="hero-collab-item">
          <div className="lb" style={{ marginBottom: 16 }}>
            PRESENTED BY
          </div>
          <div className="hero-collab-logo">
            <img
              src="/assets/baton-ignite/ideator-innovation-logo.png"
              alt="Ideator Centre for Innovation"
              style={{ height: 98, width: "auto", display: "block" }}
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        className="fc"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
      >
        {QUICK_FACTS.map((fact) => (
          <div key={fact.label}>
            <span className="lb">{fact.label}</span>
            <b style={fact.highlight ? { color: "var(--or)" } : undefined}>
              {fact.value}
            </b>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
