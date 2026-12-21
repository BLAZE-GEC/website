"use client";

import { useEffect, useState } from "react";
import { computeTelemetry, DEFAULT_TELEMETRY } from "../lib/telemetry";

export function useEventTelemetry({ smoothScroll = false } = {}) {
  const [telemetry, setTelemetry] = useState(DEFAULT_TELEMETRY);

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    const prevScroll = document.documentElement.style.scrollBehavior;

    document.body.style.backgroundColor = "#071738";
    if (smoothScroll) {
      document.documentElement.style.scrollBehavior = "smooth";
    }

    const tick = () => setTelemetry(computeTelemetry(new Date()));
    tick();
    const timer = setInterval(tick, 1000);

    return () => {
      clearInterval(timer);
      document.body.style.backgroundColor = prevBg;
      if (smoothScroll) {
        document.documentElement.style.scrollBehavior = prevScroll;
      }
    };
  }, [smoothScroll]);

  return telemetry;
}
