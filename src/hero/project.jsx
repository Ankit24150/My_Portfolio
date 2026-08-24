import React, { useEffect, useRef, useState } from "react";
import "./project.css";
import oracledatascience from "../assets/oracledatascience.jpg";

/**
 * IMAGE PATHS — two ways to provide them:
 *
 * 1) Public folder (current setup below):
 *    Put files in  public/projects/keythm-1.png
 *    Reference as  "/projects/keythm-1.png"  (must match exactly, case-sensitive)
 *
 * 2) Imported from src/assets (needed if your images live inside src/):
 *    import keythm1 from "../assets/keythm-1.png";
 *    import keythm2 from "../assets/keythm-2.png";
 *    ... then use  images: [keythm1, keythm2]  instead of string paths.
 *    Vite/CRA cannot resolve a plain string path into src/ — it MUST be imported.
 */

const PROJECTS = [
  {
    title: "Keythm",
    headline:
      "Keychron meets typing test — every key has its own sound, every stat tracked",
    description:
      "A typing test where every key has its own sound. Per-mechanical audio via Web Audio API, four test modes, statistical anti-cheat, and a fully offline PWA — built to make typing feel physical.",
    features: [
      "Per-key mechanical audio from a single OGG sprite, sliced per-keystroke via Web Audio API.",
      "Four modes (timed, word count, quotes, zen) with live WPM, accuracy, and consistency tracking.",
      "Statistical anti-cheat: 13 checks for bot patterns, AFK gaps, and impossible burst spikes.",
      "Offline-first PWA — all state in localStorage, Serwist precaching, works without a connection.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Drizzle ORM", "Motion.dev"],
    images: [oracledatascience  , oracledatascience],
    link: "#",
    gradient: ["#ff2fa0", "#ffb3e0"],
  },
  {
    title: "Nextdemy",
    headline:
      "A monorepo-powered learning platform with real payments, real auth, real content",
    description:
      "A full-stack learning platform built as a Turborepo monorepo — course authoring, video delivery, and Stripe-powered checkout, all sharing one type-safe API layer end to end.",
    features: [
      "Turborepo monorepo sharing types across the web app, admin dashboard, and API.",
      "Stripe Checkout + webhooks handling enrollments, refunds, and instructor payouts.",
      "Role-based auth for students, instructors, and admins with granular route guards.",
      "Video streaming pipeline with adaptive bitrate and resume-from-last-position.",
    ],
    stack: ["Next.js", "TypeScript", "TanStack Query", "Zustand", "Express.js", "MongoDB"],
    images: [oracledatascience, oracledatascience],
    link: "#",
    gradient: ["#3b5bfd", "#8fb3ff"],
  },
  {
    title: "VentureDen",
    headline:
      "Where founders pitch ideas, get instant AI feedback, and get discovered by investors",
    description:
      "A pitch platform that pairs founders with instant AI-driven feedback on their decks, then surfaces the strongest ideas to a network of investors browsing by stage and sector.",
    features: [
      "AI feedback engine scoring pitch clarity, market size framing, and traction signals.",
      "Sanity CMS-backed investor directory with saved searches and match alerts.",
      "Animated deck viewer with slide-by-slide commenting for investor Q&A.",
      "Turborepo build pipeline shared between the public site and founder dashboard.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Sanity CMS", "Tailwind CSS", "Turborepo"],
    images: [oracledatascience, oracledatascience],
    link: "#",
    gradient: ["#22d3ee", "#a5f3fc"],
  },
];

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function ExploreBadge({ pos, following }) {
  const text = "EXPLORE · DISCOVER · OPEN · ".repeat(2);
  return (
    <div
      className={`cwf-badge ${following ? "cwf-badge--following" : ""}`}
      style={
        following
          ? {
              transform: `translate3d(${pos.x - 52}px, ${
                pos.y - 52
              }px, 0) perspective(600px) rotateX(${pos.tiltX || 0}deg) rotateY(${
                pos.tiltY || 0
              }deg)`,
            }
          : undefined
      }
    >
      <span className="cwf-badge__glow" />
      <svg viewBox="0 0 200 200" className="cwf-badge__ring">
        <defs>
          <path
            id={`cwf-circle-path-${pos.id || 0}`}
            d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
          />
        </defs>
        <text className="cwf-badge__text">
          <textPath href={`#cwf-circle-path-${pos.id || 0}`}>{text}</textPath>
        </text>
      </svg>
      <span className="cwf-badge__eye">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </span>
    </div>
  );
}

function ProjectRow({ project, index }) {
  const rowRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0, id: index });
  const [hovering, setHovering] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [galleryHover, setGalleryHover] = useState(false);
  const [idle, setIdle] = useState(0);
  const flipTimer = useRef(null);
  const flip = index % 2 === 1;

  useEffect(() => {
    let raf = null;
    const loop = (t) => {
      setIdle(t / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const startFlip = () => {
    setGalleryHover(true);
    if (flipTimer.current) return;
    flipTimer.current = setInterval(() => setFlipped((f) => !f), 1300);
  };
  const stopFlip = () => {
    setGalleryHover(false);
    setTilt({ x: 0, y: 0 });
    if (flipTimer.current) {
      clearInterval(flipTimer.current);
      flipTimer.current = null;
    }
    setFlipped(false);
  };
  const onGalleryMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -12, y: px * 16 });
  };

  useEffect(() => () => stopFlip(), []);

  useEffect(() => {
    let raf = null;
    const measure = () => {
      const el = rowRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.92;
      const end = vh * 0.32;
      const raw = (start - rect.top) / (start - end);
      setProgress(clamp(raw, 0, 1));
      raf = null;
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const ease = 1 - Math.pow(1 - progress, 3);
  const mediaOffset = (1 - ease) * (flip ? 160 : -160);
  const detailsOffset = (1 - ease) * (flip ? -160 : 160);
  const opacity = clamp(ease * 1.4, 0, 1);

  const onMediaMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoverPos({
      x,
      y,
      id: index,
      tiltX: (y / rect.height - 0.5) * -18,
      tiltY: (x / rect.width - 0.5) * 18,
    });
  };

  return (
    <div className={`cwf-row ${flip ? "cwf-row--flip" : ""}`} ref={rowRef}>
      <a
        href={project.link}
        className="cwf-media"
        onMouseMove={onMediaMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        style={{
          transform: `translateX(${mediaOffset}px)`,
          opacity,
          background: `linear-gradient(160deg, ${project.gradient[0]}, ${project.gradient[1]})`,
        }}
      >
        <ExploreBadge pos={hoverPos} following={hovering} />

        <div className="cwf-media__top">
          <span
            className="cwf-media__headline"
            style={{
              transform: `translateY(${(1 - ease) * 22}px)`,
              opacity: clamp(ease * 1.6, 0, 1),
            }}
          >
            {project.headline}
          </span>

          <span className="cwf-media__arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 17L17 7M17 7H9M17 7v8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        {/* two-photo showcase - 3D tilt follows the cursor, flips between
            the two screens continuously while hovered */}
        <div
          className="cwf-gallery"
          onMouseEnter={startFlip}
          onMouseMove={onGalleryMove}
          onMouseLeave={stopFlip}
          style={{
            transform: `perspective(1400px) rotateX(${
              6 + tilt.x + (galleryHover ? 0 : Math.sin(idle * 0.8) * 2.2)
            }deg) rotateY(${
              -4 + tilt.y + (galleryHover ? 0 : Math.cos(idle * 0.7) * 3)
            }deg) translateY(${
              (1 - ease) * 40 + (galleryHover ? 0 : Math.sin(idle * 0.9) * 5)
            }px)`,
            opacity: clamp(ease * 1.4, 0, 1),
          }}
        >
          <div className={`cwf-flip ${flipped ? "cwf-flip--flipped" : ""}`}>
            <div className="cwf-flip__face cwf-flip__face--front">
              <img
                src={project.images[0]}
                alt={`${project.title} screen 1`}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.outline = "2px solid red";
                  console.error(
                    "Image failed to load:",
                    project.images[0],
                    "— check the path exists in /public or is imported correctly."
                  );
                }}
              />
            </div>
            <div className="cwf-flip__face cwf-flip__face--back">
              <img
                src={project.images[1]}
                alt={`${project.title} screen 2`}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.outline = "2px solid red";
                  console.error(
                    "Image failed to load:",
                    project.images[1],
                    "— check the path exists in /public or is imported correctly."
                  );
                }}
              />
            </div>
          </div>
        </div>
      </a>

      <div
        className="cwf-details"
        style={{
          transform: `translateX(${detailsOffset}px)`,
          opacity,
        }}
      >
        <h3 className="cwf-details__title">
          <span className="cwf-details__dash">—</span> {project.title}
        </h3>

        <p className="cwf-details__desc">{project.description}</p>

        <ul className="cwf-details__features">
          {project.features.map((f) => (
            <li key={f}>
              <span className="cwf-details__spark">✦</span>
              {f}
            </li>
          ))}
        </ul>

        <div className="cwf-details__stack">
          {project.stack.map((s) => (
            <span className="cwf-chip" key={s}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CuratedWorkFinal() {
  return (
    <section className="cwf">
      <div className="cwf-header">
        <p className="cwf-eyebrow">CASE STUDIES</p>
        <h2 className="cwf-heading">
          Curated <em>work</em>
        </h2>
      </div>

      <div className="cwf-list">
        {PROJECTS.map((project, i) => (
          <ProjectRow project={project} index={i} key={project.title} />
        ))}
      </div>
    </section>
  );
}