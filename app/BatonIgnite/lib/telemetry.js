import { REG_CLOSE_DATE, REG_OPEN_DATE, REGISTRATION_CLOSED } from "../data/event";

// Placeholder fallback used during SSR before the client clock hydrates live telemetry.
export const DEFAULT_TELEMETRY = {
  phase: "Registration Closed",
  phaseNote:
    "Registration closed on 30 December 2026.\nUpdated dates for Bootcamp, Proposals & Grand Finale will be revealed soon.",
  next: "Expert bootcamp",
  nextIn: "revealed soon",
  countdownLabel: "REGISTRATION CLOSED",
  pct: "calc((100% - 16.66%) * 0.200)",
  d: "--",
  h: "--",
  m: "--",
  s: "--",
  nodeColors: ["#F26B1D", "#F26B1D", "#071738", "#071738", "#071738", "#071738"],
};

export function computeTelemetry(now) {
  const msPerDay = 864e5;
  if (REGISTRATION_CLOSED || now > REG_CLOSE_DATE) {
    return DEFAULT_TELEMETRY;
  }

  const registrationOpen = now <= REG_CLOSE_DATE;

  if (now < REG_OPEN_DATE) {
    return {
      ...DEFAULT_TELEMETRY,
      phase: "Opening soon",
      phaseNote:
        "Announcements start 17 December. Gather 2 to 5 teammates. Final-year BE/BTech/BCA/MCA/MTech students (any stream).",
      next: "Outreach begins",
      nextIn: "soon",
      pct: "calc((100% - 16.66%) * 0.000)",
      nodeColors: Array(6).fill("#071738"),
    };
  }

  if (registrationOpen) {
    const remainingMs = Math.max(REG_CLOSE_DATE - now, 0);
    const daysLeft = Math.ceil(remainingMs / msPerDay);
    const isSameDay =
      REG_CLOSE_DATE.getFullYear() === now.getFullYear() &&
      REG_CLOSE_DATE.getMonth() === now.getMonth() &&
      REG_CLOSE_DATE.getDate() === now.getDate();

    const span = Math.max(REG_CLOSE_DATE - REG_OPEN_DATE, 1);
    const fraction = Math.min(Math.max((now - REG_OPEN_DATE) / span, 0), 1) * 0.2;

    return {
      phase: "Registration Extended · Open",
      phaseNote:
        "Free registration extended till 30 December 2026.\nRevised dates for Bootcamp, Proposals & Finale will be revealed soon.",
      next: "Registration closes (Extended)",
      nextIn: isSameDay ? "today" : daysLeft <= 1 ? "tomorrow" : `in ${daysLeft} days`,
      countdownLabel: "REGISTRATION CLOSES IN",
      pct: `calc((100% - 16.66%) * ${fraction.toFixed(3)})`,
      d: String(Math.floor(remainingMs / msPerDay)).padStart(2, "0"),
      h: String(Math.floor((remainingMs % msPerDay) / 36e5)).padStart(2, "0"),
      m: String(Math.floor((remainingMs % 36e5) / 6e4)).padStart(2, "0"),
      s: String(Math.floor((remainingMs % 6e4) / 1e3)).padStart(2, "0"),
      nodeColors: ["#F26B1D", "#071738", "#071738", "#071738", "#071738", "#071738"],
    };
  }

  return {
    phase: "Schedule updating",
    phaseNote:
      "Registration closed on 30 December 2026.\nUpdated dates for Bootcamp, Proposals & Grand Finale will be revealed soon.",
    next: "Updated schedule",
    nextIn: "revealed soon",
    countdownLabel: "UPDATED SCHEDULE",
    pct: "calc((100% - 16.66%) * 0.200)",
    d: "--",
    h: "--",
    m: "--",
    s: "--",
    nodeColors: ["#F26B1D", "#F26B1D", "#071738", "#071738", "#071738", "#071738"],
  };
}
