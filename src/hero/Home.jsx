import React, { useState } from "react";
import "./Home.css";
import photo from "../assets/photo.png";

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
 

export default function Home() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({ x: py * -8, y: px * 10 });
    setPointer({ x: (px + 0.5) * 100, y: (py + 0.5) * 100 });
  };

  const handleLeave = () => {
    setTilt({ x: 0, y: 0 });
    setPointer({ x: 50, y: 50 });
  };

  return (
    <>
    <section className="home" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <div className="home__ambient home__ambient--one" />
      <div className="home__ambient home__ambient--two" />

      <div
        className="home__panel"
        style={{
          transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          "--pointer-x": `${pointer.x}%`,
          "--pointer-y": `${pointer.y}%`,
        }}
      >
        {/* top glow badge */}
        <a href="#" className="home__badge">
          <span className="home__badge-new">Working Project</span>
          <span className="home__badge-text">VisionGuard — AI-Based Crime Detection System</span>
          <svg
            className="home__badge-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M9 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        {/* headline */}
        <h1 className="home__title">
         Crafting <em>Intelligent</em>  Applications.
        </h1>
        <p className="home__subtitle">Full Stack Development • Artificial Intelligence • Cloud Computing</p>

        {/* intro line with avatar */}
        <div className="home__intro">
          <span>Hello, I'm Ankit Patel</span>
          <span className="home__avatar">
            <img src={photo} alt="Ankit Patel" />
          </span>
          <span>a Full Stack Developer/AI</span>
        </div>

        {/* actions */}
        <div className="home__actions">
          <button className="home__cta" type="button">
            <span>Let's Connect</span>
            <span className="home__cta-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>

          <a href="mailto:ankitpatel887399@gmail.com" className="home__email">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect
                x="9"
                y="9"
                width="12"
                height="12"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M5 15V5a2 2 0 0 1 2-2h10"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
            <span>ankitpatel887399@gmail.com</span>
          </a>
        </div>
      </div>

      {/* bottom curved horizon glow */}
      <svg
        className="home__horizon"
        viewBox="0 0 1600 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0,220 C300,20 1300,20 1600,220 L1600,220 L0,220 Z"
          fill="url(#horizonFill)"
        />
        <path
          d="M0,220 C300,20 1300,20 1600,220"
          fill="none"
          stroke="url(#horizonLine)"
          strokeWidth="3"
        />
        <defs>
          <linearGradient id="horizonLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="horizonFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(120,90,255,0.15)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
        </defs>
      </svg>
      
    </section>

    <section className="bento">
      {/* ---------- top row ---------- */}
      <div className="bento__row bento__row--top">
        {/* Let's build together */}
        <div className="bento-card bento-card--team">
          <div className="orbit">
            <div className="orbit__ring" />
            <img
              className="orbit__avatar orbit__avatar--center"
              src="https://i.pravatar.cc/150?img=12"
              alt="me"
            />
            <img
              className="orbit__avatar orbit__avatar--1"
              src="https://i.pravatar.cc/100?img=5"
              alt=""
            />
            <img
              className="orbit__avatar orbit__avatar--2"
              src="https://i.pravatar.cc/100?img=8"
              alt=""
            />
            <img
              className="orbit__avatar orbit__avatar--3"
              src="https://i.pravatar.cc/100?img=15"
              alt=""
            />
            <img
              className="orbit__avatar orbit__avatar--4"
              src="https://i.pravatar.cc/100?img=33"
              alt=""
            />
          </div>
 
          <p className="bento-eyebrow bento-eyebrow--accent">
            LET'S BUILD TOGETHER
          </p>
          <div className="bento-card__footer">
            <h3 className="bento-heading">
              Clear communication, fast iterations, no surprises
            </h3>
            <button className="bento-arrow" aria-label="Contact me">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
 
        {/* Tech stack */}
        <div className="bento-card bento-card--stack">
          <p className="bento-eyebrow">TECH STACK</p>
          <h3 className="bento-heading">The stack behind everything I ship</h3>
 
          <div className="pill-carousel">
            <div className="pill-carousel-track">
              {TECH_STACK.concat(TECH_STACK).map((item, index) => (
                <span className="pill" key={`${item.name}-${index}`}>
                  <span className="pill__icon">{item.icon}</span>
                  {item.name}
                </span>
              ))}
            </div>
            <div className="pill-magnifier">
              <div className="pill-magnifier-ring" />
            </div>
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
            <div className="globe__sphere">
              <svg viewBox="0 0 300 300" className="globe__dots">
                {Array.from({ length: 26 }).map((_, row) =>
                  Array.from({ length: 26 }).map((_, col) => {
                    const cx = 12 + col * 11.5;
                    const cy = 12 + row * 11.5;
                    const dx = cx - 150;
                    const dy = cy - 150;
                    if (Math.sqrt(dx * dx + dy * dy) > 148) return null;
                    return (
                      <circle
                        key={`${row}-${col}`}
                        cx={cx}
                        cy={cy}
                        r="1.4"
                        className="globe__dot"
                      />
                    );
                  })
                )}
              </svg>
              <svg viewBox="0 0 300 300" className="globe__routes">
                <path
                  d="M 66 54 C 40 30, 40 70, 66 54"
                  className="globe__route"
                />
                <path d="M 66 54 L 220 84" className="globe__route" />
                <path d="M 175 210 L 200 190 L 220 84" className="globe__route" />
              </svg>
            </div>
 
            {CITIES.map((city) => (
              <span
                key={city.name}
                className="globe__tag"
                style={{ top: city.top, left: city.left }}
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
          <p className="bento-eyebrow">USES</p>
          <h3 className="bento-heading">Check out my favorite tools</h3>
        </div>
      </div>
    </section>
    </>
  )};