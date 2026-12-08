import { useState } from "react";
import "./Skills.css";

const SKILL_CATEGORIES = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend",
    subtitle: "Core architecture & interactive interfaces",
    accent: "blue",
    featured: true,
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "jQuery"],
  },
  {
    id: "ui",
    number: "02",
    title: "UI & Libraries",
    subtitle: "Styling systems, motion & sliders",
    accent: "sky",
    featured: false,
    items: [
      "Bootstrap",
      "Tailwind CSS",
      "React-Bootstrap",
      "Ant Design",
      "GSAP",
      "Swiper",
    ],
  },
  {
    id: "backend",
    number: "03",
    title: "Backend & Database",
    subtitle: "APIs, server logic & data models",
    accent: "indigo",
    featured: false,
    items: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST API",
      "MySQL",
    ],
  },
  {
    id: "tools",
    number: "04",
    title: "Tools & AI",
    subtitle: "Workflow, version control, design & AI coding",
    accent: "cyan",
    featured: true,
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Cursor",
      "MongoDB Atlas",
      "Postman",
      "Figma",
    ],
  },
];

const FILTERS = [
  { key: "all", label: "All Technologies (24)" },
  { key: "frontend", label: "Frontend" },
  { key: "ui", label: "UI & Motion" },
  { key: "backend", label: "Backend & DB" },
  { key: "tools", label: "Tools & AI" },
];

function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const visibleCategories =
    activeFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="skills-section" id="skills">
      <div className="skills-bg-grid" aria-hidden="true"></div>
      <div className="skills-glow skills-glow-left" aria-hidden="true"></div>
      <div className="skills-glow skills-glow-right" aria-hidden="true"></div>

      <div className="skills-container">
        {/* Heading */}
        <div className="skills-header">
          <span className="skills-eyebrow">
            <i className="eyebrow-pulse"></i>
            MY EXPERTISE
          </span>

          <h2>
            Skills &amp; <span>Technologies</span>
          </h2>

          <p>
            Technologies, frameworks, and development tools I use to build
            modern, responsive, and user-friendly web applications.
          </p>

          {/* Interactive Filter Bar */}
          <div className="skills-filter-bar" role="tablist" aria-label="Filter skills">
            {FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.key}
                className={`filter-btn ${activeFilter === filter.key ? "is-active" : ""}`}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <div
          className={`skills-bento ${
            activeFilter !== "all" ? "is-single-focus" : ""
          }`}
        >
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              onMouseMove={handleCardMouseMove}
              className={`bento-card accent-${category.accent} ${
                category.featured && activeFilter === "all" ? "bento-wide" : ""
              }`}
            >
              <div className="bento-spotlight" aria-hidden="true"></div>

              <div className="bento-top">
                <div className="bento-title-wrap">
                  <span className="bento-index">{category.number}</span>
                  <div>
                    <h3>{category.title}</h3>
                    <p className="bento-sub">{category.subtitle}</p>
                  </div>
                </div>

                <span className="bento-count">{category.items.length} skills</span>
              </div>

              <div className="bento-tags">
                {category.items.map((skill) => {
                  const isHighlighted = hoveredSkill === skill;
                  return (
                    <span
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`tech-pill ${isHighlighted ? "is-highlighted" : ""}`}
                    >
                      <span className="tech-dot" aria-hidden="true"></span>
                      {skill}
                    </span>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Stack Summary Strip */}
        <div className="stack-strip">
          <div className="stack-strip-item">
            <strong>Primary Stack</strong>
            <span>React.js • JavaScript • Tailwind &amp; Bootstrap</span>
          </div>
          <div className="stack-strip-divider" aria-hidden="true"></div>
          <div className="stack-strip-item">
            <strong>Full-Stack &amp; Data</strong>
            <span>Node.js • Express • MongoDB • MySQL</span>
          </div>
          <div className="stack-strip-divider" aria-hidden="true"></div>
          <div className="stack-strip-item">
            <strong>Motion &amp; Workflow</strong>
            <span>GSAP • Swiper • Git • Cursor • Figma</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;