import React, { useEffect, useRef, useState } from "react";
import "./ContactSection.css";

const EMAIL_DEFAULT = "ankitpatel887399@gmail.com";

export default function ContactSimple({ email = EMAIL_DEFAULT }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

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

  return (
    <section ref={sectionRef} id="book" className={`ct-root${visible ? " ct-visible" : ""}`}>
      <svg className="ct-map ct-map-left" viewBox="0 0 340 320" aria-hidden="true">
        <defs>
          <pattern id="ct-map-dots-left" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="currentColor" />
          </pattern>
        </defs>
        <g fill="url(#ct-map-dots-left)">
          <path d="M42 63 58 45 84 39 100 29 124 35 140 49 159 50 176 64 193 67 209 82 204 98 220 107 214 123 198 127 194 145 179 158 166 151 158 137 145 133 137 117 124 115 115 100 99 97 88 82 68 80 54 74ZM203 25 223 18 238 28 232 45 215 50 201 40ZM163 155 177 164 190 181 188 199 180 215 177 238 167 263 158 285 148 274 144 251 137 232 135 212 126 197 130 178 143 163Z" />
          <path d="M224 111 231 115 233 123 227 126Z" />
        </g>
      </svg>
      <svg className="ct-map ct-map-right" viewBox="0 0 380 320" aria-hidden="true">
        <defs>
          <pattern id="ct-map-dots-right" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="currentColor" />
          </pattern>
        </defs>
        <g fill="url(#ct-map-dots-right)">
          <path d="M34 94 46 79 65 76 77 63 96 62 108 70 123 68 135 78 149 77 164 89 179 86 192 95 205 91 217 98 233 96 248 105 265 108 275 120 267 132 251 131 244 140 224 137 211 145 198 139 185 147 173 143 164 153 149 150 138 161 123 157 113 169 101 163 94 146 84 139 78 124 66 119 61 107 45 108ZM130 85 143 79 156 85 153 96 140 100 131 94ZM173 147 190 147 205 159 211 178 204 195 198 214 186 233 181 255 170 277 159 270 155 250 147 231 151 212 143 194 148 175 159 162ZM268 204 282 198 298 202 304 213 294 222 278 219ZM304 251 322 244 343 250 350 263 337 273 317 270 305 261Z" />
          <path d="M92 183 98 181 102 187 97 192Z" />
        </g>
      </svg>
      <div className="ct-inner">
        <svg className="ct-emblem" viewBox="0 0 220 76" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M91 37C70 36 49 29 24 12c12 21 29 33 55 38M91 40C67 42 46 39 15 26c15 17 34 26 65 29M92 44C70 49 48 51 24 47c18 11 37 15 67 10M129 37c21-1 42-8 67-25-12 21-29 33-55 38m-32-10c24 2 45-1 76-14-15 17-34 26-65 29m-12-8c22 5 44 7 68 3-18 11-37 15-67 10" />
            <path d="M84 33C65 27 49 19 36 8m100 25c19-6 35-14 48-25M78 42C58 39 42 33 27 24m115 18c20-3 36-9 51-18M84 50c-17 1-31 0-46-4m98 4c17 1 31 0 46-4" opacity=".58" />
          </g>
          <circle cx="110" cy="39" r="26" fill="#121522" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="110" cy="39" r="20" fill="none" stroke="currentColor" strokeOpacity=".32" />
          <text x="110" y="43" textAnchor="middle" fill="#f3f1ed" fontFamily="Georgia, serif" fontSize="13" letterSpacing="-.7">AP</text>
        </svg>

        <h2 className="ct-headline">
          <span className="ct-line ct-line-1">Have a <strong>project</strong> in mind?</span>
          <span className="ct-line ct-line-2">Let&apos;s make it <strong>real.</strong></span>
        </h2>

        <div className="ct-open-badge" aria-label="Open to work">
          <svg viewBox="0 0 96 96" aria-hidden="true">
            <defs>
              <path id="ct-badge-circle" d="M48 48m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" />
            </defs>
            <circle cx="48" cy="48" r="43" fill="#111216" stroke="rgba(255,255,255,.2)" />
            <text>
              <textPath href="#ct-badge-circle" startOffset="50%" textAnchor="middle">OPEN TO WORK • OPEN TO WORK •</textPath>
            </text>
            <circle className="ct-badge-dot" cx="48" cy="48" r="5" />
          </svg>
        </div>

        <a className="ct-btn" href={`mailto:${email}?subject=${encodeURIComponent("Let's talk about a project")}`}>
          Start a conversation
          <span className="ct-btn-arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>

        <p className="ct-sub">
          <span>Open to freelance projects and full-time opportunities.</span>
          <span>Tell me what you&apos;re working on.</span>
        </p>
      </div>
    </section>
  );
}