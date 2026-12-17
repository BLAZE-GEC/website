"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MOTION_EASE, NAV_LINKS, REGISTER_URL } from "../../data/event";
import { BatonBadge } from "../BatonBadge";

export function SiteHeader({ isDocked }) {
  return (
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
              transition={{ duration: 0.22, ease: MOTION_EASE }}
            >
              <img
                src="/assets/baton-ignite/ideator-innovation-logo.png"
                alt="Ideator Club"
                className="nv-collab-ideator"
              />
              <span className="nv-collab-x" aria-hidden="true">
                ×
              </span>
              <BatonBadge variant="nav" />
            </motion.div>
          ) : (
            <motion.a
              key="nv-brand"
              href="#"
              aria-label="Baton Ignite 2027 home"
              layoutId="baton-brand-logo"
              transition={{ duration: 0.55, ease: MOTION_EASE }}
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

      <nav aria-label="Section navigation">
        {NAV_LINKS.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a
        href={REGISTER_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        REGISTER
      </a>
    </header>
  );
}
