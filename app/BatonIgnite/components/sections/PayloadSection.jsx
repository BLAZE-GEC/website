"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MOTION_EASE, PRIZE_TIERS, SCROLL_VIEWPORT } from "../../data/event";

function PrizeBar({ bar, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [displayValue, setDisplayValue] = useState(bar.target);

  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setDisplayValue(bar.target);
      return undefined;
    }

    let rafId = 0;
    const duration = 700;
    const start = performance.now() + index * 110;

    const tick = (now) => {
      const elapsed = Math.max(0, now - start);
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(bar.target * eased));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, bar.target, index]);

  return (
    <motion.div
      ref={ref}
      className="bar"
      initial={{ scaleX: 0, opacity: 0.2 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.72, delay: index * 0.11, ease: MOTION_EASE }}
      style={{
        width: bar.width,
        minWidth: bar.minWidth,
        background: bar.bg,
        color: bar.color,
        transformOrigin: "left center",
      }}
    >
      <b>{bar.place}</b>
      <span>₹{displayValue.toLocaleString("en-IN")}</span>
    </motion.div>
  );
}

export function PayloadSection() {
  return (
    <section id="payload" className="sec">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
      >
        <div className="lb">PAYLOAD</div>
        <h2
          style={{
            fontSize: "clamp(48px,8vw,112px)",
            margin: "16px 0 56px",
          }}
        >
          The purse.
        </h2>
      </motion.div>

      {PRIZE_TIERS.map((bar, i) => (
        <PrizeBar key={bar.place} bar={bar} index={i} />
      ))}
    </section>
  );
}
