"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MOTION_EASE } from "../data/event";

export function CountdownUnit({ value, label }) {
  return (
    <div>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.b
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: MOTION_EASE }}
        >
          {value}
        </motion.b>
      </AnimatePresence>
      {label}
    </div>
  );
}
