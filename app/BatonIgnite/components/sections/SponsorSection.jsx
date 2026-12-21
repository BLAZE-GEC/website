"use client";

import { motion } from "framer-motion";
import { BATON_SYSTEMS_URL, MOTION_EASE, SCROLL_VIEWPORT } from "../../data/event";
import { BatonSponsorWordmark } from "../artwork/BrandMarks";

export function SponsorSection() {
  return (
    <section
      id="spons"
      className="sec"
      style={{
        borderTop: "1px solid var(--ln)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 48,
        flexWrap: "wrap",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
        style={{ flex: "1 1 360px", maxWidth: 620 }}
      >
        <div className="lb">OFFICIAL SPONSOR</div>
        <div
          className="y editorial-quote"
          style={{
            fontSize: "clamp(38px, 4.8vw, 68px)",
            marginTop: 16,
          }}
        >
          The problem comes from the people who live in it.
        </div>
      </motion.div>

      <a
        href={BATON_SYSTEMS_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Baton Systems website"
        className="baton-sponsor-link"
        style={{
          display: "block",
          width: "min(460px, 100%)",
          flex: "0 0 auto",
        }}
      >
        <BatonSponsorWordmark />
      </a>
    </section>
  );
}
