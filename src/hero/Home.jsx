import React, { useEffect, useRef, useState } from "react";
import "./Home.css";
import photo from "../assets/photo.png";
import EarthGlobe from "./EarthGlobe.jsx";
import BounceCards from "./BounceCards.jsx";

const TECH_STACK = [
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "TypeScript", icon: "🔷" },
  { name: "Node.js", icon: "🟢" },
  { name: "Express.js", icon: "🚂" },
  { name: "MongoDB", icon: "🍃" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Tailwind", icon: "🌊" },
  { name: "Docker", icon: "🐳" },
  { name: "Git", icon: "🌿" },
];
 
const TOOLS = [
  { name: "VS Code", icon: "🧭" },
  { name: "Figma", icon: "🎨" },
  { name: "Postman", icon: "📮" },
  { name: "Notion", icon: "🗒️" },
];
 
const CITIES = [
  { name: "LONDON", top: "18%", left: "22%" },
  { name: "NEW DELHI", top: "58%", left: "58%" },
  { name: "DUBAI", top: "68%", left: "48%" },
  { name: "TOKYO", top: "26%", left: "82%" },
];

const KEYBOARD_ROWS = [
  [
    { id: "esc", label: "esc", size: "modifier" },
    ..."1234567890".split("").map((label) => ({ id: label, label })),
    { id: "backspace", label: "⌫", size: "wide" },
  ],
  [
    { id: "tab", label: "tab", size: "modifier" },
    ..."QWERTYUIOP".split("").map((label) => ({ id: label, label })),
    { id: "backslash", label: "\\", size: "modifier" },
  ],
  [
    { id: "caps", label: "caps", size: "modifier" },
    ..."ASDFGHJKL".split("").map((label) => ({ id: label, label })),
    { id: "enter", label: "enter", size: "wide" },
  ],
  [
    { id: "left-shift", label: "shift", size: "wide" },
    ..."ZXCVBNM".split("").map((label) => ({ id: label, label })),
    { id: "right-shift", label: "shift", size: "wide" },
  ],
  [
    { id: "left-ctrl", label: "ctrl", size: "modifier" },
    { id: "fn", label: "fn", size: "modifier" },
    { id: "left-alt", label: "alt", size: "modifier" },
    { id: "space", label: "", size: "space" },
    { id: "right-alt", label: "alt", size: "modifier" },
    { id: "right-ctrl", label: "ctrl", size: "modifier" },
  ],
];

export default function Home() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [hoveredKey, setHoveredKey] = useState(null);
  const keyboardRef = useRef(null);
  const lastKeyboardKey = useRef(null);
  const audioContext = useRef(null);

  useEffect(() => {
    return () => {
      if (audioContext.current) {
        void audioContext.current.close();
        audioContext.current = null;
      }
    };
  }, []);

  const playKeyTick = () => {
    const AudioContextConstructor = window.AudioContext;
    if (!AudioContextConstructor) return;

    const context = audioContext.current ?? new AudioContextConstructor();
    audioContext.current = context;

    const playTick = () => {
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(1050, now);
      oscillator.frequency.exponentialRampToValueAtTime(420, now + 0.045);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.05);
    };

    if (context.state === "suspended") {
      void context.resume().then(playTick, (error) => {
        console.error("Could not resume keyboard hover audio.", error);
      });
      return;
    }

    playTick();
  };

  const handleMove = (event) => {
    if (event.target.closest(".home__lead-aside")) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({ x: py * -8, y: px * 10 });
    setPointer({ x: (px + 0.5) * 100, y: (py + 0.5) * 100 });
  };

  const handleKeyboardMove = (event) => {
    const keyboard = keyboardRef.current;
    const bounds = keyboard?.getBoundingClientRect();

    if (
      !keyboard ||
      !bounds ||
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    ) {
      lastKeyboardKey.current = null;
      setHoveredKey(null);
      return;
    }

    let closestKey = null;
    let closestDistance = Infinity;

    keyboard.querySelectorAll(".home__keyboard-key").forEach((key) => {
      const rect = key.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = dx * dx + dy * dy;

      if (distance < closestDistance) {
        closestKey = key;
        closestDistance = distance;
      }
    });

    const nextKey = closestKey?.dataset.key;
    if (!nextKey || lastKeyboardKey.current === nextKey) return;

    lastKeyboardKey.current = nextKey;
    setHoveredKey(nextKey);
    playKeyTick();
  };

  const handleKeyboardLeave = () => {
    lastKeyboardKey.current = null;
    setHoveredKey(null);
  };

  const handleLeave = () => {
    setTilt({ x: 0, y: 0 });
    setPointer({ x: 50, y: 50 });
    handleKeyboardLeave();
  };

  const handleInternalNavigation = (event) => {
    event.preventDefault();
    const destination = new URL(event.currentTarget.href, window.location.href);
    const nextLocation = `${destination.pathname}${destination.search}${destination.hash}`;
    const currentLocation = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (nextLocation !== currentLocation) {
      window.history.pushState({}, "", nextLocation);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  };

  return (
    <>
      <section
        className="home"
        id="home"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="home__ambient home__ambient--one" />
        <div className="home__ambient home__ambient--two" />

        <div
          className="home__panel"
          style={{
            transform: `perspective(1600px) rotateX(${tilt.x * 0.18}deg) rotateY(${tilt.y * 0.18}deg)`,
            "--pointer-x": `${pointer.x}%`,
            "--pointer-y": `${pointer.y}%`,
          }}
        >
          <div className="home__topline">
            <span><i /> ANKIT PATEL <b>/</b> PORTFOLIO</span>
            <a href="/work" onClick={handleInternalNavigation}>
              SELECTED WORK <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="home__lead">
            <div className="home__lead-copy">
              <p className="home__eyebrow">FULL-STACK DEVELOPER <span>·</span> AI BUILDER</p>
              <h1 className="home__title">
                Crafting intelligent
                <br />
                <em>applications.</em>
              </h1>
              <p className="home__subtitle">
                I turn complex ideas into useful, carefully crafted web experiences.
              </p>
            </div>

            <aside
              className="home__lead-aside"
              aria-label="Featured project: Keythm"
              onMouseMove={handleKeyboardMove}
              onMouseLeave={handleKeyboardLeave}
            >
              <div
                className="home__keyboard"
                aria-hidden="true"
                ref={keyboardRef}
              >
                {KEYBOARD_ROWS.map((row, rowIndex) => (
                  <div className="home__keyboard-row" key={rowIndex}>
                    {row.map((key) => (
                      <span
                        className={`home__keyboard-key${hoveredKey === key.id ? " is-active" : ""}`}
                        data-key={key.id}
                        data-size={key.size}
                        key={key.id}
                      >
                        {key.label}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <a
                className="home__featured"
                href="/work"
                onClick={handleInternalNavigation}
              >
                <span className="home__featured-mark"><i /></span>
                <span>
                  <small>RECENTLY BUILT</small>
                  <strong>Keythm — typing, reimagined</strong>
                </span>
                <b aria-hidden="true">↗</b>
              </a>
            </aside>
          </div>

          <div className="home__showcase">
            <div className="home__portrait-gallery">
              <BounceCards
                images={[photo, photo, photo, photo, photo]}
                containerWidth={700}
                containerHeight={340}
                cardSize={250}
                spread={65}
                rotation={10}
                arc={0}
                pushDistance={44}
                hoverScale={1.06}
                bounciness={0.6}
                animationDelay={0.5}
                animationStagger={0.06}
                borderWidth={5}
                borderColor="#ffffff"
                radius={25}
                shadow
                enableHover
              />
              <p className="home__portrait-caption">
                <span>AN INDEPENDENT BUILDER</span>
                <span>INDIA · AVAILABLE WORLDWIDE</span>
              </p>
            </div>

            <div className="home__identity">
              <p className="home__eyebrow">HELLO, I&apos;M</p>
              <h2>Ankit <em>Patel</em></h2>
              <p>
                Full-stack developer building intelligent applications with
                thoughtful design and dependable engineering.
              </p>
              <div className="home__actions">
                <a
                  className="home__cta"
                  href="/about"
                  onClick={handleInternalNavigation}
                >
                  More about me <span aria-hidden="true">↗</span>
                </a>
                <a className="home__email" href="mailto:ankitpatel887399@gmail.com">
                  Say hello <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          <nav className="home__quicklinks" aria-label="Portfolio highlights">
            <a href="/work" onClick={handleInternalNavigation}>
              <span className="home__quicklink-label"><i className="home__dot home__dot--green" /> SELECTED WORK</span>
              <strong>Three projects, built with purpose</strong>
              <span className="home__quicklink-arrow" aria-hidden="true">↗</span>
            </a>
            <a href="/work" onClick={handleInternalNavigation}>
              <span className="home__quicklink-label"><i className="home__dot home__dot--orange" /> CURRENT FOCUS</span>
              <strong>Keythm · a better typing experience</strong>
              <span className="home__quicklink-arrow" aria-hidden="true">↗</span>
            </a>
            <a href="/#certifications" onClick={handleInternalNavigation}>
              <span className="home__quicklink-label"><i className="home__dot home__dot--blue" /> ALWAYS LEARNING</span>
              <strong>Cloud, frontend, and system design</strong>
              <span className="home__quicklink-arrow" aria-hidden="true">↗</span>
            </a>
            <a href="mailto:ankitpatel887399@gmail.com">
              <span className="home__quicklink-label"><i className="home__dot home__dot--pink" /> REACH OUT</span>
              <strong>Start a conversation</strong>
              <span className="home__quicklink-arrow" aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </section>

      <section className="bento">
      {/* ---------- top row ---------- */}
      <div className="bento__row bento__row--top">
        {/* How I work */}
        <div className="bento-card bento-card--team">
          <div className="build-visual" aria-hidden="true">
            <svg viewBox="0 0 620 250" fill="none">
              <path className="build-visual__plane" d="m42 171 247-116 287 104-246 77L42 171Z" />
              <path className="build-visual__edge" d="m42 171 1 24 287 46v-24" />
              <path className="build-visual__edge" d="m330 241 246-77v-18" />
              <path className="build-visual__screen" d="m183 77 119-56 120 44-119 58-120-46Z" />
              <path className="build-visual__screen" d="m183 77 1 69 119 49V123" />
              <path className="build-visual__screen" d="m303 123 119-58v68l-119 62v-72Z" />
              <path className="build-visual__detail" d="m215 77 61-29m-42 41 61-29m16 53 73-36m-72 52 73-36" />
              <path className="build-visual__edge" d="m303 196-19 20 52 9 18-21m-35-81v44" />
              <path className="build-visual__edge" d="m111 162 95-45m-74 55 95-45m-70 57 94-45" />
              <circle className="build-visual__node" cx="502" cy="71" r="5" />
              <circle className="build-visual__node" cx="124" cy="59" r="4" />
              <path className="build-visual__detail" d="M473 42h46m-23-23v46M88 46h24m-12-12v24" />
            </svg>
          </div>
 
          <p className="bento-eyebrow bento-eyebrow--accent">HOW I WORK</p>
          <div className="bento-card__footer">
            <h3 className="bento-heading">
              Thoughtful engineering, fast iterations, no surprises
            </h3>
            <a
              className="bento-arrow"
              href="mailto:ankitpatel887399@gmail.com"
              aria-label="Contact me"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
 
        {/* Tech stack */}
        <div className="bento-card bento-card--stack">
          <p className="bento-eyebrow">TECH STACK</p>
          <h3 className="bento-heading">The stack behind everything I ship</h3>
 
          <div className="tech-stack-grid">
            {TECH_STACK.map((item) => (
              <span className="tech-stack-chip" key={item.name}>
                <span aria-hidden="true">{item.icon}</span>
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>
 
      {/* ---------- bottom row ---------- */}
      <div className="bento__row bento__row--bottom">
        {/* What you get */}
        <div className="bento-card bento-card--get">
          <p className="bento-eyebrow">WHAT YOU GET</p>
          <h3 className="bento-heading">
            Clean code, pixel-perfect UI, deployed &amp; scaling
          </h3>
 
          <div className="deadline-chip">
            <span className="deadline-chip__icon">📅</span>
            <div>
              <strong>Meets deadlines</strong>
              <p>Scoped, estimated, delivered on time</p>
            </div>
          </div>
 
          <div className="box-illustration" aria-hidden="true">
            <div className="box-illustration__flap box-illustration__flap--left" />
            <div className="box-illustration__flap box-illustration__flap--right" />
            <div className="box-illustration__body" />
          </div>
        </div>
 
        {/* Timezones / globe */}
        <div className="bento-card bento-card--globe">
          <p className="bento-eyebrow">FLEXIBLE WITH TIMEZONES</p>
          <h3 className="bento-heading">Based in India, available globally</h3>
 
          <div className="globe">
            <EarthGlobe />
 
            {CITIES.map((city) => (
              <span
                key={city.name}
                className="globe__tag"
              >
                {city.name}
              </span>
            ))}
          </div>
        </div>
 
        {/* Uses / tools */}
        <div className="bento-card bento-card--uses">
          <div className="tool-icons">
            {TOOLS.map((tool) => (
              <span className="tool-icons__item" key={tool.name} title={tool.name}>
                {tool.icon}
              </span>
            ))}
          </div>
          <p className="bento-eyebrow">WORKSTATION</p>
          <h3 className="bento-heading">Tools I build with every day</h3>
        </div>
      </div>
    </section>
    </>
  )};