"use client";

import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export const BATON_SYSTEMS_URL = "https://batonsystems.com";
const INSTAGRAM_URL =
  "https://www.instagram.com/baton__ignite?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==";
const IDEATOR_INSTAGRAM_URL =
  "https://www.instagram.com/ideator_gect?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==";

export const SOCIAL_LINKS = [
  { label: "@baton__ignite", href: INSTAGRAM_URL, kind: "instagram" },
  { label: "@ideator_gect", href: IDEATOR_INSTAGRAM_URL, kind: "instagram" },
  { label: "batonsystems.com", href: BATON_SYSTEMS_URL, kind: "globe" },
];

export const MILESTONE_DATES = [
  "2026-12-15",
  "2026-12-26",
  "2026-12-27",
  "2027-01-02",
  "2027-01-10",
  "2027-01-17",
].map((d) => new Date(`${d}T00:00:00+05:30`));

export const MILESTONE_NAMES = [
  "Outreach begins",
  "Problem statement",
  "Bootcamp + proposals open",
  "Proposals close",
  "Top 20 announced",
  "Grand Finale",
];

export const PHASE_COPY = [
  ["Opening soon", "Announcements start 15 December. Start forming your team."],
  [
    "Outreach and team forming",
    "Gather 3 to 5 teammates. The problem statement arrives 26 December.",
  ],
  [
    "Problem statement released",
    "Bootcamp with Baton Systems experts follows on 27 December.",
  ],
  ["Proposals are open", "Submit your project proposal before 2 January."],
  [
    "Experts are evaluating",
    "Proposals are under review. Top 20 announced 10 January.",
  ],
  [
    "Finalists announced",
    "Top 20 teams are preparing for the Grand Finale.",
  ],
  ["Grand Finale is live", "Live challenge, build, demo and prizes."],
];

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
  nodeColors: Array(6).fill("#07090F"),
};

export function computeTelemetry(now) {
  let nx = MILESTONE_DATES.findIndex((t) => t > now);
  if (nx < 0) nx = 6;
  const idx = nx - 1;
  const day = 864e5;
  const left = nx < 6 ? Math.ceil((MILESTONE_DATES[nx] - now) / day) : 0;

  let fraction = 0;
  if (idx >= 0 && idx < 5) {
    fraction =
      (idx +
        (now - MILESTONE_DATES[idx]) /
          (MILESTONE_DATES[idx + 1] - MILESTONE_DATES[idx])) /
      5;
  } else if (idx >= 5) {
    fraction = 1;
  }

  const ms = Math.max(MILESTONE_DATES[5] - now, 0);
  const nodeColors = MILESTONE_DATES.map((_, i) =>
    i <= idx ? "#F26B1D" : "#07090F"
  );

  return {
    phase: PHASE_COPY[nx][0],
    phaseNote: PHASE_COPY[nx][1],
    next: nx < 6 ? MILESTONE_NAMES[nx] : "See you there",
    nextIn: nx < 6 ? (left <= 1 ? "tomorrow" : `in ${left} days`) : "today",
    pct: `calc((100% - 16.66%) * ${fraction.toFixed(3)})`,
    d: String(Math.floor(ms / day)).padStart(2, "0"),
    h: String(Math.floor((ms % day) / 36e5)).padStart(2, "0"),
    m: String(Math.floor((ms % 36e5) / 6e4)).padStart(2, "0"),
    s: String(Math.floor((ms % 6e4) / 1e3)).padStart(2, "0"),
    nodeColors,
  };
}

export function CountdownUnit({ value, label }) {
  return (
    <div>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.b
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: EASE }}
        >
          {value}
        </motion.b>
      </AnimatePresence>
      {label}
    </div>
  );
}

export function SocialLinksRow({ direction = "column" }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: direction,
        flexWrap: direction === "row" ? "wrap" : "nowrap",
        justifyContent: direction === "row" ? "center" : "flex-start",
        gap: direction === "row" ? "12px 24px" : 10,
        marginTop: direction === "row" ? 0 : 8,
      }}
    >
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "underline",
          }}
        >
          {item.kind === "instagram" ? (
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          )}
          {item.label}
        </a>
      ))}
    </div>
  );
}
