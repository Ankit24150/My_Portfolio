import React, { useEffect, useRef, useState, useCallback } from "react";
import "./ContactSection.css";

/**
 * ContactSimple
 * -------------------------------------------------------------
 * Clean, minimal "Let's talk" section. No icon library, no
 * three.js — just inline SVGs and CSS/JS animation.
 *
 * What animates:
 *   - headline lines fade + slide up in sequence on scroll
 *   - one word gets a soft moving gradient (shimmer)
 *   - subtitle + buttons + socials cascade in after
 *   - buttons lift on hover, social icons scale + glow
 *   - a slow, quiet gradient glow drifts behind everything
 *
 * Usage:
 *   import ContactSimple from "./ContactSimple";
 *   <ContactSimple email="you@example.com" />
 */

const EMAIL_DEFAULT = "hello@aryanb.dev";

export default function ContactSimple({
  email = EMAIL_DEFAULT,
  github = "https://github.com",
  linkedin = "https://linkedin.com",
  twitter = "https://twitter.com",
}) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      /* clipboard unavailable — still show intent feedback */
    }
    setCopied(true);
    window.clearTimeout(handleCopy._t);
    handleCopy._t = window.setTimeout(() => setCopied(false), 1800);
  }, [email]);

  return (
    <section ref={sectionRef} className={`ct-root${visible ? " ct-visible" : ""}`}>
      <div className="ct-glow" />

      <div className="ct-inner">
        <span className="ct-eyebrow">Available for work</span>

        <h2 className="ct-headline">
          <span className="ct-line ct-line-1">Let&apos;s build</span>
          <span className="ct-line ct-line-2">
            something <em className="ct-shimmer">great</em> together.
          </span>
        </h2>

        <p className="ct-sub">
          I read every message myself, and usually reply within a day.
          No forms, no filters — just say hello.
        </p>

        <div className="ct-actions">
          <button type="button" className="ct-btn ct-btn-primary" onClick={handleCopy}>
            {copied ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <path d="M4 4h16v16H4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="m4 6 8 7 8-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            {copied ? "Copied to clipboard" : email}
          </button>

          <a className="ct-btn ct-btn-ghost" href="#book-a-call">
            Book a call
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="ct-socials">
          <a className="ct-social" href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.21.67.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <a className="ct-social" href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
            </svg>
          </a>
          <a className="ct-social" href={twitter} target="_blank" rel="noreferrer" aria-label="Twitter / X">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.9 1.5h3.68l-8.04 9.19L24 22.5h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.5h7.59l5.24 6.93 6.07-6.93Zm-1.29 18.86h2.04L6.5 3.53H4.31l13.3 16.83Z" />
            </svg>
          </a>
          <a className="ct-social" href={`mailto:${email}`} aria-label="Email">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
              <path d="M4 4h16v16H4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="m4 6 8 7 8-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}