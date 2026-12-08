import { useState, useRef } from "react";
import "./Experience.css";

const EXPERIENCE_DATA = [
  {
    id: "junior-dev",
    version: "v2.0 • CURRENT",
    role: "Junior Web Developer",
    company: "Information Technology Company",
    period: "2024 — Present",
    status: "Promoted • Full-Time",
    branch: "main / production",
    tagline:
      "Architecting responsive corporate web experiences, modernizing legacy UIs, and shipping scalable front-end features.",
    metrics: [
      { label: "Role Level", value: "Full-Time" },
      { label: "Focus", value: "UI Revamps & Apps" },
      { label: "Promotion", value: "Intern → Dev" },
    ],
    responsibilities: [
      "Engineer responsive, cross-browser corporate websites and modular UI components from scratch.",
      "Lead end-to-end UI revamps—transforming outdated layouts into clean, modern user interfaces.",
      "Maintain, debug, and optimize live client web applications for speed and accessibility.",
    ],
    stack: [
      { name: "React", category: "Framework" },
      { name: "JavaScript (ES6+)", category: "Core" },
      { name: "HTML5", category: "Structure" },
      { name: "CSS3", category: "Styling" },
      { name: "Bootstrap", category: "UI System" },
      { name: "jQuery", category: "DOM / Legacy" },
    ],
  },
  {
    id: "intern-dev",
    version: "v1.0 • ORIGIN",
    role: "Web Developer Intern",
    company: "Information Technology Company",
    period: "2024",
    status: "Foundation • Internship",
    branch: "feat / onboarding",
    tagline:
      "Built production-ready web pages and mastered real-world client workflows, responsive grids, and interactive UI development.",
    metrics: [
      { label: "Role Level", value: "Internship" },
      { label: "Focus", value: "Responsive UI" },
      { label: "Outcome", value: "Converted to FT" },
    ],
    responsibilities: [
      "Converted static designs into pixel-accurate, mobile-first web pages for client projects.",
      "Implemented interactive UI behaviors, forms, and responsive layouts using JavaScript and Bootstrap.",
      "Collaborated with senior developers on debugging, cross-device testing, and deployment workflows.",
    ],
    stack: [
      { name: "HTML5", category: "Structure" },
      { name: "CSS3", category: "Styling" },
      { name: "JavaScript", category: "Core" },
      { name: "Bootstrap", category: "UI System" },
      { name: "jQuery", category: "DOM" },
    ],
  },
];

function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("impact");
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const cardRef = useRef(null);

  const current = EXPERIENCE_DATA[activeIndex];

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section className="exp-creative" id="experience">
      <div className="exp-bg-mesh" aria-hidden="true"></div>

      <div className="exp-container">
        {/* Header */}
        <div className="exp-header">
          <div className="exp-pill">
            <span className="exp-pill-dot"></span>
            CAREER CHANGELOG
          </div>
          <h2>
            Work <span>Experience</span>
          </h2>
          <p>
            Select a release below to inspect my progression from Web Developer
            Intern to Junior Web Developer.
          </p>
        </div>

        {/* Main Interactive Workbench */}
        <div className="exp-workbench">
          {/* LEFT: Interactive Career Release Selector */}
          <div className="exp-selector-panel">
            <div className="selector-header">
              <span className="window-dots">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="selector-label">career-history.git</span>
            </div>

            <div className="selector-list">
              {EXPERIENCE_DATA.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`release-card ${isSelected ? "active" : ""}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <div className="release-top">
                      <span className="release-version">{item.version}</span>
                      <span className="release-date">{item.period}</span>
                    </div>

                    <h3 className="release-role">{item.role}</h3>
                    <p className="release-company">{item.company}</p>

                    <div className="release-footer">
                      <span className="release-branch">⎇ {item.branch}</span>
                      <span className="release-arrow">→</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Growth Trajectory Visual */}
            <div className="growth-meter">
              <div className="growth-labels">
                <span>Intern</span>
                <span className="growth-badge">Promoted at same company</span>
                <span>Junior Dev</span>
              </div>
              <div className="growth-track">
                <div
                  className="growth-fill"
                  style={{ width: activeIndex === 0 ? "100%" : "48%" }}
                ></div>
              </div>
            </div>
          </div>

          {/* RIGHT: Dynamic Spotlight Detail Inspector */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            className="exp-inspector-card"
            style={{
              "--mouse-x": `${mousePos.x}%`,
              "--mouse-y": `${mousePos.y}%`,
            }}
          >
            <div className="inspector-spotlight" aria-hidden="true"></div>

            {/* Top Status Strip */}
            <div className="inspector-top">
              <div>
                <span className="inspector-status">{current.status}</span>
                <h3>{current.role}</h3>
                <p className="inspector-company">
                  {current.company} • <span>{current.period}</span>
                </p>
              </div>

              {/* Interactive Sub-Tabs */}
              <div className="inspector-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "impact"}
                  className={activeTab === "impact" ? "tab-active" : ""}
                  onClick={() => setActiveTab("impact")}
                >
                  Overview
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "stack"}
                  className={activeTab === "stack" ? "tab-active" : ""}
                  onClick={() => setActiveTab("stack")}
                >
                  Tech Stack ({current.stack.length})
                </button>
              </div>
            </div>

            {/* Mini Bento Metrics */}
            <div className="inspector-metrics">
              {current.metrics.map((m, i) => (
                <div key={i} className="metric-box">
                  <span className="metric-label">{m.label}</span>
                  <strong className="metric-value">{m.value}</strong>
                </div>
              ))}
            </div>

            {/* Tab Content Area */}
            <div key={`${current.id}-${activeTab}`} className="inspector-body">
              {activeTab === "impact" ? (
                <>
                  <p className="inspector-tagline">{current.tagline}</p>
                  <div className="inspector-list">
                    {current.responsibilities.map((point, index) => (
                      <div key={index} className="impact-row">
                        <span className="impact-index">0{index + 1}</span>
                        <p>{point}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="stack-grid">
                  {current.stack.map((tech, index) => (
                    <div key={index} className="stack-item">
                      <span className="stack-cat">{tech.category}</span>
                      <strong>{tech.name}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;