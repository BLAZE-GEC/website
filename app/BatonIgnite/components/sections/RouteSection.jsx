"use client";

import { motion } from "framer-motion";
import { MOTION_EASE, ROUTE_STOPS, SCROLL_VIEWPORT } from "../../data/event";

export function RouteSection({ telemetry }) {
  return (
    <section className="sec" style={{ paddingTop: 72, paddingBottom: 88 }}>
      <motion.div
        className="lb"
        style={{ marginBottom: 28 }}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.45, ease: MOTION_EASE }}
      >
        THE ROUTE TO THE FINALE
      </motion.div>
      <div className="rl">
        <div className="tr" />
        <motion.div
          className="pg"
          initial={{ width: "0%" }}
          whileInView={{ width: telemetry.pct }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.85, ease: MOTION_EASE }}
        />
        {ROUTE_STOPS.map((stop, i) => (
          <motion.div
            className="m"
            key={stop.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.45, delay: i * 0.06, ease: MOTION_EASE }}
          >
            <i style={{ background: telemetry.nodeColors[i] }} />
            <b>{stop.title}</b>
            <span>{stop.date}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
