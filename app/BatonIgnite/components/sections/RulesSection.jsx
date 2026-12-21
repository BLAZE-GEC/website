"use client";

import { motion } from "framer-motion";
import { FLIGHT_RULES, MOTION_EASE } from "../../data/event";

export function RulesSection() {
  return (
    <section
      id="rules"
      className="sec"
      style={{
        background: "rgba(9, 29, 72, 0.72)",
        borderTop: "1px solid var(--ln)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
      >
        <div className="lb">FLIGHT RULES</div>
        <h2
          style={{
            fontSize: "clamp(48px,8vw,112px)",
            margin: "16px 0 56px",
          }}
        >
          Know what
          <br />
          you&apos;re flying.
        </h2>
      </motion.div>

      {FLIGHT_RULES.map((rule, i) => (
        <motion.div
          className="sp"
          key={rule.label}
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.68, delay: i * 0.24, ease: MOTION_EASE }}
        >
          <span className="lb">{rule.label}</span>
          <span>{rule.body}</span>
        </motion.div>
      ))}
    </section>
  );
}
