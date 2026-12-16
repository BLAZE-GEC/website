"use client";

import { Fragment, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { MOTION_EASE, TIMELINE_ITEMS } from "../../data/event";
import { OrigamiPlaneMark } from "../artwork/BrandMarks";

export function TimelineSection() {
  const fuseRef = useRef(null);
  const fuseHeadingRef = useRef(null);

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

  return (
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
        transition={{ duration: 0.5, ease: MOTION_EASE }}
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
              transition={{ duration: 0.55, delay: 0.1, ease: MOTION_EASE }}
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
          const lines = Array.isArray(item.body) ? item.body : [item.body];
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
              transition={{ duration: 0.5, ease: MOTION_EASE }}
            >
              <div
                className="lb"
                style={item.active ? { color: "var(--or)" } : undefined}
              >
                {item.date}
              </div>
              <div className="y">{item.title}</div>
              {lines.map((line, lineIdx) => (
                <Fragment key={lineIdx}>
                  {lineIdx > 0 && <br />}
                  {line}
                </Fragment>
              ))}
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
  );
}
