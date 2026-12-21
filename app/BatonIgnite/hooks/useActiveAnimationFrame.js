"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";

// Pauses offscreen SVG animation loops and respects reduced-motion preferences
export function useActiveAnimationFrame(
  targetRef,
  onTick,
  { scrollImpulseFactor = 0.015, scrollImpulseCap = 1.4 } = {}
) {
  const { scrollY } = useScroll();
  const scrollImpulseRef = useRef(0);
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  useEffect(() => {
    const el = targetRef.current;
    if (!el || typeof window === "undefined") return undefined;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery ? motionQuery.matches : false;
    let inViewport = true;
    let rafId = 0;
    let prevScroll = scrollY.get();
    let lastTime = performance.now();

    const loop = (now) => {
      rafId = 0;
      if (reducedMotion || !inViewport) return;
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      scrollImpulseRef.current *= 0.92;
      onTickRef.current(now, dt, scrollImpulseRef.current);
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (rafId || reducedMotion || !inViewport) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const unsubScroll = scrollY.on("change", (latest) => {
      const delta = Math.abs(latest - prevScroll);
      prevScroll = latest;
      if (!reducedMotion) {
        scrollImpulseRef.current = Math.min(
          scrollImpulseCap,
          scrollImpulseRef.current + delta * scrollImpulseFactor
        );
      }
    });

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              inViewport = entry.isIntersecting;
              if (inViewport) start();
              else stop();
            },
            { rootMargin: "120px 0px" }
          )
        : null;

    if (observer) observer.observe(el);

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion) stop();
      else start();
    };
    motionQuery?.addEventListener?.("change", handleMotionChange);

    start();

    return () => {
      stop();
      unsubScroll();
      observer?.disconnect();
      motionQuery?.removeEventListener?.("change", handleMotionChange);
    };
  }, [targetRef, scrollY, scrollImpulseFactor, scrollImpulseCap]);
}
