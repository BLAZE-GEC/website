export const MOTION_EASE = [0.22, 1, 0.36, 1];
export const SCROLL_VIEWPORT = { once: true, amount: 0.2 };

export const BATON_SYSTEMS_URL = "https://batonsystems.com";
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

export const MILESTONE_DATES = [
  "2026-12-15",
  "2026-12-26",
  "2026-12-27",
  "2027-01-02",
  "2027-01-10",
  "2027-01-17",
].map((date) => new Date(`${date}T00:00:00+05:30`));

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

export const QUICK_FACTS = [
  { label: "GRAND FINALE", value: "17–18 Jan 2027" },
  { label: "TEAM SIZE", value: "3–5 members" },
  { label: "FINALISTS", value: "Top 20 teams" },
  { label: "TOP PRIZE", value: "₹30,000", highlight: true },
];

export const ROUTE_STOPS = [
  { title: "Outreach", date: "15 DEC" },
  { title: "Problem statement", date: "26 DEC" },
  { title: "Bootcamp + proposals open", date: "27 DEC" },
  { title: "Proposals close", date: "2 JAN" },
  { title: "Top 20 announced", date: "10 JAN" },
  { title: "Grand Finale", date: "17–18 JAN" },
];

export const STEPS = [
  {
    num: "1",
    title: "Form your team",
    body: "3 to 5 members, any branch, 3rd or 4th year.",
  },
  {
    num: "2",
    title: "Send a proposal",
    body: "Idea, problem, solution and the AI/ML angle. No prototype needed.",
  },
  {
    num: "3",
    title: "Make the top 20",
    body: "Experts from Baton Systems shortlist. Finalists get a live challenge.",
  },
];

export const TIMELINE_ITEMS = [
  {
    date: "15 – 25 DEC",
    title: "Announcement",
    body: "Publicity and student outreach across campuses.",
    side: "left",
  },
  {
    date: "26 DEC",
    title: "Problem statement",
    body: "Baton emails it to every registered team.",
    side: "right",
  },
  {
    date: "27 DEC",
    title: "Expert bootcamp",
    body: "Baton Systems experts explain the brief, take your questions and set expectations.",
    side: "left",
  },
  {
    date: "27 DEC – 2 JAN",
    title: "Proposals in",
    body: "Idea, problem, solution and the AI/ML angle. No prototype required.",
    side: "right",
  },
  {
    date: "3 – 10 JAN",
    title: "Evaluation, then top 20",
    body: "Experts shortlist on quality, innovation and technical potential.",
    side: "left",
  },
  {
    date: "17 – 18 JAN",
    title: "Ignition",
    body: "Day 1: live challenge announced. Day 2: build, present, evaluation, prizes.",
    side: "right",
    active: true,
  },
];

export const FLIGHT_RULES = [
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
