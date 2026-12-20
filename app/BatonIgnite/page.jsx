"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import "./fuse.css";
import {
  BATON_SYSTEMS_URL,
  BROCHURE_URL,
  CountdownUnit,
  DEFAULT_TELEMETRY,
  OFFICIAL_SITE_URL,
  QR_CODE_URL,
  REGISTER_URL,
  SocialLinksRow,
  computeTelemetry,
} from "./shared";
import { NeuralNetworkBackground } from "./NeuralBackground";

const EASE = [0.22, 1, 0.36, 1];

export default function BatonIgniteLivePortalPage() {
  const [telemetry, setTelemetry] = useState(DEFAULT_TELEMETRY);

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#071738";

    const update = () => setTelemetry(computeTelemetry(new Date()));
    update();
    const timer = setInterval(update, 1000);

    return () => {
      clearInterval(timer);
      document.body.style.backgroundColor = prevBg;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="b">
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
              <a
                href={BATON_SYSTEMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Baton Systems"
                className="baton-plate baton-plate--nav"
              >
                <img
                  src="/assets/baton-ignite/baton-systems-logo.png"
                  alt="Baton Systems"
                  className="nv-collab-baton"
                />
              </a>
            </div>
          </div>

          <Link href="/" className="btn">
            <span className="arrow">←</span> BACK TO IDEATOR
          </Link>
        </header>

        <main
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
            transition={{ duration: 0.65, ease: EASE }}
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
              <span className="live-dot" /> HACKATHON IS LIVE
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
              <span className="hero-year-rule" />
              <span className="hero-year hero-year-glitch" data-text="2027">
                2027
              </span>
              <span className="hero-year-rule" />
            </div>

            <h1
              style={{
                fontSize: "clamp(30px, 4.5vw, 48px)",
                marginTop: 22,
                lineHeight: 1.08,
              }}
            >
              The fuse is lit.
            </h1>

            <p
              style={{
                color: "#C9C4B8",
                maxWidth: 520,
                margin: "16px auto 0",
                fontSize: 16,
              }}
            >
              Ideator Club GECT × Baton Systems present a two-day AI &amp; ML
              (Finance) hackathon for final-year BE, BTech, BCA, MCA &amp;
              MTech students (any stream). Registrations are now live.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 14,
                marginTop: 30,
              }}
            >
              <a
                href={OFFICIAL_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                VISIT OFFICIAL SITE <span className="arrow">↗</span>
              </a>
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                REGISTER ON UNSTOP <span className="arrow">→</span>
              </a>
              <a
                href={BROCHURE_URL}
                download="BATON IGNITE BROCHURE 2027.pdf"
                className="btn btn-ghost"
              >
                DOWNLOAD BROCHURE <span className="arrow">↓</span>
              </a>
            </div>

            <div className="live-portal-card">
              <a
                href={OFFICIAL_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="live-portal-qr-frame"
                title="Scan or click to open ignite.batonsystems.com"
              >
                <img
                  src={QR_CODE_URL}
                  alt="Baton Ignite 2027 registration QR code"
                  width={132}
                  height={132}
                />
              </a>

              <div>
                <div className="lb" style={{ color: "var(--or)" }}>
                  SCAN TO VISIT · FREE REGISTRATION
                </div>
                <div
                  className="y"
                  style={{ fontSize: 22, marginTop: 6, color: "#FFFFFF" }}
                >
                  Official Portal &amp; Brochure
                </div>
                <p
                  style={{
                    color: "#C9C4B8",
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    marginTop: 8,
                  }}
                >
                  Scan the QR code from the official brochure to open{" "}
                  <strong style={{ color: "#FFFFFF" }}>
                    ignite.batonsystems.com
                  </strong>
                  , or grab the complete 2027 event brochure PDF.
                </p>
                <div className="live-portal-actions">
                  <a
                    href={BROCHURE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="m"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.14em",
                      color: "#FF8F5E",
                      textDecoration: "underline",
                      textUnderlineOffset: 4,
                    }}
                  >
                    VIEW BROCHURE PDF ↗
                  </a>
                  <a
                    href={BROCHURE_URL}
                    download="BATON IGNITE BROCHURE 2027.pdf"
                    className="m"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.14em",
                      color: "#FFFFFF",
                      textDecoration: "underline",
                      textUnderlineOffset: 4,
                    }}
                  >
                    DOWNLOAD PDF ↓
                  </a>
                </div>
              </div>
            </div>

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
