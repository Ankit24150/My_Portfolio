import { useEffect, useState } from "react";
import "./Navbar.css";

// Returns "Good Morning" / "Good Afternoon" / "Good Evening" / "Good Night"
// based on the visitor's local clock (whatever timezone their device is in).
function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good Morning";
  if (hour >= 12 && hour < 17) return "Good Afternoon";
  if (hour >= 17 && hour < 21) return "Good Evening";
  return "Good Night";
}

// Sequence: "greeting" (small pill, 2s) -> "leaving" (exit animation)
// -> "navbar" (full navbar fades in)
export default function Navbar() {
  const [greeting] = useState(getGreeting());
  const [phase, setPhase] = useState("greeting");

  useEffect(() => {
    // 1. show greeting pill for 2 seconds
    const toLeaving = setTimeout(() => setPhase("leaving"), 2000);
    // 2. let the exit animation finish (300ms), then mount the navbar
    const toNavbar = setTimeout(() => setPhase("navbar"), 2300);

    return () => {
      clearTimeout(toLeaving);
      clearTimeout(toNavbar);
    };
  }, []);

  return (
    <div className="navbar">
      {phase !== "navbar" && (
        <div className={`navbar-inner greeting-pill ${phase === "leaving" ? "pill-exit" : "pill-enter"}`}>
          <span className="greeting-pill-text">{greeting}</span>
        </div>
      )}

      {phase === "navbar" && (
        <>
          <div className="navbar-inner nav-pill pill-enter">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#work" className="nav-link">Work</a>
            <a href="#blog" className="nav-link">Blog</a>
            <div className="nav-more">
              More
              <svg className="nav-caret" viewBox="0 0 24 24" width="14" height="14">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <a href="#book" className="nav-cta">Get In Touch</a>
          </div>

          <button className="nav-search pill-enter" aria-label="Search">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}