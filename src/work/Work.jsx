import { useEffect } from "react";
import { PROJECTS } from "./projects.js";
import "./work.css";

const PROJECT_TYPES = {
  Keythm: "Typing experience",
  Nextdemy: "Learning platform",
  VentureDen: "AI startup platform",
};

export default function WorkPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="work-page">
      <header className="work-page__header">
        <p className="work-page__eyebrow">SELECTED WORK <span>— 03 PROJECTS</span></p>
        <h1 className="work-page__title">
          Ideas made
          <br />
          <em>real.</em>
        </h1>
        <p className="work-page__intro">
          A selection of products and experiments built around thoughtful
          experiences, useful technology, and solving real problems.
        </p>
      </header>

      <section className="work-page__list" aria-label="Selected projects">
        {PROJECTS.map((project, index) => (
          <article
            className="work-card"
            id={project.title.toLowerCase()}
            key={project.title}
          >
            <div
              className="work-card__visual"
              style={{
                "--project-color": project.gradient[0],
                "--project-highlight": project.gradient[1],
              }}
              aria-hidden="true"
            >
              <span className="work-card__number">
                {String(index + 1).padStart(2, "0")} / 03
              </span>
              <div className="work-card__mock">
                <div className="work-card__mock-bar">
                  <i />
                  <i />
                  <i />
                  <span>{PROJECT_TYPES[project.title]}</span>
                </div>
                <div className="work-card__mock-content">
                  <span className="work-card__mock-label">AN EXPLORATION IN</span>
                  <strong>{project.title}</strong>
                  <span className="work-card__mock-line" />
                  <span className="work-card__mock-line work-card__mock-line--short" />
                </div>
              </div>
              <span className="work-card__orb" />
            </div>

            <div className="work-card__content">
              <p className="work-card__type">{PROJECT_TYPES[project.title]}</p>
              <h2>{project.title}</h2>
              <p className="work-card__description">{project.description}</p>

              <ul className="work-card__features">
                {project.features.slice(0, 3).map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">✦</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="work-card__stack" aria-label={`${project.title} technology stack`}>
                {project.stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
