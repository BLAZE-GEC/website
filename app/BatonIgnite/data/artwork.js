export const FUSE_WAVE_PATH =
  "M-20 200 C 220 200 260 80 480 80 S 760 230 980 150 S 1240 50 1460 130";

export const HARMONIC_WAVE_PATH =
  "M-20 140 C 200 220 320 60 560 190 S 840 70 1060 190 S 1260 120 1460 90";

export const TRACK_COLORS = [
  "#F26B1D",
  "#7FA2F0",
  "#EDE9E0",
  "#F26B1D",
  "#7FA2F0",
  "#EDE9E0",
];

export const TRACK_DURATIONS = [
  "7.0s",
  "8.7s",
  "10.4s",
  "12.1s",
  "13.8s",
  "15.5s",
];

export const WAVE_LAYERS = [
  { y: 150, amp: -34, stroke: "#161C2E", dur: "34s" },
  { y: 185, amp: -44, stroke: "#1B2238", dur: "28s" },
  { y: 220, amp: -52, stroke: "#232B42", dur: "24s" },
  { y: 255, amp: -40, stroke: "#2B3555", dur: "20s" },
  { y: 290, amp: -30, stroke: "#2B3555", dur: "16s" },
];

export const PLANE_FLIGHTS = [
  {
    path: "M-60 230 C 280 40 560 280 900 120 S 1320 40 1500 90",
    dur: "14s",
    scale: 1,
    opacity: 1,
  },
  {
    path: "M-80 110 C 300 20 700 160 1100 60 S 1420 40 1520 30",
    dur: "19s",
    scale: 0.72,
    opacity: 0.9,
  },
  {
    path: "M1500 290 C 1100 200 700 300 300 200 S -40 150 -80 160",
    dur: "23s",
    scale: 0.58,
    opacity: 0.75,
  },
];

// [baseHeight, targetHeight, cycleDuration] for each x = 40 + i * 28
export const HISTOGRAM_BARS = [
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

export const EMBERS = [
  ["3%", "-1s", "5s"], ["9%", "-3s", "6s"], ["15%", "-2s", "5s"], ["22%", "-4s", "7s"],
  ["29%", "-1s", "6s"], ["36%", "-5s", "5s"], ["43%", "-2s", "7s"], ["50%", "-3s", "6s"],
  ["57%", "-5s", "5s"], ["64%", "-1s", "7s"], ["71%", "-4s", "6s"], ["78%", "-2s", "5s"],
  ["85%", "-3s", "7s"], ["92%", "-5s", "6s"], ["97%", "-1s", "5s"],
];

export const GEAR_CLUSTERS = [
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

// Exact letter clip boundaries matching public/assets/baton-ignite/baton-systems-logo.png (738x261)
export const BATON_WORDMARK_SLICES = [
  { key: "B", clip: "inset(0 77.5% 0 0%)", delay: 0 },
  { key: "a", clip: "inset(0 59.3% 0 22.5%)", delay: 0.09 },
  { key: "t", clip: "inset(0 44.9% 0 40.7%)", delay: 0.18 },
  { key: "o", clip: "inset(0 21.4% 0 55.1%)", delay: 0.27 },
  { key: "n", clip: "inset(0 0% 0 78.6%)", delay: 0.36 },
];

export const NEURAL_LINE_PALETTE = [
  { r: 168, g: 85, b: 247 }, // Electric purple
  { r: 157, g: 78, b: 221 }, // Purple
  { r: 139, g: 92, b: 246 }, // Deep violet
  { r: 192, g: 132, b: 252 }, // Lavender
  { r: 168, g: 85, b: 247 },
  { r: 127, g: 162, b: 240 }, // Baton blue accent
  { r: 242, g: 107, b: 29 }, // Ignite orange accent
];

export const FLOCK_SLOTS = [
  { back: 46, side: 0, scale: 0.084, ease: 0.095, leader: true, trail: true },
  { back: 78, side: -28, scale: 0.072, ease: 0.078, leader: false, trail: false },
  { back: 94, side: 26, scale: 0.076, ease: 0.072, leader: false, trail: true },
  { back: 122, side: -10, scale: 0.074, ease: 0.062, leader: false, trail: false },
  { back: 146, side: -38, scale: 0.066, ease: 0.054, leader: false, trail: false },
  { back: 160, side: 20, scale: 0.068, ease: 0.048, leader: false, trail: true },
];
