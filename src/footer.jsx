import React, { useEffect, useRef, useState, useCallback } from "react";
import "./footer.css";

/**
 * FooterSection
 * -------------------------------------------------------------
 * Animated site footer. No icon library — inline SVGs only.
 *
 * What animates:
 *   - a looping marquee line that scrolls, pausing on hover
 *   - columns fade + slide up in a stagger as the footer enters view
 *   - links reveal a small arrow and slide right on hover
 *   - social icons lift + glow on hover
 *   - quiet floating particles drift upward in the background
 *   - back-to-top button is wrapped in a real scroll-progress ring
 *     (fills as the visitor scrolls down the page — functional,
 *     not just decorative)
 *
 * Usage:
 *   import FooterSection from "./FooterSection";
 *   <FooterSection email="you@example.com" />
 */

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Blog", href: "#blog" },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com",
    path: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.21.67.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z",
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com",
    path: "M18.9 1.5h3.68l-8.04 9.19L24 22.5h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.5h7.59l5.24 6.93 6.07-6.93Zm-1.29 18.86h2.04L6.5 3.53H4.31l13.3 16.83Z",
  },
];

// Fixed positions so particles don't jump around on re-render
const PARTICLES = [
  { left: "6%", delay: "0s", duration: "9s", size: 3 },
  { left: "18%", delay: "2.4s", duration: "11s", size: 2 },
  { left: "32%", delay: "1.1s", duration: "8s", size: 3 },
  { left: "47%", delay: "3.6s", duration: "10s", size: 2 },
  { left: "61%", delay: "0.6s", duration: "12s", size: 2 },
  { left: "74%", delay: "2.9s", duration: "9s", size: 3 },
  { left: "88%", delay: "1.8s", duration: "10.5s", size: 2 },
  { left: "95%", delay: "4.2s", duration: "8.5s", size: 2 },
];

export default function FooterSection({ name = "Aryan B.", email = "hello@aryanb.dev" }) {
  const rootRef = useRef(null);
  const rafRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // ---- Real scroll progress, drives the ring around back-to-top ----
  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
        setProgress(Math.min(100, Math.max(0, pct)));
        rafRef.current = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  const circumference = 2 * Math.PI * 21;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <footer ref={rootRef} className={`ft-root${visible ? " ft-visible" : ""}`}>
      <div className="ft-glow" />

      <div className="ft-particles" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="ft-particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      <a className="ft-marquee" href="#contact" aria-label="Go to contact section">
        <div className="ft-marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span className="ft-marquee-group" key={i} aria-hidden={i === 1}>
              <span>Let&apos;s create something amazing</span>
              <span className="ft-marquee-dot">✦</span>
              <span>Open to work</span>
              <span className="ft-marquee-dot">✦</span>
            </span>
          ))}
        </div>
      </a>

      <div className="ft-body">
        <div className="ft-col ft-col-brand">
          <span className="ft-logo">AB</span>
          <p className="ft-tagline">
            Building dynamic web experiences, one project at a time.
          </p>
          <button type="button" className="ft-email-chip" onClick={handleCopy}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              {copied ? (
                <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <>
                  <path d="M4 4h16v16H4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="m4 6 8 7 8-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </>
              )}
            </svg>
            {copied ? "Copied!" : email}
          </button>
        </div>

        <div className="ft-col">
          <span className="ft-col-title">Navigate</span>
          <ul className="ft-list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a className="ft-link" href={link.href}>
                  <span className="ft-link-arrow">→</span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="ft-col">
          <span className="ft-col-title">Connect</span>
          <div className="ft-social-row">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                className="ft-social"
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="ft-col ft-col-cta">
          <span className="ft-col-title">Back to top</span>
          <button
            type="button"
            className="ft-top-btn"
            onClick={scrollToTop}
            aria-label={`Scroll to top, page ${Math.round(progress)}% scrolled`}
          >
            <svg className="ft-progress-ring" width="52" height="52" viewBox="0 0 52 52">
              <circle className="ft-progress-track" cx="26" cy="26" r="21" />
              <circle
                className="ft-progress-fill"
                cx="26"
                cy="26"
                r="21"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <svg className="ft-top-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="ft-bottom">
        <span>© {new Date().getFullYear()} {name} — All rights reserved.</span>
        <span className="ft-mark">{"{ / }"}</span>
      </div>
    </footer>
  );
}