"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { OrigamiPlaneMark } from "./BrandMarks";

export function GiantPlaneTransition() {
  const transitRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: transitRef,
    offset: ["start 90%", "end 20%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const planeX = useTransform(smooth, [0, 0.5, 1], ["-32vw", "26vw", "108vw"]);
  const planeY = useTransform(smooth, [0, 0.5, 1], [95, -10, -95]);
  const planeRotate = useTransform(smooth, [0, 0.5, 1], [-16, -8, -14]);
  const planeScale = useTransform(smooth, [0, 0.5, 1], [0.74, 1.12, 0.85]);

  const bgX = useTransform(smooth, [0, 1], ["6vw", "-6vw"]);
  const contrailLength = useTransform(smooth, [0.04, 0.96], [0, 1]);

  return (
    <div ref={transitRef} className="plane-transit" aria-hidden="true">
      <div className="plane-transit-stage">
        <svg
          className="plane-transit-trails"
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="giant-contrail-or" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9D4EDD" stopOpacity="0.08" />
              <stop offset="55%" stopColor="#EDE9E0" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="giant-contrail-bl" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7FA2F0" stopOpacity="0.05" />
              <stop offset="60%" stopColor="#A855F7" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#7FA2F0" stopOpacity="0.72" />
            </linearGradient>
          </defs>

          <line x1="0" y1="110" x2="1440" y2="110" stroke="#141928" strokeWidth="1" />
          <line x1="0" y1="210" x2="1440" y2="210" stroke="#171E30" strokeWidth="1" strokeDasharray="6 10" />
          <line x1="0" y1="310" x2="1440" y2="310" stroke="#141928" strokeWidth="1" />

          <path
            d="M -80 340 C 320 310, 720 185, 1540 50"
            fill="none"
            stroke="#1E2538"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />

          <motion.path
            d="M -80 340 C 320 310, 720 185, 1540 50"
            fill="none"
            stroke="url(#giant-contrail-or)"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ pathLength: contrailLength }}
          />
          <motion.path
            d="M -80 368 C 320 336, 740 212, 1540 86"
            fill="none"
            stroke="url(#giant-contrail-bl)"
            strokeWidth="1.6"
            strokeLinecap="round"
            style={{ pathLength: contrailLength }}
          />
        </svg>

        <motion.div className="plane-transit-bg-text" style={{ x: bgX }}>
          TAKEOFF · TOP 20
        </motion.div>

        <motion.div
          className="giant-plane-rig"
          style={{
            x: planeX,
            y: planeY,
            rotate: planeRotate,
            scale: planeScale,
          }}
        >
          <OrigamiPlaneMark className="giant-plane-svg" />
        </motion.div>
      </div>
    </div>
  );
}
