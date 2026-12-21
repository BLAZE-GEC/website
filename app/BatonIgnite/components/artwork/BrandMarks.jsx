"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MOTION_EASE } from "../../data/event";
import { BATON_WORDMARK_SLICES } from "../../data/artwork";

const FLAME_EMBERS = [
  { path: "M 885 55 Q 875 10 895 -28", dur: "1.6s", begin: "0s" },
  { path: "M 850 110 Q 832 55 858 8", dur: "2.0s", begin: "0.45s" },
  { path: "M 895 85 Q 920 35 900 -18", dur: "1.8s", begin: "0.9s" },
  { path: "M 865 145 Q 850 95 878 40", dur: "2.2s", begin: "1.3s" },
];

export function OrigamiPlanePolygons({ strokeScale = 1 }) {
  const swMain = (3 * strokeScale).toFixed(2);
  const swFold = (2.6 * strokeScale).toFixed(2);
  const swSpine = (3.4 * strokeScale).toFixed(2);

  return (
    <>
      <polygon
        points="350,82 28,22 92,86"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={swMain}
        strokeLinejoin="round"
      />
      <polygon
        points="350,82 92,86 72,138"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={swFold}
        strokeLinejoin="round"
      />
      <polygon
        points="350,82 72,138 118,112"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={swFold}
        strokeLinejoin="round"
      />
      <polygon
        points="350,82 118,112 10,164"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={swMain}
        strokeLinejoin="round"
      />
      <line
        x1="92"
        y1="86"
        x2="350"
        y2="82"
        stroke="#FFFFFF"
        strokeWidth={swSpine}
        strokeLinecap="round"
      />
    </>
  );
}

export function OrigamiPlaneMark({ className, strokeScale = 1 }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 180"
      className={className}
      style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
    >
      <OrigamiPlanePolygons strokeScale={strokeScale} />
    </svg>
  );
}

export function HeroLogoEffects({ active = true, instant = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-35 -40 1345 585"
      className="hero-logo-fx"
    >
      <defs>
        <radialGradient id="ignite-flame-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFB067" stopOpacity="0.65" />
          <stop offset="45%" stopColor="#F26B1D" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F26B1D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <motion.g
        initial={instant ? false : { opacity: 0, scale: 0.78 }}
        animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
        transition={{
          duration: 0.55,
          delay: instant ? 0 : active ? 0.72 : 0,
          ease: MOTION_EASE,
        }}
        style={{ transformOrigin: "855px 170px" }}
      >
        <ellipse
          cx="855"
          cy="135"
          rx="125"
          ry="150"
          fill="url(#ignite-flame-aura)"
          className="flame-aura"
        />

        {FLAME_EMBERS.map((e, i) => (
          <g key={`flame-ember-${i}`} opacity="0">
            <animateMotion dur={e.dur} begin={e.begin} repeatCount="indefinite" path={e.path} />
            <animate
              attributeName="opacity"
              values="0;1;0.85;0"
              keyTimes="0;0.18;0.65;1"
              dur={e.dur}
              begin={e.begin}
              repeatCount="indefinite"
            />
            <rect
              x="-4.5"
              y="-4.5"
              width="9"
              height="9"
              transform="rotate(45)"
              fill={i % 2 === 0 ? "#FFF3E2" : "#F26B1D"}
            />
          </g>
        ))}
      </motion.g>
    </svg>
  );
}

export function BatonSponsorWordmark() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.15 });

  return (
    <div ref={ref} className="baton-sponsor-card">
      <div className="baton-sponsor-bar">
        <span>
          <span className="baton-sponsor-dot" />
          OFFICIAL SPONSOR
        </span>
        <span>BATONSYSTEMS.COM ↗</span>
      </div>
      <div className="baton-sponsor-bay">
        <div style={{ position: "relative", width: "100%" }}>
          <img
            src="/assets/baton-ignite/baton-systems-logo.png"
            alt=""
            aria-hidden="true"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              opacity: 0,
              pointerEvents: "none",
            }}
          />
          {BATON_WORDMARK_SLICES.map((slice, idx) => (
            <motion.div
              key={slice.key}
              initial={{ opacity: 0, y: 26 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
              transition={{
                duration: 0.55,
                delay: inView ? slice.delay : 0,
                ease: MOTION_EASE,
              }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                clipPath: slice.clip,
                WebkitClipPath: slice.clip,
              }}
            >
              <img
                src="/assets/baton-ignite/baton-systems-logo.png"
                alt={idx === 0 ? "Baton Systems" : ""}
                aria-hidden={idx !== 0}
                style={{ width: "100%", height: "100%", display: "block" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FlameCtaMark() {
  return (
    <svg
      aria-hidden="true"
      width="260"
      height="390"
      viewBox="0 0 200 300"
      style={{ flex: "none" }}
    >
      <path
        className="dr"
        pathLength={1}
        d="M100 8 C 118 70 178 110 178 192 C 178 250 144 292 100 292 C 56 292 22 250 22 192 C 22 150 46 124 62 100 C 66 126 80 140 92 140 C 82 96 84 48 100 8 Z"
        fill="none"
        stroke="#5B6B9E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        className="dr"
        pathLength={1}
        d="M100 292 C 74 292 58 268 58 238 C 58 206 84 190 100 160 C 116 190 142 206 142 238 C 142 268 126 292 100 292 Z"
        fill="none"
        stroke="#F26B1D"
        strokeWidth="1.8"
        strokeLinejoin="round"
        style={{ animationDelay: ".6s" }}
      />
    </svg>
  );
}
