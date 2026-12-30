export const MOTION_EASE = [0.22, 1, 0.36, 1];
export const SCROLL_VIEWPORT = { once: true, amount: 0.2 };

export const BATON_SYSTEMS_URL = "https://batonsystems.com";
export const OFFICIAL_SITE_URL = "https://ignite.batonsystems.com";
export const BROCHURE_URL = "/assets/baton-ignite/baton-ignite-brochure-2027.pdf";
export const QR_CODE_URL = "/assets/baton-ignite/baton-ignite-qr.svg";
export const REGISTER_URL =
  "https://unstop.com/o/dk0BqRJ?lb=useDI17l&utm_medium=Share&utm_source=competitions&utm_campaign=Fhnadrqx86309";
const BATON_INSTAGRAM_URL =
  "https://www.instagram.com/baton__ignite?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==";
const IDEATOR_INSTAGRAM_URL =
  "https://www.instagram.com/ideator_gect?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==";

export const SOCIAL_LINKS = [
  { label: "@baton__ignite", href: BATON_INSTAGRAM_URL, kind: "instagram" },
  { label: "@ideator_gect", href: IDEATOR_INSTAGRAM_URL, kind: "instagram" },
  { label: "batonsystems.com", href: BATON_SYSTEMS_URL, kind: "globe" },
];

export const NAV_LINKS = [
  { label: "THE FUSE", href: "#fuse" },
  { label: "FLIGHT RULES", href: "#rules" },
  { label: "PAYLOAD", href: "#payload" },
  { label: "SPONSOR", href: "#spons" },
];

export const REG_OPEN_DATE = new Date("2026-12-16T00:00:00+05:30");
export const REG_CLOSE_DATE = new Date("2026-12-30T23:59:00+05:30");
export const REGISTRATION_CLOSED = true;

export const QUICK_FACTS = [
  { label: "GRAND FINALE", value: "Revealed soon" },
  { label: "TEAM SIZE", value: "2–5 members" },
  { label: "FINALISTS", value: "Top 20 teams" },
  { label: "TOP PRIZE", value: "₹30,000", highlight: true },
];

export const ROUTE_STOPS = [
  { title: "Outreach", date: "17 DEC" },
  { title: "Registration closed", date: "30 DEC" },
  { title: "Expert bootcamp", date: "REVEALED SOON" },
  { title: "Proposals close", date: "REVEALED SOON" },
  { title: "Top 20 announced", date: "REVEALED SOON" },
  { title: "Grand Finale", date: "REVEALED SOON" },
];

export const STEPS = [
  {
    num: "1",
    title: "Form your team",
    body: ["2–5 members, final-year BE / BTech / BCA / MCA / MTech (any stream)."],
  },
  {
    num: "2",
    title: "Send a proposal",
    body: [
      "Develop a proposal for a Finance AI/ML use case.",
      "No prototype needed.",
    ],
  },
  {
    num: "3",
    title: "Make the top 20",
    body: [
      "Jury from Baton Systems shortlist.",
      "Finalists get a live challenge.",
    ],
  },
];

export const TIMELINE_ITEMS = [
  {
    date: "17 – 30 DEC",
    title: "Announcement & Registration",
    body: "Event announcement, publicity, student outreach and free registration across campuses (closed on 30 Dec).",
    side: "left",
  },
  {
    date: "30 DEC",
    title: "Registration closed",
    body: "Final deadline reached. Registration for Baton Ignite 2027 is now closed.",
    side: "right",
  },
  {
    date: "WILL BE REVEALED SOON",
    title: "Expert bootcamp",
    body: "Baton Systems experts explain Finance stream requirements, submission guidelines, expectations, and host Q&A. Revised date will be revealed soon.",
    side: "left",
  },
  {
    date: "WILL BE REVEALED SOON",
    title: "Proposals in",
    body: "Submission of initial AI/ML Finance-related project proposals. No prototype required. Revised window will be announced after registration.",
    side: "right",
  },
  {
    date: "WILL BE REVEALED SOON",
    title: "Evaluation",
    body: "Evaluation of submitted proposals by Baton Systems experts.",
    side: "left",
  },
  {
    date: "WILL BE REVEALED SOON",
    title: "Top 20 announced",
    body: "Announcement of the top 20 shortlisted teams advancing to the finale.",
    side: "right",
  },
  {
    date: "WILL BE REVEALED SOON",
    title: "Finale preparation",
    body: "Final coordination and preparation ahead of the Grand Finale.",
    side: "left",
  },
  {
    date: "WILL BE REVEALED SOON",
    title: "Ignition",
    body: [
      "Day 1: live challenge announcement and hackathon begins.",
      "Day 2: build, final presentations, evaluation and prizes.",
    ],
    side: "right",
    active: true,
  },
];

export const CONTACT_EMAILS = ["baton-ignite@batonsystems.com"];

export const CONTACT_PEOPLE = [
  { role: "Convenor", name: "Naveen P Suresh", phone: "9846851957" },
  { role: "Joint Convenor", name: "Pooja Deependran", phone: "8714169436" },
  { role: "Program Head", name: "Diya D", phone: "7902695940" },
  { role: "Manager", name: "Harinanda V", phone: "9895413060" },
  { role: "Enquiries", name: "Nile", phone: "85901 27205" },
  { role: "Enquiries", name: "Fathima Rania", phone: "85909 70805" },
];

export const FLIGHT_RULES = [
  {
    label: "ELIGIBILITY",
    body: "Open to final-year students from BE, BTech, BCA, MCA, and MTech programmes (any stream or branch), primarily across Kerala and Tamil Nadu.",
  },
  {
    label: "PROPOSAL",
    body: "Required only for shortlisting. It is separate from the finale challenge, so the idea you pitch is not the problem you solve.",
  },
  {
    label: "THE CHALLENGE",
    body: "One common, unseen AI/ML problem for all 20 teams. Analyse, plan, build, test and demo within two days.",
  },
  {
    label: "PREPARATION",
    body: "The bootcamp gives direction, not a full course. Come ready to handle unfamiliar problems.",
  },
];

export const PRIZE_TIERS = [
  {
    place: "FIRST",
    target: 30000,
    width: "100%",
    bg: "#F26B1D",
    color: "#0b0b0b",
  },
  {
    place: "SECOND",
    target: 15000,
    width: "50%",
    minWidth: "min(235px, 100%)",
    bg: "#3B6CFF",
    color: "#FFFFFF",
  },
  {
    place: "THIRD",
    target: 10000,
    width: "33.33%",
    minWidth: "min(190px, 100%)",
    bg: "#FFFFFF",
    color: "#0b0b0b",
  },
];

export const FOOTER_WORDMARK_LETTERS = [
  "I",
  "G",
  "N",
  "I",
  "T",
  "E",
  " ",
  "2",
  "0",
  "2",
  "7",
];
