"use client";

import { useEffect, useRef, useState } from "react";

const sections = Array.from({ length: 10 }, (_, index) => ({
  id: `section-${index + 1}`,
  label: `Section ${index + 1}`,
}));

const menuItems = [
  { id: "section-1", label: "Home" },
  { id: "section-2", label: "Coaching" },
  { id: "section-3", label: "The Proxima Way" },
  { id: "section-4", label: "Stories" },
  { id: "section-5", label: "About" },
  { id: "section-6", label: "Support / Give" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0].label);
  const [leftMarkHidden, setLeftMarkHidden] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const leftMarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      const viewfinder = window.innerHeight * 0.36;
      let currentLabel = sections[0].label;

      for (const section of sections) {
        const element = document.getElementById(section.id);

        if (!element) continue;

        const bounds = element.getBoundingClientRect();

        if (bounds.top <= viewfinder && bounds.bottom > 0) {
          currentLabel = section.label;
        }
      }

      setActiveSection(currentLabel);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateLeftMark = () => {
      const leftMark = leftMarkRef.current;
      const heroSurface = document.querySelector<HTMLElement>(".hero__surface");

      if (!leftMark || !heroSurface) {
        setLeftMarkHidden(false);
        return;
      }

      const heroBounds = heroSurface.getBoundingClientRect();
      const markTop = Number.parseFloat(window.getComputedStyle(leftMark).top) || 0;
      const hideThreshold = markTop + leftMark.offsetHeight;

      setLeftMarkHidden(heroBounds.top <= hideThreshold);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateLeftMark);
    };

    updateLeftMark();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const navigateToSection = (id: string) => {
    document.body.style.overflow = "";
    setMenuOpen(false);

    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <div className={menuOpen ? "site-shell site-shell--menu-open" : "site-shell"}>
      <a className="skip-link" href="#section-1">
        Skip to content
      </a>

      <header className={menuOpen ? "site-header site-header--open" : "site-header"}>
        <div
          className={
            leftMarkHidden
              ? "site-header__rail site-header__rail--left site-header__rail--left-hidden"
              : "site-header__rail site-header__rail--left"
          }
          ref={leftMarkRef}
        >
          <a aria-label="Proxima San Francisco" className="brand brand--mark" href="#section-1">
            <img
              alt="Proxima San Francisco"
              className="brand__image brand__image--circle"
              height="128"
              src="/brand/proxima-circle-color-fill.png"
              width="128"
            />
          </a>
        </div>

        <div className="site-header__rail site-header__rail--right">
          <button
            ref={menuButtonRef}
            aria-controls="section-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="nav-toggle"
            onClick={() => setMenuOpen((current) => !current)}
            type="button"
          >
            <span
              aria-hidden="true"
              className={menuOpen ? "nav-toggle__glyph nav-toggle__glyph--open" : "nav-toggle__glyph"}
            >
              <span />
              <span />
            </span>
          </button>

          <span aria-hidden="true" className="site-header__label">
            Proxima San Francisco
          </span>

          <span aria-live="polite" className="site-header__section-label">
            {activeSection}
          </span>
        </div>

        <button
          aria-label="Close navigation menu"
          className="site-menu-backdrop"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
          type="button"
        />

        <aside
          aria-hidden={!menuOpen}
          aria-label="Section navigation"
          className="site-menu-panel"
          id="section-navigation"
        >
          <nav className="site-nav site-nav--mobile" aria-label="Primary navigation">
            <ul className="site-nav__list">
              {menuItems.map((item) => {
                const section = sections.find((candidate) => candidate.id === item.id);
                const active = activeSection === section?.label;

                return (
                  <li key={item.id}>
                    <a
                      aria-current={active ? "location" : undefined}
                      className="site-nav__link"
                      href={`#${item.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        navigateToSection(item.id);
                      }}
                      tabIndex={menuOpen ? 0 : -1}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              className="button button--primary site-nav__cta site-nav__cta--panel"
              href="#section-2"
              onClick={(event) => {
                event.preventDefault();
                navigateToSection("section-2");
              }}
              tabIndex={menuOpen ? 0 : -1}
            >
              Start a conversation
            </a>
          </nav>
        </aside>
      </header>

      <main className="site-frame" id="main-content">
        {sections.map((section, index) => (
          <section
            aria-label={section.label}
            className={index === 0 ? "page-section page-section--intro" : "page-section"}
            data-rail-label={section.label}
            id={section.id}
            key={section.id}
          >
            {index === 0 ? (
              <div className="section-one__inner">
                <div className="hero__surface">
                  <p className="eyebrow">Section 1</p>
                  <h1>Section One</h1>
                  <p className="hero__lead">
                    Open the menu to see the page and fixed section rail shift together.
                  </p>
                  <p className="hero__body">
                    Scroll down to watch the title at the bottom of the stripe update for every section.
                  </p>
                </div>
              </div>
            ) : null}
          </section>
        ))}
      </main>
    </div>
  );
}
