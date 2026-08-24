import React, { useEffect, useRef, useState, useCallback } from "react";
import "./certification.css";
import oracledatascience from "../assets/oracledatascience.jpg";

const CERTIFICATES = [
  {
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    date: "March 2026",
    image: oracledatascience,
    verifyUrl: "#",
    tag: "Cloud",
    desc: "Validated skills in deploying, debugging, and maintaining cloud-native applications on AWS.",
  },
  {
    title: "Meta Front-End Developer",
    issuer: "Meta · Coursera",
    date: "January 2026",
    image: oracledatascience,
    verifyUrl: "#",
    tag: "Frontend",
    desc: "Nine-course program covering React, responsive design, and accessible UI engineering.",
  },
  {
    title: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    date: "November 2025",
    image: oracledatascience,
    verifyUrl: "#",
    tag: "Database",
    desc: "Certified in schema design, aggregation pipelines, and production-grade Atlas clusters.",
  },
  {
    title: "Docker & Kubernetes Essentials",
    issuer: "KodeKloud",
    date: "February 2025",
    image: oracledatascience,
    verifyUrl: "#",
    tag: "DevOps",
    desc: "Hands-on certification in containerization, orchestration, and CI/CD pipelines.",
  },
  {
    title: "System Design Fundamentals",
    issuer: "Educative",
    date: "September 2024",
    image: oracledatascience,
    verifyUrl: "#",
    tag: "Architecture",
    desc: "Covers scalability, load balancing, caching layers, and distributed system trade-offs.",
  },
];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export default function CertificationsPinned3D() {
  const total = CERTIFICATES.length;
  const wrapRef = useRef(null);
  const [indexFloat, setIndexFloat] = useState(0);
  const rafId = useRef(null);

  const measure = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;

    // total scrollable distance inside the pinned wrapper
    const scrollable = rect.height - vh;
    const scrolled = clamp(-rect.top, 0, scrollable);
    const progress = scrollable > 0 ? scrolled / scrollable : 0;

    setIndexFloat(progress * (total - 1));
    rafId.current = null;
  }, [total]);

  const onScroll = useCallback(() => {
    if (rafId.current) return;
    rafId.current = requestAnimationFrame(measure);
  }, [measure]);

  useEffect(() => {
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [measure, onScroll]);

  const activeIndex = clamp(Math.round(indexFloat), 0, total - 1);

  return (
    <section
      className="pin3d"
      ref={wrapRef}
      style={{ height: `${total * 100}vh` }}
    >
      <div className="pin3d__sticky">
        <div className="pin3d__grid" aria-hidden="true" />
        <div className="pin3d__glow" aria-hidden="true" />

        <div className="pin3d__header">
          <p className="pin3d__eyebrow">CERTIFICATIONS</p>
          <span className="pin3d__count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>

        <div className="pin3d__stage">
          {CERTIFICATES.map((cert, i) => {
            const diff = clamp(i - indexFloat, -1, 1);
            const abs = Math.abs(diff);

            const style = {
              transform: `translateX(${diff * 70}%) translateZ(${
                -abs * 480
              }px) rotateY(${diff * -55}deg)`,
              opacity: 1 - abs,
              pointerEvents: abs < 0.05 ? "auto" : "none",
              zIndex: 10 - Math.round(abs * 10),
              filter: `blur(${abs * 4}px)`,
            };

            return (
              <div className="pin3d__slide" style={style} key={cert.title}>
                <div className="pin3d__media">
                  <div className="pin3d__media-frame">
                    <img src={cert.image} alt={cert.title} loading="lazy" />
                    <span className="pin3d__tag">{cert.tag}</span>
                  </div>
                </div>

                <div className="pin3d__details">
                  <span className="pin3d__index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{cert.title}</h3>
                  <p className="pin3d__meta">
                    {cert.issuer} <span>•</span> {cert.date}
                  </p>
                  <p className="pin3d__desc">{cert.desc}</p>
                  <a
                    className="pin3d__verify"
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify credential
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M7 17L17 7M17 7H9M17 7v8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pin3d__progress">
          <div
            className="pin3d__progress-fill"
            style={{ transform: `scaleX(${indexFloat / (total - 1)})` }}
          />
        </div>

        <p className="pin3d__scroll-hint">Keep scrolling ↓</p>
      </div>
    </section>
  );
}