"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import "./fuse.css";
import {
  BATON_SYSTEMS_URL,
  CountdownUnit,
  DEFAULT_TELEMETRY,
  SocialLinksRow,
  computeTelemetry,
} from "./shared";
import { NeuralNetworkBackground } from "./NeuralBackground";

const EASE = [0.22, 1, 0.36, 1];
const REGISTER_URL = "https://ignite.batonsystems.com/";
const BROCHURE_URL = "/assets/baton-ignite/BATON-IGNITE-BROCHURE-2027.pdf";

export default function BatonIgniteComingSoonPage() {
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
              <span className="live-dot" /> LIVE NOW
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
              The Hackathon is Live Now!
            </h1>

            <p
              style={{
                color: "#C9C4B8",
                maxWidth: 520,
                margin: "16px auto 0",
                fontSize: 16,
              }}
            >
              <strong style={{ color: "var(--tx)", fontWeight: 600 }}>
                BATON IGNITE 2027
              </strong>{" "}
              – AI &amp; Machine Learning Hackathon
              <br />
              Ideator GECT × Baton Systems
            </p>

            <div
              style={{
                marginTop: 28,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Scan here to register for Baton Ignite 2027"
                style={{
                  display: "inline-block",
                  background: "#FFFFFF",
                  padding: 8,
                  borderRadius: 6,
                  border: "1px solid var(--ln)",
                  boxShadow: "0 12px 30px rgba(4, 44, 113, 0.42)",
                }}
              >
                <img
                  src="/assets/baton-ignite/register-qr.svg"
                  alt="Registration QR code for Baton Ignite 2027"
                  width={176}
                  height={176}
                  style={{
                    display: "block",
                    width: "min(176px, 56vw)",
                    height: "auto",
                  }}
                />
              </a>

              <div className="lb" style={{ color: "var(--tx)" }}>
                Scan here to register
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 12,
                  marginTop: 8,
                  width: "100%",
                }}
              >
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{ justifyContent: "center" }}
                >
                  Register Now{" "}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a
                  href={BROCHURE_URL}
                  download="BATON-IGNITE-BROCHURE-2027.pdf"
                  className="btn btn-ghost"
                  style={{ justifyContent: "center" }}
                >
                  <svg
                    aria-hidden="true"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download Brochure
                </a>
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
