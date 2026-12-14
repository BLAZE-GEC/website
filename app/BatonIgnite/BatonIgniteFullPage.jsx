"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import "./fuse.css";
import { BatonIgniteLoader } from "./BatonIgniteLoader";
import { NeuralNetworkBackground } from "./NeuralBackground";
import {
  BATON_SYSTEMS_URL,
  CountdownUnit,
  DEFAULT_TELEMETRY,
  SocialLinksRow,
  computeTelemetry,
} from "./shared";
import {
  BatonSponsorWordmark,
  FlameCtaMark,
  FooterSignalDivider,
  FuseWaveDivider,
  GearOrbitsDivider,
  GiantPlaneTransition,
  HeroLogoEffects,
  HistogramEmbersDivider,
  OrigamiPlaneMark,
  PaperPlanesDivider,
  RacetrackDivider,
} from "./FuseArtwork";

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.2 };

const ROUTE_STOPS = [
  { title: "Outreach", date: "15 DEC" },
  { title: "Problem statement", date: "26 DEC" },
  { title: "Bootcamp + proposals open", date: "27 DEC" },
  { title: "Proposals close", date: "2 JAN" },
  { title: "Top 20 announced", date: "10 JAN" },
  { title: "Grand Finale", date: "17–18 JAN" },
];

const STEPS = [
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

const TIMELINE_ITEMS = [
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

const FLIGHT_RULES = [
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

const PRIZE_BARS = [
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

function PrizeBar({ bar, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [displayValue, setDisplayValue] = useState(bar.target);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const duration = 700;
    const start = performance.now() + index * 110;

    const tick = (now) => {
      const elapsed = Math.max(0, now - start);
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(bar.target * eased));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, bar.target, index]);

  return (
    <motion.div
      ref={ref}
      className="bar"
      initial={{ scaleX: 0, opacity: 0.2 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.72, delay: index * 0.11, ease: EASE }}
      style={{
        width: bar.width,
        minWidth: bar.minWidth,
        background: bar.bg,
        color: bar.color,
        transformOrigin: "left center",
      }}
    >
      <b>{bar.place}</b>
      <span>₹{displayValue.toLocaleString("en-IN")}</span>
    </motion.div>
  );
}

export default function BatonIgniteFullPage() {
  const [telemetry, setTelemetry] = useState(DEFAULT_TELEMETRY);
  const [isDocked, setIsDocked] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const fuseRef = useRef(null);
  const fuseHeadingRef = useRef(null);
  const stepsRef = useRef(null);
  const stepsInView = useInView(stepsRef, { once: false, amount: 0.3 });
  const hasDockedRef = useRef(false);

  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsDocked((prev) => {
      const next = prev ? latest > 60 : latest > 115;
      if (next) hasDockedRef.current = true;
      return next;
    });
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const { scrollYProgress: headingProgress } = useScroll({
    target: fuseHeadingRef,
    offset: ["start 92%", "end 32%"],
  });
  const smoothHeadingFuse = useSpring(headingProgress, {
    stiffness: 150,
    damping: 24,
    restDelta: 0.001,
  });
  const headingSparkLeft = useTransform(smoothHeadingFuse, [0, 1], ["0%", "100%"]);

  const { scrollYProgress: fuseProgress } = useScroll({
    target: fuseRef,
    offset: ["start 70%", "end 60%"],
  });
  const smoothFuse = useSpring(fuseProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });
  const sparkTop = useTransform(smoothFuse, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    const prevScroll = document.documentElement.style.scrollBehavior;
    document.body.style.backgroundColor = "#071738";
    document.documentElement.style.scrollBehavior = "smooth";
    if (window.scrollY > 115) {
      hasDockedRef.current = true;
      setIsDocked(true);
      setHeroReady(true);
    }

    const update = () => setTelemetry(computeTelemetry(new Date()));
    update();
    const timer = setInterval(update, 1000);

    return () => {
      clearInterval(timer);
      document.body.style.backgroundColor = prevBg;
      document.documentElement.style.scrollBehavior = prevScroll;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BatonIgniteLoader onReveal={() => setHeroReady(true)} />
      <LayoutGroup id="baton-brand">
        <div className="b">
          <NeuralNetworkBackground />
          <motion.div
            className="scroll-progress"
            style={{ scaleX: smoothScroll }}
          />

          <header className="nv">
            <div className="nv-logo-slot">
              <AnimatePresence mode="wait" initial={false}>
                {!isDocked ? (
                  <motion.div
                    key="nv-collab"
                    className="nv-collab"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE }}
                  >
                    <img
                      src="/assets/baton-ignite/ideator-innovation-logo.png"
                      alt="Ideator Club"
                      className="nv-collab-ideator"
                    />
                    <span className="nv-collab-x" aria-hidden="true">
                      ×
                    </span>
                    <a
                      href={BATON_SYSTEMS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Baton Systems"
                      className="baton-plate baton-plate--nav"
                    >
                      <img
                        src="/assets/baton-ignite/baton-systems-logo.png"
                        alt="Baton Systems"
                        className="nv-collab-baton"
                      />
                    </a>
                  </motion.div>
                ) : (
                  <motion.a
                    key="nv-brand"
                    href="#"
                    aria-label="Baton Ignite 2027 home"
                    layoutId="baton-brand-logo"
                    transition={{ duration: 0.55, ease: EASE }}
                    style={{
                      display: "block",
                      width: 140,
                      aspectRatio: "1273 / 509",
                    }}
                  >
                    <img
                      src="/assets/baton-ignite/baton-ignite-logo.png"
                      alt="Baton Ignite"
                      style={{ width: "100%", height: "auto", display: "block" }}
                    />
                  </motion.a>
                )}
              </AnimatePresence>
            </div>
            <nav>
              <a href="#fuse">THE FUSE</a>
              <a href="#rules">FLIGHT RULES</a>
              <a href="#payload">PAYLOAD</a>
              <a href="#spons">SPONSOR</a>
            </nav>
            <a href="#register" className="btn">
              REGISTER
            </a>
          </header>

          <section className="sec" style={{ paddingTop: 72, paddingBottom: 72 }}>
            <div
              className="hr"
              style={{
                display: "grid",
                gridTemplateColumns: "1.35fr 1fr",
                gap: 56,
                alignItems: "center",
              }}
            >
              <div>
                <motion.div
                  className="lb"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  AI &amp; ML HACKATHON
                </motion.div>

                <h1 className="sr-only-h1">Baton Ignite 2027</h1>
                <div className="hero-logo-stage">
                  {!isDocked && (
                    <motion.div
                      layoutId="baton-brand-logo"
                      initial={
                        hasDockedRef.current
                          ? false
                          : { opacity: 0, x: -140 }
                      }
                      animate={
                        heroReady || hasDockedRef.current
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -140 }
                      }
                      transition={{
                        layout: { duration: 0.55, ease: EASE },
                        opacity: { duration: 0.52, ease: EASE },
                        x: { duration: 0.72, ease: EASE },
                      }}
                      className="hero-logo-wrap"
                    >
                      <img
                        src="/assets/baton-ignite/baton-ignite-logo.png"
                        alt="Baton Ignite 2027"
                        style={{
                          width: "100%",
                          height: "auto",
                          display: "block",
                          position: "relative",
                          zIndex: 1,
                        }}
                      />
                      <HeroLogoEffects
                        active={heroReady || hasDockedRef.current}
                        instant={hasDockedRef.current}
                      />
                    </motion.div>
                  )}
                </div>

                <motion.div
                  className="hero-year-row"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: isDocked ? 0.12 : 1,
                    y: isDocked ? -6 : 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: hasDockedRef.current ? 0 : 0.3,
                    ease: EASE,
                  }}
                >
                  <span className="hero-year" data-text="2027">
                    2027
                  </span>
                  <span className="hero-year-rule" aria-hidden="true" />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
                  style={{
                    fontSize: 20,
                    maxWidth: 640,
                    margin: "32px 0 0",
                    color: "#D8D3C7",
                  }}
                >
                  A two-day AI and ML hackathon for 3rd and 4th year students
                  from every branch. Send in a proposal, make the top 20, then
                  solve a live challenge at the Grand Finale.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.26, ease: EASE }}
                  style={{
                    display: "flex",
                    gap: 16,
                    flexWrap: "wrap",
                    marginTop: 36,
                  }}
                >
                  <a href="#register" className="btn">
                    REGISTER YOUR TEAM <span className="arrow">→</span>
                  </a>
                  <a href="#fuse" className="btn btn-ghost">
                    HOW IT WORKS
                  </a>
                </motion.div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  minWidth: 0,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
                  style={{
                    border: "1px solid var(--ln)",
                    padding: 34,
                    background: "rgba(9, 29, 72, 0.78)",
                  }}
                >
                  <div className="lb">EVENT STATUS</div>
                  <div
                    style={{
                      color: "var(--or)",
                      fontSize: 12,
                      letterSpacing: ".2em",
                      marginTop: 22,
                    }}
                  >
                    <span className="live-dot" />
                    RIGHT NOW
                  </div>
                  <div
                    className="y"
                    style={{ fontSize: 34, margin: "6px 0 8px", lineHeight: 1 }}
                  >
                    {telemetry.phase}
                  </div>
                  <div style={{ color: "#C9C4B8" }}>{telemetry.phaseNote}</div>
                  <div
                    style={{
                      borderTop: "1px solid var(--ln)",
                      marginTop: 24,
                      paddingTop: 20,
                    }}
                  >
                    <div className="lb">NEXT MILESTONE</div>
                    <div
                      className="y"
                      style={{ fontSize: 24, marginTop: 6, lineHeight: 1.1 }}
                    >
                      {telemetry.next}{" "}
                      <span style={{ color: "var(--or)" }}>
                        · {telemetry.nextIn}
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      borderTop: "1px solid var(--ln)",
                      marginTop: 24,
                      paddingTop: 20,
                    }}
                  >
                    <div className="lb">GRAND FINALE STARTS IN</div>
                    <div className="cdn">
                      <CountdownUnit value={telemetry.d} label="DAYS" />
                      <CountdownUnit value={telemetry.h} label="HOURS" />
                      <CountdownUnit value={telemetry.m} label="MINS" />
                      <CountdownUnit value={telemetry.s} label="SECS" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div
              className="hero-collab"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            >
              <div className="hero-collab-item">
                <div className="lb" style={{ marginBottom: 16 }}>
                  OFFICIAL SPONSOR
                </div>
                <div className="hero-collab-logo">
                  <a
                    href={BATON_SYSTEMS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Baton Systems"
                    className="baton-plate baton-plate--hero"
                  >
                    <img
                      src="/assets/baton-ignite/baton-systems-logo.png"
                      alt="Baton Systems"
                      style={{ height: 42, width: "auto", display: "block" }}
                    />
                  </a>
                </div>
              </div>
              <div className="hero-collab-item">
                <div className="lb" style={{ marginBottom: 16 }}>
                  PRESENTED BY
                </div>
                <div className="hero-collab-logo">
                  <img
                    src="/assets/baton-ignite/ideator-innovation-logo.png"
                    alt="Ideator Centre for Innovation"
                    style={{ height: 98, width: "auto", display: "block" }}
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="fc"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div>
                <span className="lb">GRAND FINALE</span>
                <b>17–18 Jan 2027</b>
              </div>
              <div>
                <span className="lb">TEAM SIZE</span>
                <b>3–5 members</b>
              </div>
              <div>
                <span className="lb">FINALISTS</span>
                <b>Top 20 teams</b>
              </div>
              <div>
                <span className="lb">TOP PRIZE</span>
                <b style={{ color: "var(--or)" }}>₹30,000</b>
              </div>
            </motion.div>
          </section>

          <GiantPlaneTransition />

          <section className="sec" style={{ paddingTop: 72, paddingBottom: 88 }}>
            <motion.div
              className="lb"
              style={{ marginBottom: 28 }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, ease: EASE }}
            >
              THE ROUTE TO THE FINALE
            </motion.div>
            <div className="rl">
              <div className="tr" />
              <motion.div
                className="pg"
                initial={{ width: "0%" }}
                whileInView={{ width: telemetry.pct }}
                viewport={VIEWPORT}
                transition={{ duration: 0.85, ease: EASE }}
              />
              {ROUTE_STOPS.map((stop, i) => (
                <motion.div
                  className="m"
                  key={stop.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
                >
                  <i style={{ background: telemetry.nodeColors[i] }} />
                  <b>{stop.title}</b>
                  <span>{stop.date}</span>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="sec" style={{ paddingTop: 24, paddingBottom: 104 }}>
            <div className="stp" ref={stepsRef}>
              {STEPS.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 28 }}
                  animate={
                    stepsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
                  }
                  transition={{
                    duration: 0.52,
                    delay: stepsInView ? i * 0.32 : 0,
                    ease: EASE,
                  }}
                >
                  <motion.div
                    className="y"
                    initial={{ scale: 0.72, x: -8 }}
                    animate={
                      stepsInView
                        ? { scale: 1, x: 0 }
                        : { scale: 0.72, x: -8 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: stepsInView ? i * 0.32 : 0,
                      ease: EASE,
                    }}
                  >
                    {step.num}
                  </motion.div>
                  <b>{step.title}</b>
                  {step.body}
                </motion.div>
              ))}
            </div>
          </section>

          <FuseWaveDivider />

          <section
            id="fuse"
            className="sec"
            style={{ borderTop: "1px solid var(--ln)" }}
          >
            <motion.div
              ref={fuseHeadingRef}
              initial={{ opacity: 0.4, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div className="lb">TIMELINE</div>
              <div className="fuse-heading-wrap">
                <h2 style={{ fontSize: "clamp(56px,10vw,150px)" }}>
                  The fuse
                  <br />
                  is{" "}
                  <motion.span
                    className="fuse-lit"
                    initial={{ opacity: 0.4, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
                  >
                    lit.
                  </motion.span>
                </h2>
                <div className="fuse-heading-track" aria-hidden="true">
                  <motion.div
                    className="fuse-heading-fill"
                    style={{ scaleX: smoothHeadingFuse }}
                  />
                  <motion.div
                    className="fuse-heading-spark"
                    style={{ left: headingSparkLeft }}
                  />
                </div>
              </div>
            </motion.div>

            <div className="fz" ref={fuseRef}>
              <motion.div
                className="fz-burn"
                style={{ scaleY: smoothFuse }}
                aria-hidden="true"
              />
              <motion.div
                className="fz-plane"
                style={{ top: sparkTop, rotate: 90 }}
                aria-hidden="true"
              >
                <OrigamiPlaneMark strokeScale={1.9} />
              </motion.div>
              {TIMELINE_ITEMS.map((item) => {
                const card = (
                  <motion.div
                    className={item.active ? "cd on" : "cd"}
                    style={{ gridColumn: item.side === "left" ? 1 : 3 }}
                    initial={{
                      opacity: 0.25,
                      x: item.side === "left" ? -24 : 24,
                    }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <div
                      className="lb"
                      style={item.active ? { color: "var(--or)" } : undefined}
                    >
                      {item.date}
                    </div>
                    <div className="y">{item.title}</div>
                    {item.body}
                  </motion.div>
                );
                const node = (
                  <div className="nd">
                    <i />
                  </div>
                );

                return item.side === "left" ? (
                  <Fragment key={item.date}>
                    {card}
                    {node}
                    <div />
                  </Fragment>
                ) : (
                  <Fragment key={item.date}>
                    <div />
                    {node}
                    {card}
                  </Fragment>
                );
              })}
            </div>
          </section>

          <RacetrackDivider />

          <section
            id="rules"
            className="sec"
            style={{
              background: "rgba(9, 29, 72, 0.72)",
              borderTop: "1px solid var(--ln)",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className="lb">FLIGHT RULES</div>
              <h2
                style={{
                  fontSize: "clamp(48px,8vw,112px)",
                  margin: "16px 0 56px",
                }}
              >
                Know what
                <br />
                you&apos;re flying.
              </h2>
            </motion.div>
            {FLIGHT_RULES.map((rule, i) => (
              <motion.div
                className="sp"
                key={rule.label}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.68, delay: i * 0.24, ease: EASE }}
              >
                <span className="lb">{rule.label}</span>
                <span>{rule.body}</span>
              </motion.div>
            ))}
          </section>

          <PaperPlanesDivider />

          <section id="payload" className="sec">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className="lb">PAYLOAD</div>
              <h2
                style={{
                  fontSize: "clamp(48px,8vw,112px)",
                  margin: "16px 0 56px",
                }}
              >
                The purse.
              </h2>
            </motion.div>
            {PRIZE_BARS.map((bar, i) => (
              <PrizeBar key={bar.place} bar={bar} index={i} />
            ))}
          </section>

          <HistogramEmbersDivider />

          <section
            id="spons"
            className="sec"
            style={{
              borderTop: "1px solid var(--ln)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 48,
              flexWrap: "wrap",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.55, ease: EASE }}
              style={{ flex: "1 1 360px", maxWidth: 620 }}
            >
              <div className="lb">OFFICIAL SPONSOR</div>
              <div
                className="y editorial-quote"
                style={{
                  fontSize: "clamp(38px, 4.8vw, 68px)",
                  marginTop: 16,
                }}
              >
                The problem comes from the people who live in it.
              </div>
            </motion.div>
            <a
              href={BATON_SYSTEMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Baton Systems"
              className="baton-sponsor-link"
              style={{
                display: "block",
                width: "min(460px, 100%)",
                flex: "0 0 auto",
              }}
            >
              <BatonSponsorWordmark />
            </a>
          </section>

          <GearOrbitsDivider />

          <section
            className="cta"
            style={{
              padding: "96px 48px",
              borderTop: "1px solid var(--ln)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 48,
              flexWrap: "wrap",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className="y" style={{ fontSize: "clamp(56px,9vw,140px)" }}>
                Light
                <br />
                the fuse.
              </div>
              <a href="#register" className="btn" style={{ marginTop: 40 }}>
                REGISTER YOUR TEAM <span className="arrow">→</span>
              </a>
            </motion.div>
            <FlameCtaMark />
          </section>

          <footer
            style={{ borderTop: "1px solid var(--ln)", padding: "0 48px 36px" }}
          >
            <FooterSignalDivider />
            <div style={{ marginBottom: 28 }}>
              <img
                src="/assets/baton-ignite/baton-ignite-logo.png"
                alt="Baton Ignite"
                style={{
                  height: 60,
                  width: "auto",
                  display: "block",
                }}
              />
            </div>
            <div
              className="ft"
              style={{
                display: "grid",
                gridTemplateColumns: "1.35fr 1.05fr 0.95fr 0.95fr 0.9fr",
                gap: 32,
                alignItems: "start",
              }}
            >
              <div>
                <span className="lb">PRESENTED BY</span>
                <br />
                Ideator Club · Government Engineering College Thrissur
                <img
                  src="/assets/baton-ignite/ideator-innovation-logo.png"
                  alt="Ideator Centre for Innovation"
                  style={{
                    height: 70,
                    width: "auto",
                    display: "block",
                    marginTop: 18,
                  }}
                />
              </div>
              <div>
                <span className="lb">OFFICIAL SPONSOR</span>
                <br />
                <a
                  href={BATON_SYSTEMS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-start" }}
                >
                  <span>Baton Systems</span>
                  <span className="baton-plate baton-plate--footer">
                    <img
                      src="/assets/baton-ignite/baton-systems-logo.png"
                      alt="Baton Systems"
                      style={{
                        height: 28,
                        width: "auto",
                        display: "block",
                      }}
                    />
                  </span>
                </a>
              </div>
              <div>
                <span className="lb">CONTACT</span>
                <br />
                [CONTACT EMAIL]
                <br />
                [PHONE]
              </div>
              <div id="register">
                <span className="lb">REGISTER</span>
                <br />
                <a href="#register" style={{ textDecoration: "underline" }}>
                  [REGISTRATION LINK]
                </a>
              </div>
              <div>
                <span className="lb">SOCIALS</span>
                <SocialLinksRow direction="column" />
              </div>
            </div>
            <motion.div
              className="y ignite-wordmark"
              aria-label="IGNITE 2027"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.65, ease: EASE }}
              style={{
                fontSize: "clamp(32px,9vw,152px)",
                color: "transparent",
                WebkitTextStroke: "2px #2B3555",
                marginTop: 56,
              }}
            >
              {["I", "G", "N", "I", "T", "E", "\u00A0", "2", "0", "2", "7"].map(
                (ch, idx) => (
                  <span key={idx} aria-hidden="true">
                    {ch}
                  </span>
                )
              )}
            </motion.div>
          </footer>
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
