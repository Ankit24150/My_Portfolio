import "./certification.css";

const CERTIFICATES = [
  {
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    date: "March 2026",
    tag: "Cloud",
    desc: "Validated skills in deploying, debugging, and maintaining cloud-native applications on AWS.",
  },
  {
    title: "Meta Front-End Developer",
    issuer: "Meta · Coursera",
    date: "January 2026",
    tag: "Frontend",
    desc: "Nine-course program covering React, responsive design, and accessible UI engineering.",
  },
  {
    title: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    date: "November 2025",
    tag: "Database",
    desc: "Certified in schema design, aggregation pipelines, and production-grade Atlas clusters.",
  },
  {
    title: "Docker & Kubernetes Essentials",
    issuer: "KodeKloud",
    date: "February 2025",
    tag: "DevOps",
    desc: "Hands-on certification in containerization, orchestration, and CI/CD pipelines.",
  },
  {
    title: "System Design Fundamentals",
    issuer: "Educative",
    date: "September 2024",
    tag: "Architecture",
    desc: "Covers scalability, load balancing, caching layers, and distributed system trade-offs.",
  },
];

export default function Certifications() {
  return (
    <section className="credentials" id="certifications">
      <header className="credentials__header">
        <div>
          <p className="credentials__eyebrow">CREDENTIALS / CONTINUOUS LEARNING</p>
          <h2>Curiosity, backed by <em>practice.</em></h2>
        </div>
        <span className="credentials__count">
          01 <i /> {String(CERTIFICATES.length).padStart(2, "0")}
        </span>
      </header>

      <div className="credentials__grid">
        {CERTIFICATES.map((cert, index) => (
          <article className="credential-card" key={cert.title}>
            <div className="credential-card__top">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{cert.tag}</span>
            </div>
            <h3>{cert.title}</h3>
            <p className="credential-card__issuer">{cert.issuer} <i /> {cert.date}</p>
            <p className="credential-card__description">{cert.desc}</p>
            <span className="credential-card__mark" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}