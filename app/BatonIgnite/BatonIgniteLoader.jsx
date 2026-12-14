"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { OrigamiPlaneMark } from "./FuseArtwork";

const EASE = [0.22, 1, 0.36, 1];

export function BatonIgniteLoader({ onReveal }) {
  const [done, setDone] = useState(false);
  const [swipeActive, setSwipeActive] = useState(false);
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;

  const swipeX = useMotionValue(-20);
  const curtainClip = useTransform(swipeX, (v) => {
    const pct = Math.max(0, Math.min(100, v));
    return `inset(0 0 0 ${pct}%)`;
  });
  const seamLeft = useTransform(swipeX, (v) => `${Math.max(-2, Math.min(102, v))}%`);
  const seamOpacity = useTransform(swipeX, [-12, 2, 95, 110], [0, 0.9, 0.9, 0]);
  const planeLeft = useTransform(swipeX, (v) => `${v}%`);
  const planeTilt = useTransform(swipeX, [-20, 45, 125], [-4, 1.5, -2.5]);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrolledDown = typeof window !== "undefined" && window.scrollY > 115;

    if (reduced || scrolledDown) {
      onRevealRef.current?.();
      setDone(true);
      return undefined;
    }

    let revealFired = false;
    let controls = null;

    const startSwipeTimer = setTimeout(() => {
      setSwipeActive(true);
      controls = animate(swipeX, 126, {
        duration: 0.92,
        ease: [0.32, 0, 0.22, 1],
        onUpdate: (latest) => {
          if (!revealFired && latest >= 24) {
            revealFired = true;
            onRevealRef.current?.();
          }
        },
        onComplete: () => {
          if (!revealFired) {
            revealFired = true;
            onRevealRef.current?.();
          }
          setDone(true);
        },
      });
    }, 1180);

    return () => {
      clearTimeout(startSwipeTimer);
      controls?.stop();
    };
  }, [swipeX]);

  if (done) return null;

  return (
    <div
      className="bi-loader-root"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: swipeActive ? "none" : "auto",
        overflow: "hidden",
      }}
    >
      {/* Solid `#07090F` curtain clipped away from left to right behind the plane */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background: "#071738",
          clipPath: curtainClip,
          WebkitClipPath: curtainClip,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(22px, 4vw, 52px)",
            flexWrap: "wrap",
          }}
        >
          <motion.img
            src="/assets/baton-ignite/ideator-innovation-logo.png"
            alt="Ideator"
            initial={{ opacity: 0, x: -20, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.48, delay: 0.06, ease: EASE }}
            style={{
              height: "clamp(84px, 11vw, 132px)",
              width: "auto",
              display: "block",
            }}
          />

          <motion.span
            initial={{ opacity: 0, scale: 0.35, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.38, delay: 0.38, ease: EASE }}
            style={{
              fontFamily: "var(--font-fuse-display), 'Chakra Petch', sans-serif",
              fontSize: "clamp(28px, 3.8vw, 44px)",
              fontWeight: 700,
              color: "#F26B1D",
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            ×
          </motion.span>

          <motion.div
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.48, delay: 0.62, ease: EASE }}
            style={{
              background: "linear-gradient(180deg, #FFFFFF 0%, #F4F7FC 100%)",
              padding: "14px 26px",
              borderRadius: 10,
              border: "1px solid rgba(127, 162, 240, 0.38)",
              borderBottom: "3px solid #F36B1C",
              boxShadow: "0 12px 32px rgba(4, 44, 113, 0.42)",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            <img
              src="/assets/baton-ignite/baton-systems-logo.png"
              alt="Baton Systems"
              style={{
                height: "clamp(38px, 4.9vw, 60px)",
                width: "auto",
                display: "block",
              }}
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.84, ease: EASE }}
          style={{
            marginTop: 28,
            fontFamily: "var(--font-fuse-mono), 'JetBrains Mono', monospace",
            fontSize: 12,
            letterSpacing: "0.24em",
            color: "#7FA2F0",
            textAlign: "center",
          }}
        >
          BATON IGNITE · 2027
        </motion.div>
      </motion.div>

      {/* Crisp vertical slipstream beam along the advancing wipe edge */}
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: seamLeft,
          width: 2,
          marginLeft: -1,
          opacity: seamOpacity,
          background:
            "linear-gradient(180deg, rgba(168,85,247,0) 0%, rgba(168,85,247,0.85) 35%, #FFFFFF 50%, rgba(127,162,240,0.85) 65%, rgba(127,162,240,0) 100%)",
          boxShadow: "0 0 18px rgba(168, 85, 247, 0.55)",
          pointerEvents: "none",
        }}
      />

      {/* Transparent white-line origami plane slicing left-to-right across the screen */}
      <motion.div
        style={{
          position: "absolute",
          top: "50%",
          left: planeLeft,
          width: "clamp(220px, 28vw, 380px)",
          x: "-96%",
          y: "-50%",
          rotate: planeTilt,
          pointerEvents: "none",
          filter: "drop-shadow(0 0 12px rgba(255, 255, 255, 0.24))",
        }}
      >
        <OrigamiPlaneMark strokeScale={1.1} />
      </motion.div>
    </div>
  );
}
