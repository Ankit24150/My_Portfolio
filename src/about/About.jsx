import { useEffect } from "react";
import Photo from "../assets/photo.png";
import "./about.css";

const SKILLS = [
  "React",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "Git",
];

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="about-page">
      <section className="about-page__intro">
        <div className="about-page__copy">
          <p className="about-page__eyebrow">KNOW ABOUT ME</p>
          <h1 className="about-page__heading">
            Full-stack developer
            <br />
            building with <em>purpose</em>
          </h1>

          <div className="about-page__bio">
            <p>
              I'm Ankit Patel, a full-stack developer focused on building
              intelligent, useful products from the ground up. I enjoy turning
              complex ideas into polished interfaces and dependable systems,
              working across React, Node.js, databases, and artificial intelligence.
            </p>
            <p>
              I care about clean code, thoughtful user experiences, and shipping
              work that solves real problems. I'm always learning, experimenting,
              and looking for better ways to build.
            </p>
          </div>

          <div className="about-page__socials" aria-label="Social links">
            <a href="mailto:ankitpatel887399@gmail.com" aria-label="Email Ankit Patel">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
                <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="https://github.com/Ankit24150"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.21.67.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
            <a href="/#book" aria-label="Contact Ankit Patel">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <a className="about-page__more" href="/#work">
            View my work
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="about-page__visual" aria-label="Portrait of Ankit Patel">
          <div className="about-page__stick" aria-hidden="true" />
          <div className="about-page__frame">
            <div className="about-page__grid" aria-hidden="true" />
            <div className="about-page__glow" aria-hidden="true" />
            <img src={Photo} alt="Ankit Patel" />
          </div>
        </div>
      </section>

      <section className="about-page__details" aria-labelledby="about-stack-heading">
        <div className="about-page__details-heading">
          <p className="about-page__eyebrow">WHAT I USE</p>
          <h2 id="about-stack-heading">My core stack</h2>
        </div>
        <div className="about-page__skills">
          {SKILLS.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
