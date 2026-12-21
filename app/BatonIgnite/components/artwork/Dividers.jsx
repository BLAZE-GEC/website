"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MOTION_EASE } from "../../data/event";
import {
  EMBERS,
  FUSE_WAVE_PATH,
  GEAR_CLUSTERS,
  HARMONIC_WAVE_PATH,
  HISTOGRAM_BARS,
  PLANE_FLIGHTS,
  TRACK_COLORS,
  TRACK_DURATIONS,
  WAVE_LAYERS,
} from "../../data/artwork";
import { useActiveAnimationFrame } from "../../hooks/useActiveAnimationFrame";
import { OrigamiPlanePolygons } from "./BrandMarks";

const RULER_TICKS = Array.from({ length: 73 }, (_, i) => i * 20);
const RULER_LABELS = [0, 200, 400, 600, 800, 1000, 1200, 1400];
const LEFT_AXIS_TICKS = Array.from({ length: 18 }, (_, i) => i * 30);
const RIGHT_AXIS_TICKS = Array.from({ length: 19 }, (_, i) => 900 + i * 30);
const FOOTER_SIGNAL_TICKS = Array.from({ length: 37 }, (_, i) => i * 40);

export function FuseWaveDivider() {
  const containerRef = useRef(null);
  const tickRefs = useRef([]);
  const labelRefs = useRef([]);
  const cursorMarkerRef = useRef(null);
  const pointerRef = useRef({ active: false, targetX: 720, smoothX: 720, boost: 0 });

  useActiveAnimationFrame(
    containerRef,
    (now, _dt, scrollImpulse) => {
      const p = pointerRef.current;
      p.smoothX += (p.targetX - p.smoothX) * 0.16;
      p.boost += ((p.active ? 1 : 0) - p.boost) * 0.12;

      const tSec = now * 0.001;
      for (let i = 0; i < RULER_TICKS.length; i++) {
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

        if (scrollImpulse > 0.015) {
          const wave = Math.max(0, Math.sin(i * 0.35 - tSec * 7));
          lift += wave * 14 * scrollImpulse;
          glow = Math.max(glow, wave * scrollImpulse * 0.7);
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

      for (let j = 0; j < RULER_LABELS.length; j++) {
        const lbl = labelRefs.current[j];
        if (!lbl) continue;
        const lx = j * 200;
        const dist = Math.abs(lx - p.smoothX);
        const prox = p.boost > 0.01 ? Math.max(0, 1 - dist / 180) * p.boost : 0;
        const scrollLift =
          scrollImpulse > 0.02
            ? Math.max(0, Math.sin(j * 0.9 - tSec * 7)) * 6 * scrollImpulse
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
    },
    { scrollImpulseFactor: 0.018, scrollImpulseCap: 1.4 }
  );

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
      transition={{ duration: 0.6, ease: MOTION_EASE }}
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

        {RULER_TICKS.map((x, idx) => (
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
        {RULER_LABELS.map((x, idx) => (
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

        <g ref={cursorMarkerRef} opacity="0">
          <line x1="0" y1="264" x2="0" y2="314" stroke="#F26B1D" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="-3.5" y="308.5" width="7" height="7" transform="rotate(45 0 312)" fill="#F26B1D" />
        </g>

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
          const dur = TRACK_DURATIONS[i];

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
            transition={{ duration: 0.65, delay: i * 0.11, ease: MOTION_EASE }}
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
            transition={{ duration: 0.7, delay: 0.45 + i * 0.14, ease: MOTION_EASE }}
          >
            <motion.path
              d={flight.path}
              fill="none"
              stroke="#3A4670"
              strokeWidth="1.5"
              strokeDasharray="4 10"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.9, delay: 0.45 + i * 0.14, ease: MOTION_EASE }}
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

  useActiveAnimationFrame(
    containerRef,
    (now, _dt, scrollImpulse) => {
      const p = pointerRef.current;
      p.smoothX += (p.targetX - p.smoothX) * 0.14;
      p.boost += ((p.active ? 1 : 0) - p.boost) * 0.12;

      const tSec = now * 0.001;
      for (let i = 0; i < HISTOGRAM_BARS.length; i++) {
        const el = barRefs.current[i];
        if (!el) continue;

        const [h1, h2, durStr] = HISTOGRAM_BARS[i];
        const dur = parseFloat(durStr) || 5;
        const barX = 40 + i * 28 + 7;

        const basePhase = 0.5 - 0.5 * Math.cos((tSec / dur) * Math.PI * 2);
        let h = h1 + (h2 - h1) * basePhase;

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

        if (scrollImpulse > 0.015) {
          const wave = 0.5 + 0.5 * Math.sin(i * 0.45 - tSec * 6);
          h += wave * 68 * scrollImpulse;
        }

        const clamped = Math.min(278, Math.max(18, h));
        el.setAttribute("height", clamped.toFixed(1));
        el.setAttribute("y", (300 - clamped).toFixed(1));
      }
    },
    { scrollImpulseFactor: 0.015, scrollImpulseCap: 1.3 }
  );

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
  const innerAnglesRef = useRef(GEAR_CLUSTERS.map((_, i) => i * 1.1 - Math.PI / 2));
  const outerAnglesRef = useRef(GEAR_CLUSTERS.map((_, i) => i * 0.7 - Math.PI / 2));
  const pointerRef = useRef({
    active: false,
    targetX: 720,
    targetY: 160,
    smoothX: 720,
    smoothY: 160,
    boost: 0,
  });

  useActiveAnimationFrame(
    ref,
    (_now, dt, scrollImpulse) => {
      const p = pointerRef.current;
      p.smoothX += (p.targetX - p.smoothX) * 0.14;
      p.smoothY += (p.targetY - p.smoothY) * 0.14;
      p.boost += ((p.active ? 1 : 0) - p.boost) * 0.12;

      const innerAngles = innerAnglesRef.current;
      const outerAngles = outerAnglesRef.current;

      for (let i = 0; i < GEAR_CLUSTERS.length; i++) {
        const g = GEAR_CLUSTERS[i];
        const dist = Math.hypot(g.cx - p.smoothX, 160 - p.smoothY);
        const prox = p.boost > 0.01 ? Math.max(0, 1 - dist / 280) * p.boost : 0;
        const speedMult = 1 + prox * 4.5 + scrollImpulse * 2.8;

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
    },
    { scrollImpulseFactor: 0.03, scrollImpulseCap: 2.4 }
  );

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
          transition={{ duration: 0.65, ease: MOTION_EASE }}
        >
          {LEFT_AXIS_TICKS.map((x) => (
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
          {RIGHT_AXIS_TICKS.map((x) => (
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
              transition={{ duration: 0.72, delay: g.delay, ease: MOTION_EASE }}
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

export function FooterSignalDivider() {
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
      {FOOTER_SIGNAL_TICKS.map((x, i) => (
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
