"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MOTION_EASE, STEPS } from "../../data/event";

export function StepsSection() {
  const stepsRef = useRef(null);
  const stepsInView = useInView(stepsRef, { once: false, amount: 0.3 });

  return (
    <section className="sec" style={{ paddingTop: 24, paddingBottom: 104 }}>
      <div className="stp" ref={stepsRef}>
        {STEPS.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 28 }}
            animate={stepsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{
              duration: 0.52,
              delay: stepsInView ? i * 0.32 : 0,
              ease: MOTION_EASE,
            }}
          >
            <motion.div
              className="y"
              initial={{ scale: 0.72, x: -8 }}
              animate={stepsInView ? { scale: 1, x: 0 } : { scale: 0.72, x: -8 }}
              transition={{
                duration: 0.5,
                delay: stepsInView ? i * 0.32 : 0,
                ease: MOTION_EASE,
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
  );
}
