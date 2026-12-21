"use client";

import { motion } from "framer-motion";
import {
  BATON_SYSTEMS_URL,
  CONTACT_EMAILS,
  CONTACT_PEOPLE,
  FOOTER_WORDMARK_LETTERS,
  MOTION_EASE,
  REGISTER_URL,
  SCROLL_VIEWPORT,
} from "../../data/event";
import { BatonBadge } from "../BatonBadge";
import { SocialLinksRow } from "../SocialLinksRow";
import { FooterSignalDivider } from "../artwork/Dividers";

export function SiteFooter() {
  return (
    <footer style={{ borderTop: "1px solid var(--ln)", padding: "0 48px 36px" }}>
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
          gridTemplateColumns: "1.15fr 0.95fr 1.65fr 0.75fr 0.9fr",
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
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <span>Baton Systems</span>
            <BatonBadge variant="footer" linked={false} />
          </a>
        </div>

        <div id="contact">
          <span className="lb">CONTACT US</span>
          <div className="ft-contact-list">
            {CONTACT_PEOPLE.map((person) => (
              <div key={person.phone} className="ft-contact-row">
                <div>
                  <span className="ft-contact-role">{person.role}</span>
                  <span className="ft-contact-name">{person.name}</span>
                </div>
                <a
                  href={`tel:+91${person.phone.replace(/\s+/g, "")}`}
                  className="ft-contact-phone"
                >
                  {person.phone}
                </a>
              </div>
            ))}
          </div>
          <div className="ft-contact-emails">
            {CONTACT_EMAILS.map((email) => (
              <a key={email} href={`mailto:${email}`}>
                {email}
              </a>
            ))}
          </div>
        </div>

        <div id="register">
          <span className="lb">REGISTER</span>
          <br />
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
            Register on Unstop ↗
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
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.65, ease: MOTION_EASE }}
        style={{
          fontSize: "clamp(32px,9vw,152px)",
          color: "transparent",
          WebkitTextStroke: "2px #2B3555",
          marginTop: 56,
        }}
      >
        {FOOTER_WORDMARK_LETTERS.map((ch, idx) => (
          <span key={idx} aria-hidden="true">
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </motion.div>
    </footer>
  );
}
