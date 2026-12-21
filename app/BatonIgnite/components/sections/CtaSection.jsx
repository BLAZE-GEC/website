"use client";

import { motion } from "framer-motion";
import { MOTION_EASE, REGISTER_URL, SCROLL_VIEWPORT } from "../../data/event";
import { FlameCtaMark } from "../artwork/BrandMarks";

export function CtaSection() {
  return (
    <section
      className="cta"
      style={{
        padding: "96px 48px",
        borderTop: "1px solid var(--ln)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 48,
        flexWrap: "wrap",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
      >
        <div className="y" style={{ fontSize: "clamp(56px,9vw,140px)" }}>
          Light
          <br />
          the fuse.
        </div>
        <a
          href={REGISTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{ marginTop: 40 }}
        >
          REGISTER YOUR TEAM <span className="arrow">→</span>
        </a>
      </motion.div>
      <FlameCtaMark />
    </section>
  );
}
