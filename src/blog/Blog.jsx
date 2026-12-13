import { useEffect, useMemo, useState } from "react";
import ContactSection from "../hero/ContactSecition.jsx";
import Footer from "../footer.jsx";
import "./blog.css";

const POSTS = [
  {
    project: "Keythm",
    projectSlug: "keythm",
    category: "Frontend",
    tags: ["Frontend", "Audio", "Offline"],
    title: "Making every keystroke feel intentional",
    description:
      "Keythm pairs per-key mechanical audio with four test modes and an offline-first PWA, turning a familiar typing test into a more tactile experience.",
    coverTitle: "Typing, with feeling.",
    accent: "#48d7b0",
    accentSoft: "#e7d56f",
  },
  {
    project: "Nextdemy",
    projectSlug: "nextdemy",
    category: "Systems",
    tags: ["Systems", "Full stack", "Education"],
    title: "One shared foundation for a learning platform",
    description:
      "A Turborepo monorepo keeps the web app, admin dashboard, and API on one shared type-safe foundation, from course authoring to checkout.",
    coverTitle: "Learning, connected.",
    accent: "#8d7cff",
    accentSoft: "#55d5ed",
  },
  {
    project: "VentureDen",
    projectSlug: "ventureden",
    category: "AI & product",
    tags: ["AI", "Product", "Full stack"],
    title: "Turning pitch feedback into a clearer next step",
    description:
      "VentureDen brings AI-assisted pitch feedback, investor discovery, and slide-by-slide discussion into one platform for founders.",
    coverTitle: "Ideas meet insight.",
    accent: "#48c4dc",
    accentSoft: "#b7f176",
  },
];

const FILTERS = ["All Posts", ...new Set(POSTS.flatMap((post) => post.tags))];

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14m-7-7 7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function handleInternalNavigation(event) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const destination = new URL(event.currentTarget.href, window.location.href);
  if (destination.origin !== window.location.origin) return;

  event.preventDefault();
  const nextLocation = `${destination.pathname}${destination.search}${destination.hash}`;
  const currentLocation = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  if (nextLocation !== currentLocation) {
    window.history.pushState({}, "", nextLocation);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
}

function ProjectCover({ post, featured = false }) {
  return (
    <div
      className={`blog-cover blog-cover--${post.projectSlug}${featured ? " blog-cover--featured" : ""}`}
      style={{
        "--cover-accent": post.accent,
        "--cover-accent-soft": post.accentSoft,
      }}
      aria-hidden="true"
    >
      <div className="blog-cover__topline">
        <span>FIELD NOTE / {post.project.toUpperCase()}</span>
        <span>ANKIT PATEL</span>
      </div>
      <div className="blog-cover__art">
        <span className="blog-cover__orb" />
        <div className="blog-cover__window">
          <div className="blog-cover__window-bar">
            <i />
            <i />
            <i />
            <span>{post.category.toUpperCase()}</span>
          </div>
          <div className="blog-cover__window-content">
            <span>{post.project.toUpperCase()} / NOTES</span>
            <strong>{post.coverTitle}</strong>
            <div className="blog-cover__lines">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
      <div className="blog-cover__bottomline">
        <span>BUILD · LEARN · ITERATE</span>
        <span>PROJECT NOTE</span>
      </div>
    </div>
  );
}

function BlogCard({ post, featured = false }) {
  const projectHref = `/work#${post.projectSlug}`;

  if (featured) {
    return (
      <article className="blog-featured">
        <a
          className="blog-featured__cover-link"
          href={projectHref}
          aria-label={`Explore the ${post.project} project`}
          onClick={handleInternalNavigation}
        >
          <ProjectCover post={post} featured />
        </a>
        <div className="blog-featured__content">
          <div className="blog-post-meta">
            <span className="blog-featured__label">FEATURED PROJECT NOTE</span>
            <span>{post.project}</span>
          </div>
          <h2>
            <a href={projectHref} onClick={handleInternalNavigation}>
              {post.title}
            </a>
          </h2>
          <p>{post.description}</p>
          <ul className="blog-post-tags" aria-label="Topics">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <a className="blog-read-link" href={projectHref} onClick={handleInternalNavigation}>
            Explore project <ArrowIcon />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="blog-card">
      <a
        className="blog-card__cover-link"
        href={projectHref}
        aria-label={`Explore the ${post.project} project`}
        onClick={handleInternalNavigation}
      >
        <ProjectCover post={post} />
      </a>
      <div className="blog-card__content">
        <div className="blog-post-meta">
          <span>{post.category}</span>
          <span>Project note</span>
        </div>
        <h3>
          <a href={projectHref} onClick={handleInternalNavigation}>
            {post.title}
          </a>
        </h3>
        <p>{post.description}</p>
        <a className="blog-read-link" href={projectHref} onClick={handleInternalNavigation}>
          Explore {post.project} <ArrowIcon />
        </a>
      </div>
    </article>
  );
}

export default function BlogPage() {
  const [selectedTag, setSelectedTag] = useState("All Posts");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const visiblePosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return POSTS.filter((post) => {
      const matchesTag = selectedTag === "All Posts" || post.tags.includes(selectedTag);
      const searchableText = `${post.title} ${post.description} ${post.project} ${post.tags.join(" ")}`;
      return matchesTag && (!query || searchableText.toLowerCase().includes(query));
    });
  }, [searchQuery, selectedTag]);

  const featuredPost = visiblePosts[0];
  const latestPosts = visiblePosts.slice(1);

  return (
    <div className="blog-shell">
      <main className="blog-page">
        <header className="blog-hero">
          <p className="blog-hero__eyebrow">FIELD NOTES / ANKIT PATEL</p>
          <h1>
            Notes from the <em>build.</em>
          </h1>
          <p className="blog-hero__intro">
            Ideas, lessons, and experiments gathered while making useful software.
          </p>
        </header>

        <section className="blog-library" aria-label="Project notes">
          <div className="blog-toolbar">
            <div className="blog-filters" aria-label="Filter project notes">
              {FILTERS.map((tag) => (
                <button
                  type="button"
                  className={`blog-filter${selectedTag === tag ? " blog-filter--active" : ""}`}
                  key={tag}
                  aria-pressed={selectedTag === tag}
                  onClick={() => setSelectedTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="blog-toolbar__actions">
              {searchOpen && (
                <input
                  autoFocus
                  className="blog-search-input"
                  type="search"
                  aria-label="Search project notes"
                  placeholder="Search notes..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setSearchQuery("");
                      setSearchOpen(false);
                    }
                  }}
                />
              )}
              <button
                type="button"
                className={`blog-icon-button${searchOpen ? " blog-icon-button--active" : ""}`}
                aria-label={searchOpen ? "Close search" : "Search posts"}
                aria-expanded={searchOpen}
                onClick={() => {
                  setSearchOpen((open) => !open);
                  if (searchOpen) setSearchQuery("");
                }}
              >
                {searchOpen ? (
                  <span aria-hidden="true">×</span>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
                    <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                )}
              </button>
              <a
                className="blog-work-link"
                href="/work"
                aria-label="View selected projects"
                onClick={handleInternalNavigation}
              >
                <ArrowIcon />
              </a>
            </div>
          </div>

          <p className="blog-count" aria-live="polite">
            {visiblePosts.length} {visiblePosts.length === 1 ? "project note" : "project notes"}
          </p>

          {featuredPost ? (
            <>
              <BlogCard post={featuredPost} featured />
              {latestPosts.length > 0 && (
                <section className="blog-latest" aria-labelledby="blog-latest-title">
                  <div className="blog-latest__heading">
                    <h2 id="blog-latest-title">More notes</h2>
                    <span>{String(latestPosts.length).padStart(2, "0")}</span>
                  </div>
                  <div className="blog-grid">
                    {latestPosts.map((post) => (
                      <BlogCard key={post.projectSlug} post={post} />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            <p className="blog-empty">
              No project notes match that search. Try another topic.
            </p>
          )}
        </section>
      </main>
      <ContactSection />
      <Footer />
    </div>
  );
}
