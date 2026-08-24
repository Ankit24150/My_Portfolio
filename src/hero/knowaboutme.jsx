import React, { useEffect, useRef } from "react";
import "./knowaboutme.css";
import Photo from "../assets/photo.png";

export default function AboutMe({ photo = Photo }) {
  const frameRef = useRef(null);
  const innerRef = useRef(null);
  const penRef = useRef(null);

  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);
  const rafId = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;

    const applyPen = (x, y, rect) => {
      if (!penRef.current) return;
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;
      penRef.current.style.transform = `translate3d(${x - 14}px, ${
        y - 130
      }px, 60px) rotate(${-38 + nx * 10}deg) rotateX(${-ny * 14}deg)`;
    };

    const applyTilt = (x, y, rect) => {
      if (!innerRef.current) return;
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;
      innerRef.current.style.transform = `perspective(1000px) rotateX(${
        -ny * 10
      }deg) rotateY(${nx * 12}deg) scale3d(1.03, 1.03, 1.03)`;
    };

    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.18;
      current.current.y += (target.current.y - current.current.y) * 0.18;
      if (hovering.current) {
        const rect = frame.getBoundingClientRect();
        applyPen(current.current.x, current.current.y, rect);
        applyTilt(current.current.x, current.current.y, rect);
      }
      rafId.current = requestAnimationFrame(loop);
    };
    rafId.current = requestAnimationFrame(loop);

    const onMove = (e) => {
      const rect = frame.getBoundingClientRect();
      target.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onEnter = (e) => {
      hovering.current = true;
      frame.classList.add("is-hovering");
      const rect = frame.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      target.current = { x, y };
      current.current = { x, y };
    };
    const onLeave = () => {
      hovering.current = false;
      frame.classList.remove("is-hovering");
      if (innerRef.current) {
        innerRef.current.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
      }
    };

    frame.addEventListener("mousemove", onMove);
    frame.addEventListener("mouseenter", onEnter);
    frame.addEventListener("mouseleave", onLeave);
    return () => {
      frame.removeEventListener("mousemove", onMove);
      frame.removeEventListener("mouseenter", onEnter);
      frame.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <section className="about">
      <div className="about__text">
        <p className="about__eyebrow">KNOW ABOUT ME</p>

        <h2 className="about__heading">
          Full-Stack Developer and
          <br />
          a little bit of <em>everything</em>
        </h2>

        <div className="about__body">
          <p>
            I'm Aayush Bharti, a proactive full-stack developer passionate
            about creating dynamic web experiences. From frontend to backend,
            I thrive on solving complex problems with clean, efficient code.
            My expertise spans React, Next.js, and Node.js, and I'm always
            eager to learn more.
          </p>
          <p>
            When I'm not immersed in work, I'm exploring new ideas and
            staying curious. Life's about balance, and I love embracing every
            part of it.
          </p>
          <p>I believe in waking up each day eager to make a difference!</p>
        </div>

        <div className="about__socials">
          <a href="#" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.6" />
              <path d="M7 10v7M7 7.5v.01M11 17v-4.5c0-1.5 1-2.5 2.3-2.5S15 11 15 12.5V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </a>
          <a href="#" aria-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2a10 10 0 0 0-3.16 19.5c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.1-.65.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.39-1.99 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.9-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.71 1.03 1.6 1.03 2.7 0 3.84-2.35 4.68-4.58 4.93.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a href="#" aria-label="X / Twitter">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M4 4l16 16M20 4 4 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </a>
        </div>

        <a href="#experience" className="about__more">
          WORK EXPERIENCE
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </div>

      <div className="about__visual">
        <div className="about__stick" aria-hidden="true" />

        <div className="about__frame" ref={frameRef}>
          <div className="about__grid" aria-hidden="true" />
          <div className="about__glow" aria-hidden="true" />

          <div className="about__frame-inner" ref={innerRef}>
            <img className="about__photo about__photo--blur" src={photo} alt="" />
            <img
              className="about__photo about__photo--sharp"
              src={photo}
              alt="Aayush Bharti"
            />
          </div>

          <div className="about__hint">Move to reveal</div>
        </div>

        <div className="about__pen" ref={penRef} aria-hidden="true">
          <div className="about__pen-body">
            <span className="about__pen-cap" />
            <span className="about__pen-tip" />
          </div>
        </div>
      </div>
    </section>
  );
}