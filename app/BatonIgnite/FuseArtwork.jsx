"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const FUSE_WAVE_PATH =
  "M-20 200 C 220 200 260 80 480 80 S 760 230 980 150 S 1240 50 1460 130";

const HARMONIC_WAVE_PATH =
  "M-20 140 C 200 220 320 60 560 190 S 840 70 1060 190 S 1260 120 1460 90";

function OrigamiPlanePolygons({ strokeScale = 1 }) {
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
      viewBox="0 0 360 180"
      className={className}
      style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
    >
      <OrigamiPlanePolygons strokeScale={strokeScale} />
    </svg>
  );
}

const TRACK_COLORS = ["#F26B1D", "#7FA2F0", "#EDE9E0", "#F26B1D", "#7FA2F0", "#EDE9E0"];
const TRACK_DURS = ["7.0s", "8.7s", "10.4s", "12.1s", "13.8s", "15.5s"];

const WAVE_LAYERS = [
  { y: 150, amp: -34, stroke: "#161C2E", dur: "34s" },
  { y: 185, amp: -44, stroke: "#1B2238", dur: "28s" },
  { y: 220, amp: -52, stroke: "#232B42", dur: "24s" },
  { y: 255, amp: -40, stroke: "#2B3555", dur: "20s" },
  { y: 290, amp: -30, stroke: "#2B3555", dur: "16s" },
];

const PLANE_FLIGHTS = [
  { path: "M-60 230 C 280 40 560 280 900 120 S 1320 40 1500 90", dur: "14s", scale: 1, opacity: 1 },
  { path: "M-80 110 C 300 20 700 160 1100 60 S 1420 40 1520 30", dur: "19s", scale: 0.72, opacity: 0.9 },
  { path: "M1500 290 C 1100 200 700 300 300 200 S -40 150 -80 160", dur: "23s", scale: 0.58, opacity: 0.75 },
];

// [h1, h2, dur] for each x = 40 + i * 28 (y = 300 - h)
const HISTOGRAM_BARS = [
  [112, 68, "4.6s"], [42, 48, "6.3s"], [54, 123, "5.3s"], [159, 84, "3.1s"], [141, 137, "3.3s"],
  [53, 171, "4.7s"], [174, 61, "6.8s"], [191, 190, "5.3s"], [45, 177, "5.3s"], [42, 86, "3.2s"],
  [64, 104, "4.7s"], [168, 60, "5.3s"], [173, 204, "3.7s"], [178, 176, "5.6s"], [125, 54, "5.2s"],
  [46, 174, "3.2s"], [82, 157, "5.7s"], [139, 228, "4.3s"], [179, 146, "4.4s"], [93, 76, "5.8s"],
  [92, 50, "5.3s"], [164, 156, "6.5s"], [144, 103, "5.4s"], [48, 60, "5.0s"], [72, 223, "4.4s"],
  [155, 137, "3.2s"], [49, 225, "5.2s"], [110, 117, "5.8s"], [182, 157, "5.3s"], [146, 47, "6.4s"],
  [99, 151, "5.8s"], [46, 45, "5.9s"], [109, 195, "5.3s"], [144, 102, "5.9s"], [118, 35, "6.8s"],
  [120, 73, "5.4s"], [156, 45, "3.9s"], [103, 63, "6.0s"], [131, 130, "6.7s"], [157, 50, "3.7s"],
  [132, 170, "4.1s"], [65, 140, "6.5s"], [101, 210, "4.7s"], [121, 204, "6.5s"], [89, 68, "3.3s"],
  [68, 89, "5.6s"], [33, 154, "6.3s"], [76, 97, "4.1s"], [67, 137, "5.1s"], [186, 174, "4.3s"],
];

const EMBERS = [
  ["3%", "-1s", "5s"], ["9%", "-3s", "6s"], ["15%", "-2s", "5s"], ["22%", "-4s", "7s"],
  ["29%", "-1s", "6s"], ["36%", "-5s", "5s"], ["43%", "-2s", "7s"], ["50%", "-3s", "6s"],
  ["57%", "-5s", "5s"], ["64%", "-1s", "7s"], ["71%", "-4s", "6s"], ["78%", "-2s", "5s"],
  ["85%", "-3s", "7s"], ["92%", "-5s", "6s"], ["97%", "-1s", "5s"],
];

const GEAR_CLUSTERS = [
  {
    cx: 720, rGear: 140, gearStrokeW: 13, gearDur: "72s", delay: 0,
    rOuter: 150, rInner: 110, innerDash: "11 6", innerDur: "48s",
    rArc: 80, arcDur: "12.0s", dotInnerR: 5, dotInnerDur: "19.2s",
    dotOuterR: 4, dotOuterDur: "28.8s", coreR: 9, pulseMax: 60,
  },
  {
    cx: 450, rGear: 28, gearStrokeW: 4, gearDur: "24s", delay: 0.12,
    rOuter: 30, rInner: 22, innerDash: "2 1", innerDur: "16s",
    rArc: 16, arcDur: "4.0s", dotInnerR: 3.5, dotInnerDur: "6.4s",
    dotOuterR: 3, dotOuterDur: "9.6s", coreR: 5, pulseStart: 5, pulseMax: 12,
  },
  {
    cx: 990, rGear: 28, gearStrokeW: 4, gearDur: "30s", delay: 0.12,
    rOuter: 30, rInner: 22, innerDash: "2 1", innerDur: "20s",
    rArc: 16, arcDur: "5.0s", dotInnerR: 3.5, dotInnerDur: "8.0s",
    dotOuterR: 3, dotOuterDur: "12.0s", coreR: 5, pulseStart: 5, pulseMax: 12,
  },
  {
    cx: 230, rGear: 58, gearStrokeW: 5, gearDur: "36s", delay: 0.22,
    rOuter: 62, rInner: 45, innerDash: "4 2", innerDur: "24s",
    rArc: 33, arcDur: "6.0s", dotInnerR: 3.5, dotInnerDur: "9.6s",
    dotOuterR: 3, dotOuterDur: "14.4s", coreR: 5, pulseStart: 5, pulseMax: 25,
  },
  {
    cx: 1210, rGear: 58, gearStrokeW: 5, gearDur: "48s", delay: 0.22,
    rOuter: 62, rInner: 45, innerDash: "4 2", innerDur: "32s",
    rArc: 33, arcDur: "8.0s", dotInnerR: 3.5, dotInnerDur: "12.8s",
    dotOuterR: 3, dotOuterDur: "19.2s", coreR: 5, pulseStart: 5, pulseMax: 25,
  },
];

export function HeroLogoEffects({ active = true, instant = false }) {
  const embers = [
    { path: "M 885 55 Q 875 10 895 -28", dur: "1.6s", begin: "0s" },
    { path: "M 850 110 Q 832 55 858 8", dur: "2.0s", begin: "0.45s" },
    { path: "M 895 85 Q 920 35 900 -18", dur: "1.8s", begin: "0.9s" },
    { path: "M 865 145 Q 850 95 878 40", dur: "2.2s", begin: "1.3s" },
  ];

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

      {/* 'i' Flame glow & embers bloom smoothly once the hero logo has settled */}
      <motion.g
        initial={instant ? false : { opacity: 0, scale: 0.78 }}
        animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
        transition={{
          duration: 0.55,
          delay: instant ? 0 : active ? 0.72 : 0,
          ease: EASE,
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

        {embers.map((e, i) => (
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

export function FuseWaveDivider() {
  const containerRef = useRef(null);
  const tickRefs = useRef([]);
  const labelRefs = useRef([]);
  const cursorMarkerRef = useRef(null);
  const pointerRef = useRef({ active: false, targetX: 720, smoothX: 720, boost: 0 });
  const scrollImpulseRef = useRef(0);

  const { scrollY } = useScroll();
  const rulerTicks = Array.from({ length: 73 }, (_, i) => i * 20);
  const labels = [0, 200, 400, 600, 800, 1000, 1200, 1400];

  useEffect(() => {
    let prevScroll = scrollY.get();
    const unsub = scrollY.on("change", (latest) => {
      const delta = Math.abs(latest - prevScroll);
      prevScroll = latest;
      scrollImpulseRef.current = Math.min(1.4, scrollImpulseRef.current + delta * 0.018);
    });

    let rafId = 0;
    const tick = (now) => {
      const p = pointerRef.current;
      p.smoothX += (p.targetX - p.smoothX) * 0.16;
      p.boost += ((p.active ? 1 : 0) - p.boost) * 0.12;
      scrollImpulseRef.current *= 0.92;

      const tSec = now * 0.001;
      for (let i = 0; i < rulerTicks.length; i++) {
        const line = tickRefs.current[i];
        if (!line) continue;

        const x = i * 20;
        const baseY2 = x % 100 === 0 ? 296 : 304;
        let lift = 0;
        let glow = 0;

        if (p.boost > 0.01) {
          const dist = Math.abs(x - p.smoothX);
          const prox = Math.max(0, 1 - dist / 150);
          lift += prox * prox * 22 * p.boost;
          glow = Math.max(glow, prox * p.boost);
        }

        if (scrollImpulseRef.current > 0.015) {
          const wave = Math.max(0, Math.sin(i * 0.35 - tSec * 7));
          lift += wave * 14 * scrollImpulseRef.current;
          glow = Math.max(glow, wave * scrollImpulseRef.current * 0.7);
        }

        line.setAttribute("y2", (baseY2 - lift).toFixed(1));
        if (glow > 0.55) {
          line.setAttribute("stroke", "#FFF3E2");
          line.setAttribute("stroke-width", "2.2");
        } else if (glow > 0.22) {
          line.setAttribute("stroke", "#F26B1D");
          line.setAttribute("stroke-width", "1.9");
        } else {
          line.setAttribute("stroke", "#2B3555");
          line.setAttribute("stroke-width", "1.5");
        }
      }

      for (let j = 0; j < labels.length; j++) {
        const lbl = labelRefs.current[j];
        if (!lbl) continue;
        const lx = j * 200;
        const dist = Math.abs(lx - p.smoothX);
        const prox = p.boost > 0.01 ? Math.max(0, 1 - dist / 180) * p.boost : 0;
        const scrollLift = scrollImpulseRef.current > 0.02
          ? Math.max(0, Math.sin(j * 0.9 - tSec * 7)) * 6 * scrollImpulseRef.current
          : 0;

        lbl.setAttribute("y", (290 - prox * 12 - scrollLift).toFixed(1));
        lbl.setAttribute("fill", prox > 0.3 ? "#F26B1D" : "#3A4670");
      }

      if (cursorMarkerRef.current) {
        cursorMarkerRef.current.setAttribute(
          "transform",
          `translate(${p.smoothX.toFixed(1)} 0)`
        );
        cursorMarkerRef.current.setAttribute("opacity", p.boost.toFixed(2));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      unsub();
      cancelAnimationFrame(rafId);
    };
  }, [scrollY, rulerTicks.length, labels.length]);

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / Math.max(rect.width, 1);
    pointerRef.current.active = true;
    pointerRef.current.targetX = xRatio * 1440;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <motion.div
      ref={containerRef}
      className="bd bd-interactive"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE }}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="fuse-spark-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {rulerTicks.map((x, idx) => (
          <line
            key={`tick-${x}`}
            ref={(node) => {
              tickRefs.current[idx] = node;
            }}
            x1={x}
            y1="312"
            x2={x}
            y2={x % 100 === 0 ? 296 : 304}
            stroke="#2B3555"
            strokeWidth="1.5"
          />
        ))}
        {labels.map((x, idx) => (
          <text
            key={`lbl-${x}`}
            ref={(node) => {
              labelRefs.current[idx] = node;
            }}
            x={x + 4}
            y="290"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fill="#3A4670"
          >
            {String(x / 10).padStart(3, "0")}
          </text>
        ))}

        {/* Motion-sensitive metric crosshair indicator */}
        <g ref={cursorMarkerRef} opacity="0">
          <line x1="0" y1="264" x2="0" y2="314" stroke="#F26B1D" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="-3.5" y="308.5" width="7" height="7" transform="rotate(45 0 312)" fill="#F26B1D" />
        </g>

        {/* Echo harmonic wave + shadow traces */}
        <g fill="none" stroke="#161C2E" strokeWidth="2">
          <path d={FUSE_WAVE_PATH} transform="translate(0 46)" />
          <path d={FUSE_WAVE_PATH} transform="translate(0 -46)" />
          <path d={FUSE_WAVE_PATH} transform="translate(0 92)" />
        </g>

        <path
          className="dr"
          pathLength={1}
          d={HARMONIC_WAVE_PATH}
          fill="none"
          stroke="#7FA2F0"
          strokeWidth="1.5"
          opacity="0.35"
          style={{ animationDuration: "13s", animationDirection: "reverse" }}
        />

        <path
          d={FUSE_WAVE_PATH}
          fill="none"
          stroke="#2B3555"
          strokeWidth="2"
          strokeDasharray="6 8"
        />

        {/* Glow orange outer burn + white-hot core */}
        <path
          className="dr"
          pathLength={1}
          d={FUSE_WAVE_PATH}
          fill="none"
          stroke="#F26B1D"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.45"
          filter="url(#fuse-spark-glow)"
        />
        <path
          className="dr"
          pathLength={1}
          d={FUSE_WAVE_PATH}
          fill="none"
          stroke="#F26B1D"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          className="dr"
          pathLength={1}
          d={FUSE_WAVE_PATH}
          fill="none"
          stroke="#FFF3E2"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Secondary cool-blue telemetry tracer node */}
        <circle r="4" fill="#7FA2F0" opacity="0.85">
          <animateMotion
            dur="13s"
            repeatCount="indefinite"
            keyPoints="1;0"
            keyTimes="0;1"
            calcMode="linear"
            path={HARMONIC_WAVE_PATH}
          />
        </circle>

        {/* Origami plane flying along the main fuse path */}
        <g>
          <animateMotion
            dur="10s"
            repeatCount="indefinite"
            rotate="auto"
            calcMode="spline"
            keyTimes="0;0.5;1"
            keyPoints="0;1;1"
            keySplines="0.42 0 0.58 1;0 0 1 1"
            path={FUSE_WAVE_PATH}
          />
          <animate
            attributeName="opacity"
            dur="10s"
            repeatCount="indefinite"
            values="1;1;0;0"
            keyTimes="0;0.5;0.52;1"
          />
          <g transform="translate(-46, -13) scale(0.16)">
            <OrigamiPlanePolygons strokeScale={2.1} />
          </g>
        </g>
      </svg>
    </motion.div>
  );
}

export function RacetrackDivider() {
  return (
    <div className="bd" aria-hidden="true">
      <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice">
        {TRACK_COLORS.map((color, i) => {
          const top = 20 + i * 20;
          const bottom = 300 - i * 20;
          const radius = 140 - i * 20;
          const d = `M260 ${top} H1180 A${radius} ${radius} 0 0 1 1180 ${bottom} H260 A${radius} ${radius} 0 0 1 260 ${top} Z`;
          const dur = TRACK_DURS[i];

          return (
            <g key={`lane-${i}`}>
              <path d={d} fill="none" stroke="#2B3555" strokeWidth="2" />
              <path
                className="cm"
                pathLength={1}
                d={d}
                fill="none"
                stroke={color}
                strokeWidth="2"
                opacity=".5"
                style={{ animationDuration: dur }}
              />
              <path
                className="cmh"
                pathLength={1}
                d={d}
                fill="none"
                stroke={color}
                strokeWidth="6"
                strokeLinecap="round"
                style={{ animationDuration: dur }}
              />
              <text
                x="300"
                y={top + 4}
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
                fill="#5B6B9E"
              >
                {i + 1}
              </text>
            </g>
          );
        })}
        <line
          x1="720"
          y1="20"
          x2="720"
          y2="300"
          stroke="#F26B1D"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}

export function PaperPlanesDivider() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div className="bd" aria-hidden="true" ref={ref}>
      <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice">
        {WAVE_LAYERS.map((w, i) => (
          <motion.g
            key={`wv-wrap-${i}`}
            initial={{ opacity: 0, y: 42 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 42 }}
            transition={{ duration: 0.65, delay: i * 0.11, ease: EASE }}
          >
            <path
              className="wv"
              d={`M-720 ${w.y} q180 ${w.amp} 360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0 t360 0`}
              fill="none"
              stroke={w.stroke}
              strokeWidth="2"
              style={{ animationDuration: w.dur }}
            />
          </motion.g>
        ))}

        {PLANE_FLIGHTS.map((flight, i) => (
          <motion.g
            key={`flight-${i}`}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.45 + i * 0.14, ease: EASE }}
          >
            <motion.path
              d={flight.path}
              fill="none"
              stroke="#3A4670"
              strokeWidth="1.5"
              strokeDasharray="4 10"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.9, delay: 0.45 + i * 0.14, ease: EASE }}
            />
            <g opacity={flight.opacity}>
              <animateMotion
                dur={flight.dur}
                repeatCount="indefinite"
                rotate="auto"
                path={flight.path}
              />
              <path
                d="M26 0 L-22 -14 L-12 0 L-22 14 Z M-12 0 L26 0"
                fill="none"
                stroke="#EDE9E0"
                strokeWidth="2"
                strokeLinejoin="round"
                transform={`scale(${flight.scale})`}
              />
            </g>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

export function HistogramEmbersDivider() {
  const containerRef = useRef(null);
  const barRefs = useRef([]);
  const pointerRef = useRef({ active: false, targetX: 720, smoothX: 720, boost: 0 });
  const scrollImpulseRef = useRef(0);

  const { scrollY } = useScroll();

  useEffect(() => {
    let prevScroll = scrollY.get();
    const unsub = scrollY.on("change", (latest) => {
      const delta = Math.abs(latest - prevScroll);
      prevScroll = latest;
      scrollImpulseRef.current = Math.min(1.3, scrollImpulseRef.current + delta * 0.015);
    });

    let rafId = 0;
    const tick = (now) => {
      const p = pointerRef.current;
      p.smoothX += (p.targetX - p.smoothX) * 0.14;
      p.boost += ((p.active ? 1 : 0) - p.boost) * 0.12;
      scrollImpulseRef.current *= 0.92;

      const tSec = now * 0.001;
      for (let i = 0; i < HISTOGRAM_BARS.length; i++) {
        const el = barRefs.current[i];
        if (!el) continue;

        const [h1, h2, durStr] = HISTOGRAM_BARS[i];
        const dur = parseFloat(durStr) || 5;
        const barX = 40 + i * 28 + 7;

        const basePhase = 0.5 - 0.5 * Math.cos((tSec / dur) * Math.PI * 2);
        let h = h1 + (h2 - h1) * basePhase;

        // Cursor proximity surge
        if (p.boost > 0.01) {
          const dist = Math.abs(barX - p.smoothX);
          const prox = Math.max(0, 1 - dist / 210);
          h += prox * prox * 125 * p.boost;
          if (prox * p.boost > 0.35) {
            el.setAttribute("stroke", "#F26B1D");
            el.setAttribute("stroke-width", "2.1");
          } else {
            el.setAttribute("stroke", i % 8 === 3 ? "#F26B1D" : "#3A4670");
            el.setAttribute("stroke-width", "1.6");
          }
        } else {
          el.setAttribute("stroke", i % 8 === 3 ? "#F26B1D" : "#3A4670");
          el.setAttribute("stroke-width", "1.6");
        }

        // Scroll velocity wave surge
        if (scrollImpulseRef.current > 0.015) {
          const wave = 0.5 + 0.5 * Math.sin(i * 0.45 - tSec * 6);
          h += wave * 68 * scrollImpulseRef.current;
        }

        const clamped = Math.min(278, Math.max(18, h));
        el.setAttribute("height", clamped.toFixed(1));
        el.setAttribute("y", (300 - clamped).toFixed(1));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      unsub();
      cancelAnimationFrame(rafId);
    };
  }, [scrollY]);

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / Math.max(rect.width, 1);
    pointerRef.current.active = true;
    pointerRef.current.targetX = xRatio * 1440;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      className="bd bd-interactive"
      aria-hidden="true"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice">
        {HISTOGRAM_BARS.map(([h1], i) => {
          const x = 40 + i * 28;
          const y1 = 300 - h1;
          const isAccent = i % 8 === 3;

          return (
            <rect
              key={`bar-${x}`}
              ref={(node) => {
                barRefs.current[i] = node;
              }}
              x={x}
              y={y1}
              width="14"
              height={h1}
              fill="none"
              stroke={isAccent ? "#F26B1D" : "#3A4670"}
              strokeWidth="1.6"
            />
          );
        })}
        <line x1="0" y1="301" x2="1440" y2="301" stroke="#2B3555" strokeWidth="2" />
      </svg>
      {EMBERS.map(([left, delay, dur], idx) => (
        <i
          key={`em-${idx}`}
          className="em"
          style={{ left, animationDelay: delay, animationDuration: dur }}
        />
      ))}
    </div>
  );
}

export function GearOrbitsDivider() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const innerBeadRefs = useRef([]);
  const outerBeadRefs = useRef([]);
  const pointerRef = useRef({ active: false, targetX: 720, targetY: 160, smoothX: 720, smoothY: 160, boost: 0 });
  const scrollImpulseRef = useRef(0);
  const { scrollY } = useScroll();

  const leftTicks = Array.from({ length: 18 }, (_, i) => i * 30);
  const rightTicks = Array.from({ length: 19 }, (_, i) => 900 + i * 30);

  useEffect(() => {
    let prevScroll = scrollY.get();
    let lastTime = performance.now();
    const innerAngles = GEAR_CLUSTERS.map((_, i) => i * 1.1 - Math.PI / 2);
    const outerAngles = GEAR_CLUSTERS.map((_, i) => i * 0.7 - Math.PI / 2);

    const unsub = scrollY.on("change", (latest) => {
      const delta = Math.abs(latest - prevScroll);
      prevScroll = latest;
      scrollImpulseRef.current = Math.min(2.4, scrollImpulseRef.current + delta * 0.03);
    });

    let rafId = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const p = pointerRef.current;
      p.smoothX += (p.targetX - p.smoothX) * 0.14;
      p.smoothY += (p.targetY - p.smoothY) * 0.14;
      p.boost += ((p.active ? 1 : 0) - p.boost) * 0.12;
      scrollImpulseRef.current *= 0.92;

      for (let i = 0; i < GEAR_CLUSTERS.length; i++) {
        const g = GEAR_CLUSTERS[i];
        const dist = Math.hypot(g.cx - p.smoothX, 160 - p.smoothY);
        const prox = p.boost > 0.01 ? Math.max(0, 1 - dist / 280) * p.boost : 0;
        const speedMult = 1 + prox * 4.5 + scrollImpulseRef.current * 2.8;

        const baseInnerOmega = (Math.PI * 2) / parseFloat(g.dotInnerDur);
        const baseOuterOmega = -(Math.PI * 2) / parseFloat(g.dotOuterDur);

        innerAngles[i] += baseInnerOmega * speedMult * dt;
        outerAngles[i] += baseOuterOmega * speedMult * dt;

        const innerEl = innerBeadRefs.current[i];
        if (innerEl) {
          innerEl.setAttribute("cx", (g.cx + g.rInner * Math.cos(innerAngles[i])).toFixed(2));
          innerEl.setAttribute("cy", (160 + g.rInner * Math.sin(innerAngles[i])).toFixed(2));
          innerEl.setAttribute("r", (g.dotInnerR + prox * 2.2).toFixed(2));
        }

        const outerEl = outerBeadRefs.current[i];
        if (outerEl) {
          outerEl.setAttribute("cx", (g.cx + g.rOuter * Math.cos(outerAngles[i])).toFixed(2));
          outerEl.setAttribute("cy", (160 + g.rOuter * Math.sin(outerAngles[i])).toFixed(2));
          outerEl.setAttribute("r", (g.dotOuterR + prox * 2).toFixed(2));
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      unsub();
      cancelAnimationFrame(rafId);
    };
  }, [scrollY]);

  const handlePointerMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerRef.current.active = true;
    pointerRef.current.targetX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 1440;
    pointerRef.current.targetY = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 320;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      className="bd bd-interactive"
      aria-hidden="true"
      ref={ref}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice">
        <motion.g
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          {leftTicks.map((x) => (
            <line
              key={`lt-${x}`}
              x1={x}
              y1="154"
              x2={x}
              y2="166"
              stroke="#2B3555"
              strokeWidth="1.5"
            />
          ))}
          {rightTicks.map((x) => (
            <line
              key={`rt-${x}`}
              x1={x}
              y1="154"
              x2={x}
              y2="166"
              stroke="#2B3555"
              strokeWidth="1.5"
            />
          ))}
          <line x1="0" y1="160" x2="560" y2="160" stroke="#2B3555" strokeWidth="1.5" />
          <line x1="880" y1="160" x2="1440" y2="160" stroke="#2B3555" strokeWidth="1.5" />
        </motion.g>

        {GEAR_CLUSTERS.map((g, i) => {
          const origin = `${g.cx}px 160px`;
          const pulseStart = g.pulseStart ?? g.coreR;
          return (
            <motion.g
              key={`gear-${i}`}
              initial={{ opacity: 0, y: 44, scale: 0.8 }}
              animate={
                inView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 44, scale: 0.8 }
              }
              transition={{ duration: 0.72, delay: g.delay, ease: EASE }}
              style={{ transformOrigin: origin }}
            >
              <g
                className="spin"
                style={{ transformOrigin: origin, animationDuration: g.gearDur }}
              >
                <circle
                  cx={g.cx}
                  cy="160"
                  r={g.rGear}
                  fill="none"
                  stroke="#2B3555"
                  strokeWidth={g.gearStrokeW}
                  strokeDasharray="1.5 9.5"
                />
              </g>
              <circle
                cx={g.cx}
                cy="160"
                r={g.rOuter}
                fill="none"
                stroke="#2B3555"
                strokeWidth="2"
              />
              <g
                className="spin rev"
                style={{ transformOrigin: origin, animationDuration: g.innerDur }}
              >
                <circle
                  cx={g.cx}
                  cy="160"
                  r={g.rInner}
                  fill="none"
                  stroke="#3A4670"
                  strokeWidth="2"
                  strokeDasharray={g.innerDash}
                />
              </g>
              <g
                className="spin"
                style={{ transformOrigin: origin, animationDuration: g.arcDur }}
              >
                <path
                  d={`M${g.cx} ${160 - g.rArc} A${g.rArc} ${g.rArc} 0 0 1 ${g.cx + g.rArc} 160`}
                  fill="none"
                  stroke="#F26B1D"
                  strokeWidth="3"
                />
              </g>
              <circle
                ref={(node) => {
                  innerBeadRefs.current[i] = node;
                }}
                cx={g.cx}
                cy={160 - g.rInner}
                r={g.dotInnerR}
                fill="#7FA2F0"
              />
              <circle
                ref={(node) => {
                  outerBeadRefs.current[i] = node;
                }}
                cx={g.cx}
                cy={160 - g.rOuter}
                r={g.dotOuterR}
                fill="#F26B1D"
              />
              <circle cx={g.cx} cy="160" r={g.coreR} fill="#F26B1D" />
              <circle cx={g.cx} cy="160" r="9" fill="none" stroke="#F26B1D" strokeWidth="2">
                <animate
                  attributeName="r"
                  values={`${pulseStart};${g.pulseMax}`}
                  dur="3s"
                  repeatCount="indefinite"
                />
                <animate attributeName="opacity" values="1;0" dur="3s" repeatCount="indefinite" />
              </circle>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

const BATON_SLICES = [
  { key: "B", clip: "inset(0 77.5% 0 0%)", delay: 0 },
  { key: "a", clip: "inset(0 59.3% 0 22.5%)", delay: 0.09 },
  { key: "t", clip: "inset(0 44.9% 0 40.7%)", delay: 0.18 },
  { key: "o", clip: "inset(0 21.4% 0 55.1%)", delay: 0.27 },
  { key: "n", clip: "inset(0 0% 0 78.6%)", delay: 0.36 },
];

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
        <div
          style={{
            position: "relative",
            width: "100%",
          }}
        >
          {/* Intrinsic layout sizer */}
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
          {BATON_SLICES.map((slice, idx) => (
            <motion.div
              key={slice.key}
              initial={{ opacity: 0, y: 26 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
              transition={{
                duration: 0.55,
                delay: inView ? slice.delay : 0,
                ease: EASE,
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
                alt={idx === 0 ? "Baton Systems logo" : ""}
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

export function FooterSignalDivider() {
  const ticks = Array.from({ length: 37 }, (_, i) => i * 40);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 24"
      preserveAspectRatio="none"
      style={{
        display: "block",
        margin: "0 -48px 52px",
        width: "calc(100% + 96px)",
        height: 24,
      }}
    >
      <defs>
        <linearGradient id="ft-beam-orange" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F26B1D" stopOpacity="0" />
          <stop offset="50%" stopColor="#F26B1D" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFF3E2" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="ft-beam-blue" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7FA2F0" stopOpacity="1" />
          <stop offset="50%" stopColor="#7FA2F0" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#7FA2F0" stopOpacity="0" />
        </linearGradient>
      </defs>

      <line x1="0" y1="12" x2="1440" y2="12" stroke="#232B42" strokeWidth="1.5" />
      {ticks.map((x, i) => (
        <line
          key={`ft-t-${x}`}
          x1={x}
          y1={i % 6 === 0 ? 5 : 9}
          x2={x}
          y2={i % 6 === 0 ? 19 : 15}
          stroke="#2B3555"
          strokeWidth="1.2"
        />
      ))}

      {/* Leading orange signal beam */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="-260 0; 1540 0"
          dur="4.8s"
          repeatCount="indefinite"
        />
        <rect x="0" y="10.5" width="220" height="3" fill="url(#ft-beam-orange)" />
        <rect x="216" y="8" width="8" height="8" transform="rotate(45 220 12)" fill="#FFF3E2" />
      </g>

      {/* Returning blue telemetry pulse */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="1540 0; -260 0"
          dur="6.4s"
          repeatCount="indefinite"
        />
        <rect x="0" y="11" width="180" height="2" fill="url(#ft-beam-blue)" />
        <circle cx="0" cy="12" r="3.5" fill="#7FA2F0" />
      </g>
    </svg>
  );
}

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

          {/* Subtle horizon altitude grid lines */}
          <line x1="0" y1="110" x2="1440" y2="110" stroke="#141928" strokeWidth="1" />
          <line x1="0" y1="210" x2="1440" y2="210" stroke="#171E30" strokeWidth="1" strokeDasharray="6 10" />
          <line x1="0" y1="310" x2="1440" y2="310" stroke="#141928" strokeWidth="1" />

          {/* Faint full flight guide */}
          <path
            d="M -80 340 C 320 310, 720 185, 1540 50"
            fill="none"
            stroke="#1E2538"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />

          {/* Scroll-drawn primary orange slipstream */}
          <motion.path
            d="M -80 340 C 320 310, 720 185, 1540 50"
            fill="none"
            stroke="url(#giant-contrail-or)"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ pathLength: contrailLength }}
          />
          {/* Scroll-drawn secondary cool-blue wingtip contrail */}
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

export { NeuralNetworkBackground } from "./NeuralBackground";
