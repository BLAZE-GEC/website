import {
  MILESTONE_DATES,
  MILESTONE_NAMES,
  PHASE_COPY,
} from "../data/event";

// Placeholder fallback used during SSR before the client clock hydrates live telemetry.
export const DEFAULT_TELEMETRY = {
  phase: PHASE_COPY[0][0],
  phaseNote: PHASE_COPY[0][1],
  next: MILESTONE_NAMES[0],
  nextIn: "soon",
  pct: "calc((100% - 16.66%) * 0.000)",
  d: "--",
  h: "--",
  m: "--",
  s: "--",
  nodeColors: Array(6).fill("#071738"),
};

export function computeTelemetry(now) {
  let nextIdx = MILESTONE_DATES.findIndex((date) => date > now);
  if (nextIdx < 0) nextIdx = MILESTONE_DATES.length;

  const activeIdx = nextIdx - 1;
  const msPerDay = 864e5;
  const daysLeft =
    nextIdx < MILESTONE_DATES.length
      ? Math.ceil((MILESTONE_DATES[nextIdx] - now) / msPerDay)
      : 0;

  let fraction = 0;
  if (activeIdx >= 0 && activeIdx < MILESTONE_DATES.length - 1) {
    const span = MILESTONE_DATES[activeIdx + 1] - MILESTONE_DATES[activeIdx];
    fraction = (activeIdx + (now - MILESTONE_DATES[activeIdx]) / span) / 5;
  } else if (activeIdx >= MILESTONE_DATES.length - 1) {
    fraction = 1;
  }

  const remainingMs = Math.max(MILESTONE_DATES[5] - now, 0);
  const nodeColors = MILESTONE_DATES.map((_, idx) =>
    idx <= activeIdx ? "#F26B1D" : "#071738"
  );

  const nextMilestone = MILESTONE_DATES[nextIdx];
  const isSameDay =
    nextMilestone &&
    nextMilestone.getFullYear() === now.getFullYear() &&
    nextMilestone.getMonth() === now.getMonth() &&
    nextMilestone.getDate() === now.getDate();

  return {
    phase: PHASE_COPY[nextIdx][0],
    phaseNote: PHASE_COPY[nextIdx][1],
    next: nextIdx < MILESTONE_DATES.length ? MILESTONE_NAMES[nextIdx] : "See you there",
    nextIn:
      nextIdx < MILESTONE_DATES.length
        ? isSameDay
          ? "today"
          : daysLeft <= 1
            ? "tomorrow"
            : `in ${daysLeft} days`
        : "today",
    pct: `calc((100% - 16.66%) * ${fraction.toFixed(3)})`,
    d: String(Math.floor(remainingMs / msPerDay)).padStart(2, "0"),
    h: String(Math.floor((remainingMs % msPerDay) / 36e5)).padStart(2, "0"),
    m: String(Math.floor((remainingMs % 36e5) / 6e4)).padStart(2, "0"),
    s: String(Math.floor((remainingMs % 6e4) / 1e3)).padStart(2, "0"),
    nodeColors,
  };
}
