import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PROJECTS } from "../work/projects.js";
import "./Navbar.css";

const MORE_ITEMS = [
  {
    id: "work",
    title: "Projects",
    description: "Products and experiments I've built",
    href: "/work",
    previewTitle: "Selected work",
    preview:
      "A look at the products, prototypes, and ideas I've brought to life.",
    detail: "03 projects",
    color: "#8d7cff",
    icon: "M4 5h16v14H4z M8 9h8 M8 13h5",
  },
  {
    id: "certificates",
    title: "Certificates",
    description: "Learning milestones and credentials",
    href: "/#certifications",
    previewTitle: "Always learning",
    preview:
      "A collection of certifications that reflect my curiosity and ongoing learning.",
    detail: "Learning milestones",
    color: "#ffb84d",
    icon: "M6 3h9l4 4v14H6z M15 3v5h5 M9 12h7 M9 16h5",
  },
  {
    id: "uses",
    title: "Uses",
    description: "Tools and technology I work with",
    href: "/about#about-stack-heading",
    previewTitle: "My everyday toolkit",
    preview:
      "The technologies and tools I use to design, build, and ship software.",
    detail: "Tools and tech stack",
    color: "#94a3b8",
    icon: "M3 5h18v12H3z M8 21h8 M12 17v4",
  },
  {
    id: "about",
    title: "About",
    description: "A little about me and how I work",
    href: "/about",
    previewTitle: "Hello, I'm Ankit",
    preview:
      "A full-stack developer who enjoys turning complex ideas into useful products.",
    detail: "Background and approach",
    color: "#ee6cb5",
    icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21a8 8 0 0 1 16 0",
  },
  {
    id: "contact",
    title: "Contact",
    description: "Get in touch or find me online",
    href: "/#book",
    previewTitle: "Let's build together",
    preview:
      "Have an idea or a project in mind? I'd love to hear what you're working on.",
    detail: "Get in touch",
    color: "#42b8ee",
    icon: "M3 5h18v14H3z M3 7l9 7 9-7",
  },
];

const SEARCH_ITEMS = [
  ...PROJECTS.map((project, index) => ({
    id: `project-${index}`,
    group: "Projects",
    title: project.title,
    type: "Project",
    description: project.description,
    href: "/work",
    tags: project.stack,
    color: project.gradient[0],
    preview: project.headline,
  })),
  {
    id: "home",
    group: "Pages",
    title: "Home",
    type: "Page",
    description: "The homepage with a quick introduction and featured work.",
    href: "/",
    tags: ["Portfolio", "Introduction"],
    color: "#8d7cff",
    preview: "Crafting intelligent applications.",
  },
  {
    id: "about",
    group: "Pages",
    title: "About",
    type: "Page",
    description: "My background, approach, and the technologies I work with.",
    href: "/about",
    tags: ["About", "Profile"],
    color: "#ee6cb5",
    preview: "Full-stack developer building with purpose.",
  },
  {
    id: "work",
    group: "Pages",
    title: "Work",
    type: "Page",
    description: "Selected projects, product details, and technology stacks.",
    href: "/work",
    tags: ["Projects", "Case studies"],
    color: "#8d7cff",
    preview: "Ideas made real.",
  },
  {
    id: "blog",
    group: "Pages",
    title: "Blog",
    type: "Page",
    description: "Notes and project write-ups from my engineering work.",
    href: "/blog",
    tags: ["Writing", "Project notes"],
    color: "#42b8ee",
    preview: "Notes from the build.",
  },
  {
    id: "certificates",
    group: "Pages",
    title: "Certificates",
    type: "Page",
    description: "Professional certifications and learning milestones.",
    href: "/#certifications",
    tags: ["Learning", "Credentials"],
    color: "#ffb84d",
    preview: "Always learning.",
  },
  {
    id: "contact",
    group: "Pages",
    title: "Contact",
    type: "Page",
    description: "Get in touch to discuss an idea or a project.",
    href: "/#book",
    tags: ["Contact", "Email"],
    color: "#42b8ee",
    preview: "Let's build together.",
  },
  {
    id: "uses",
    group: "More",
    title: "Uses",
    type: "Page",
    description: "The tools and technology I use to build software.",
    href: "/about#about-stack-heading",
    tags: ["Tools", "Tech stack"],
    color: "#94a3b8",
    preview: "My everyday toolkit.",
  },
];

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
  const getCurrentItem = () => {
    if (window.location.pathname === "/about") return "about";
    if (window.location.pathname === "/work") return "work";
    if (window.location.pathname === "/blog") return "blog";
    if (window.location.hash === "#work") return "work";
    if (window.location.hash === "#book") return "book";
    return "home";
  };
  const [activeItem, setActiveItem] = useState(getCurrentItem);
  const [animationTick, setAnimationTick] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);
  const [selectedMoreItem, setSelectedMoreItem] = useState(MORE_ITEMS[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const moreSearchRef = useRef(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSearchId, setSelectedSearchId] = useState(SEARCH_ITEMS[0].id);
  const searchInputRef = useRef(null);
  const filteredMoreItems = MORE_ITEMS.filter((item) =>
    `${item.title} ${item.description}`.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const filteredSearchItems = SEARCH_ITEMS.filter((item) =>
    `${item.title} ${item.description} ${item.tags.join(" ")}`.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const selectedSearchItem =
    filteredSearchItems.find((item) => item.id === selectedSearchId) ?? filteredSearchItems[0];
  const searchGroups = ["Projects", "Pages", "More"];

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

  useEffect(() => {
    if (!moreOpen) return undefined;

    const handlePointerDown = (event) => {
      if (event.target instanceof Element && !event.target.closest(".navbar")) {
        setMoreOpen(false);
        setActiveItem(getCurrentItem());
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setSearchQuery("");
        setActiveItem(getCurrentItem());
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen]);

  useEffect(() => {
    const handleSearchShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMoreOpen(false);
        setSearchOpen(true);
        setSearchTerm("");
        setSelectedSearchId(SEARCH_ITEMS[0].id);
        setActiveItem("search");
        requestAnimationFrame(() => searchInputRef.current?.focus());
      }
    };

    window.addEventListener("keydown", handleSearchShortcut);
    return () => window.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  useEffect(() => {
    if (!searchOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => searchInputRef.current?.focus());

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setActiveItem(getCurrentItem());
        setAnimationTick((tick) => tick + 1);
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    const syncActiveItem = () => {
      setActiveItem(getCurrentItem());
      setAnimationTick((tick) => tick + 1);
    };

    window.addEventListener("popstate", syncActiveItem);
    return () => window.removeEventListener("popstate", syncActiveItem);
  }, []);

  const handleNavigation = (event, item) => {
    event.preventDefault();
    setActiveItem(item);
    setAnimationTick((tick) => tick + 1);
    setMoreOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
    setSearchTerm("");

    const destination = new URL(event.currentTarget.href, window.location.href);
    const nextLocation = `${destination.pathname}${destination.search}${destination.hash}`;
    const currentLocation = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (nextLocation !== currentLocation) {
      window.history.pushState({}, "", nextLocation);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  };

  const itemKey = (item) => `${item}-${activeItem === item ? animationTick : 0}`;
  const toggleMore = () => {
    const opening = !moreOpen;
    setMoreOpen(opening);
    setSearchOpen(false);
    setActiveItem(opening ? "more" : getCurrentItem());
    setAnimationTick((tick) => tick + 1);
    if (!opening) setSearchQuery("");
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchTerm("");
    setActiveItem(getCurrentItem());
    setAnimationTick((tick) => tick + 1);
  };

  const handleSearchNavigation = (event, item) => {
    handleNavigation(event, item.id);
  };

  return (
    <div className={`navbar${moreOpen ? " navbar--more-open" : ""}`}>
      {moreOpen && (
        <button
          type="button"
          className="more-backdrop"
          aria-label="Close more menu"
          onClick={toggleMore}
        />
      )}
      {phase !== "navbar" && (
        <div className={`navbar-inner greeting-pill ${phase === "leaving" ? "pill-exit" : "pill-enter"}`}>
          <span className="greeting-pill-text">{greeting}</span>
        </div>
      )}

      {phase === "navbar" && (
        <>
          <div className="navbar-inner nav-pill pill-enter">
            <a
              key={itemKey("home")}
              href="/"
              onClick={(event) => handleNavigation(event, "home")}
              className={`nav-link${activeItem === "home" ? " active" : ""}`}
            >
              Home
            </a>
            <a
              key={itemKey("about")}
              href="/about"
              onClick={(event) => handleNavigation(event, "about")}
              className={`nav-link${activeItem === "about" ? " active" : ""}`}
            >
              About
            </a>
            <a
              key={itemKey("work")}
              href="/work"
              onClick={(event) => handleNavigation(event, "work")}
              className={`nav-link${activeItem === "work" ? " active" : ""}`}
            >
              Work
            </a>
            <a
              key={itemKey("blog")}
              href="/blog"
              onClick={(event) => handleNavigation(event, "blog")}
              className={`nav-link${activeItem === "blog" ? " active" : ""}`}
            >
              Blog
            </a>
            <button
              key={itemKey("more")}
              type="button"
              className={`nav-more${moreOpen ? " nav-more--open" : ""}`}
              aria-expanded={moreOpen}
              aria-controls="more-panel"
              onClick={toggleMore}
            >
              More
              <svg className="nav-caret" viewBox="0 0 24 24" width="14" height="14">
                <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <a
              key={itemKey("book")}
              href="/#book"
              onClick={(event) => handleNavigation(event, "book")}
              className={`nav-cta${activeItem === "book" ? " nav-cta--active" : ""}`}
            >
              Book a Call
            </a>
          </div>

          {moreOpen && (
            <section className="more-panel" id="more-panel" aria-label="More pages">
              <div className="more-panel__body">
                <nav className="more-panel__items" aria-label="Explore portfolio">
                  {filteredMoreItems.map((item) => (
                    <a
                      className={`more-item${selectedMoreItem.id === item.id ? " more-item--selected" : ""}`}
                      href={item.href}
                      key={item.id}
                      onClick={(event) => handleNavigation(event, item.id)}
                      onMouseEnter={() => setSelectedMoreItem(item)}
                      onFocus={() => setSelectedMoreItem(item)}
                      aria-current={selectedMoreItem.id === item.id ? "true" : undefined}
                    >
                      <span className="more-item__icon" style={{ "--item-accent": item.color }}>
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d={item.icon}
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="more-item__copy">
                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                      </span>
                      <span className="more-item__arrow" aria-hidden="true">↗</span>
                    </a>
                  ))}
                  {filteredMoreItems.length === 0 && (
                    <p className="more-panel__empty">No pages match “{searchQuery}”.</p>
                  )}
                </nav>

                <div className="more-preview" aria-live="polite">
                  <div
                    className="more-preview__screen"
                    style={{ "--preview-accent": selectedMoreItem.color }}
                  >
                    <div className="more-preview__browser">
                      <span /><span /><span />
                      <p>ANKIT PATEL <i> / </i> PORTFOLIO</p>
                      <span className="more-preview__browser-search">⌕</span>
                    </div>
                    <div className="more-preview__content">
                      <p className="more-preview__eyebrow">A LITTLE BIT OF EVERYTHING</p>
                      <h2>{selectedMoreItem.previewTitle}</h2>
                      <p className="more-preview__description">{selectedMoreItem.preview}</p>
                      <div className="more-preview__tiles" aria-hidden="true">
                        <span><i>01</i>{selectedMoreItem.detail}</span>
                        <span><i>✦</i>Made with curiosity</span>
                      </div>
                    </div>
                  </div>
                  <div className="more-preview__caption">
                    <span>{selectedMoreItem.title}</span>
                    <span>{selectedMoreItem.href.replace("/", "ankit.dev/")}</span>
                  </div>
                </div>
              </div>

              <label className="more-search">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <input
                  ref={moreSearchRef}
                  type="search"
                  placeholder="Search pages and projects"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  aria-label="Search pages and projects"
                />
                <span className="more-search__keys" aria-hidden="true">
                  <kbd>⌘</kbd><kbd>K</kbd>
                </span>
              </label>
            </section>
          )}

          <button
            key={itemKey("search")}
            className={`nav-search pill-enter${activeItem === "search" ? " nav-search--active" : ""}`}
            aria-label="Search"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            onClick={() => {
              setMoreOpen(false);
              setSearchTerm("");
              setSelectedSearchId(SEARCH_ITEMS[0].id);
              setSearchOpen(true);
              setActiveItem("search");
              setAnimationTick((tick) => tick + 1);
              requestAnimationFrame(() => searchInputRef.current?.focus());
            }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          {searchOpen &&
            createPortal(
              <div
                className="search-overlay"
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) closeSearch();
                }}
              >
                <section
                  className="search-dialog"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Search portfolio"
                >
                  <label className="search-dialog__input">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                      <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchTerm}
                      placeholder="Search pages, projects..."
                      onChange={(event) => setSearchTerm(event.target.value)}
                      onKeyDown={(event) => {
                        if (!filteredSearchItems.length) return;
                        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                          event.preventDefault();
                          const currentIndex = filteredSearchItems.findIndex(
                            (item) => item.id === selectedSearchItem?.id,
                          );
                          const direction = event.key === "ArrowDown" ? 1 : -1;
                          const nextIndex =
                            (currentIndex + direction + filteredSearchItems.length) %
                            filteredSearchItems.length;
                          setSelectedSearchId(filteredSearchItems[nextIndex].id);
                        }
                        if (event.key === "Enter" && selectedSearchItem) {
                          event.preventDefault();
                          const destination = new URL(
                            selectedSearchItem.href,
                            window.location.href,
                          );
                          setSearchOpen(false);
                          setSearchTerm("");
                          window.history.pushState(
                            {},
                            "",
                            `${destination.pathname}${destination.search}${destination.hash}`,
                          );
                          window.dispatchEvent(new PopStateEvent("popstate"));
                        }
                      }}
                      aria-label="Search pages and projects"
                    />
                    <kbd>esc</kbd>
                  </label>

                  <div className="search-dialog__body">
                    <div className="search-results" aria-label="Search results">
                      {searchGroups.map((group) => {
                        const groupItems = filteredSearchItems.filter(
                          (item) => item.group === group,
                        );
                        if (!groupItems.length) return null;

                        return (
                          <section className="search-results__group" key={group}>
                            <h2>{group}</h2>
                            {groupItems.map((item) => (
                              <button
                                type="button"
                                className={`search-result${selectedSearchItem?.id === item.id ? " search-result--selected" : ""}`}
                                key={item.id}
                                onClick={() => setSelectedSearchId(item.id)}
                                onMouseEnter={() => setSelectedSearchId(item.id)}
                                aria-pressed={selectedSearchItem?.id === item.id}
                              >
                                <span
                                  className="search-result__icon"
                                  style={{ "--result-accent": item.color }}
                                  aria-hidden="true"
                                >
                                  <svg viewBox="0 0 24 24" fill="none">
                                    <path
                                      d={item.type === "Project"
                                        ? "M4 5h16v14H4z M8 9h8 M8 13h5"
                                        : "M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z M8 12l2.5 2.5L16 9"}
                                      stroke="currentColor"
                                      strokeWidth="1.7"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </span>
                                <span className="search-result__copy">
                                  <strong>{item.title}</strong>
                                  <span>{item.description}</span>
                                </span>
                                <span className="search-result__type">{item.type}</span>
                              </button>
                            ))}
                          </section>
                        );
                      })}
                      {filteredSearchItems.length === 0 && (
                        <p className="search-results__empty">
                          No results for “{searchTerm}”.
                        </p>
                      )}
                    </div>

                    {selectedSearchItem ? (
                      <aside className="search-preview" aria-live="polite">
                        <div
                          className="search-preview__cover"
                          style={{ "--preview-accent": selectedSearchItem.color }}
                        >
                          <div className="search-preview__cover-bar">
                            <span /><span /><span />
                            <small>ANKIT PATEL / PORTFOLIO</small>
                          </div>
                          <div className="search-preview__cover-content">
                            <span>{selectedSearchItem.type.toUpperCase()}</span>
                            <h2>{selectedSearchItem.title}</h2>
                            <p>{selectedSearchItem.preview}</p>
                            <div>
                              {selectedSearchItem.tags.slice(0, 3).map((tag) => (
                                <i key={tag}>{tag}</i>
                              ))}
                            </div>
                          </div>
                        </div>
                        <h2 className="search-preview__title">{selectedSearchItem.title}</h2>
                        <p className="search-preview__description">
                          {selectedSearchItem.description}
                        </p>
                        <dl className="search-preview__meta">
                          <div>
                            <dt>Type</dt>
                            <dd>{selectedSearchItem.type}</dd>
                          </div>
                          <div>
                            <dt>Tags</dt>
                            <dd>{selectedSearchItem.tags.slice(0, 3).join(" · ")}</dd>
                          </div>
                        </dl>
                        <div className="search-preview__actions">
                          <a
                            href={selectedSearchItem.href}
                            onClick={(event) =>
                              handleSearchNavigation(event, selectedSearchItem)
                            }
                          >
                            Open {selectedSearchItem.type.toLowerCase()}
                            <span aria-hidden="true">↵</span>
                          </a>
                          <button type="button" onClick={closeSearch}>
                            Close <kbd>esc</kbd>
                          </button>
                        </div>
                      </aside>
                    ) : (
                      <div className="search-preview search-preview--empty">
                        <p>Choose a project or page to preview it.</p>
                      </div>
                    )}
                  </div>
                </section>
              </div>,
              document.body,
            )}
        </>
      )}
    </div>
  );
}