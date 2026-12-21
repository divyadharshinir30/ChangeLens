
import { useState } from "react";
import "./App.css";

const menuItems = [
  { label: "Overview", icon: "▦" },
  { label: "Dependency Map", icon: "⌘" },
  { label: "Impact Analysis", icon: "◇", dot: true },
  { label: "Analysis History", icon: "◷" },
];

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [project, setProject] = useState("ecommerce-backend");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const changePage = (page) => setActivePage(page);

  const dependencyGraph = result?.dependencyGraph || {};

  const dependencyCount = Object.values(dependencyGraph).reduce(
    (total, dependencies) =>
      total + (Array.isArray(dependencies) ? dependencies.length : 0),
    0
  );

  const totalFiles =
    result?.totalFiles ?? Object.keys(dependencyGraph).length;

  const impactedCount = result?.impactedCount ?? 0;
  const riskScore = Number(result?.riskScore ?? 0);

  const stats = [
    {
      label: "Total files",
      value: result ? totalFiles : "--",
      note: result ? "Files included in this analysis" : "Awaiting analysis",
      icon: "▦",
    },
    {
      label: "Dependencies",
      value: result ? dependencyCount : "--",
      note: result ? "Detected file relationships" : "Awaiting analysis",
      icon: "⌘",
    },
    {
      label: "Files impacted",
      value: result ? impactedCount : "--",
      note: result ? "Files affected by changes" : "Awaiting analysis",
      icon: "◇",
    },
    {
      label: "Latest risk score",
      value: result ? `${riskScore}/100` : "--",
      note: result ? `Risk level: ${result.riskLevel}` : "Awaiting analysis",
      icon: "↗",
    },
  ];

  const handleFiles = async () => {
    setLoading(true);
    setError(null);

    try {
      const fileInput = document.getElementById("file-upload");
      const changedTextarea = document.getElementById("changed-files");

      if (!fileInput?.files?.length) {
        throw new Error("Please select at least one source file.");
      }

      const uploadedFiles = Array.from(fileInput.files);

      const fileEntries = await Promise.all(
        uploadedFiles.map(async (file) => ({
          path: file.webkitRelativePath || file.name,
          content: await file.text(),
        }))
      );

      const changedFiles = changedTextarea.value
        .split(",")
        .map((file) => file.trim())
        .filter(Boolean);

      if (!changedFiles.length) {
        throw new Error("Please enter at least one changed file.");
      }

      const response = await fetch(
        "http://localhost:5000/api/analysis",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            files: fileEntries,
            changedFiles,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Analysis request failed.");
      }

      const analysis = {
        ...data.data,
        changedFiles: data.data.changedFiles || changedFiles,
      };

      setResult(analysis);

      setHistory((previous) => [
        {
          file: changedFiles.join(", "),
          date: new Date().toLocaleString(),
          risk: analysis.riskScore,
        },
        ...previous,
      ]);
    } catch (err) {
      setError(
        err.message || "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">C</div>
          <div>
            <div className="brand-name">ChangeLens</div>
            <div className="brand-caption">
              INTELLIGENCE PLATFORM
            </div>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <div className="workspace-card">
          <div className="workspace-avatar">E</div>
          <div className="workspace-info">
            <strong>Engineering Team</strong>
            <span>Personal workspace</span>
          </div>
          <span className="workspace-chevron">⌄</span>
        </div>

        <div className="sidebar-label">ANALYSIS</div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${
                activePage === item.label ? "active" : ""
              }`}
              onClick={() => changePage(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.dot && <span className="nav-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="footer-line" />
          <div className="footer-user">
            <div className="user-avatar">D</div>
            <div>
              <strong>Developer workspace</strong>
              <span>Free workspace</span>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-actions">
            <div className="system-status">
              <span className="online-dot" />
              Backend status depends on connection
            </div>
            <button
              className="icon-button"
              aria-label="Notifications"
              title="Notifications"
            >
              ♧
            </button>
            <div className="profile-avatar">D</div>
          </div>
        </header>

        {/* OVERVIEW */}
        {activePage === "Overview" && (
          <>
            <section className="hero-section">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span>✦</span>
                  CODE INTELLIGENCE, SIMPLIFIED
                </div>
                <h1>Understand the impact.</h1>
                <p>
                  See what changes, what breaks, and what needs testing
                  — before you ship.
                </p>
              </div>
            </section>

            {/* PROJECT INFORMATION */}
            <section className="project-strip">
              <div className="project-main">
                <div className="project-icon">⌘</div>
                <div>
                  <div className="project-label">
                    CURRENT PROJECT
                  </div>
                  <div className="project-name">{project}</div>
                </div>
                <span className="branch-tag">⑂ main</span>
              </div>

              <div className="project-actions">
                <span className="connected">
                  <span className="online-dot" />
                  Project selected
                </span>

                <select
                  className="project-select"
                  value={project}
                  onChange={(event) => setProject(event.target.value)}
                  aria-label="Choose project"
                >
                  <option value="ecommerce-backend">
                    ecommerce-backend
                  </option>
                  <option value="payment-service">
                    payment-service
                  </option>
                  <option value="customer-portal">
                    customer-portal
                  </option>
                </select>
              </div>
            </section>

            {/* DYNAMIC STATISTICS */}
            <section className="stats-grid">
              {stats.map((stat) => (
                <article className="stat-card" key={stat.label}>
                  <div className="stat-top">
                    <span className="stat-label">
                      {stat.label}
                    </span>
                    <span className="stat-icon">
                      {stat.icon}
                    </span>
                  </div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-note">
                    {stat.note}
                  </div>
                </article>
              ))}
            </section>

            {/* ANALYSIS AND RISK */}
            <section className="dashboard-grid">
              <article
                className="panel analysis-panel"
                id="analysis-panel"
              >
                <div className="panel-heading">
                  <div>
                    <div className="eyebrow">NEW ANALYSIS</div>
                    <h2>Analyze code changes</h2>
                  </div>
                  <span className="ready-badge">
                    <span className="online-dot" />
                    {loading ? "RUNNING" : "READY"}
                  </span>
                </div>

                <p className="panel-description">
                  Select source files and identify which files have
                  changed.
                </p>

                <label className="field-label" htmlFor="file-upload">
                  FILE INPUTS
                </label>

                <input
                  id="file-upload"
                  type="file"
                  multiple
                  accept=".js,.jsx,.ts,.tsx"
                  disabled={loading}
                />

                <label
                  htmlFor="changed-files"
                  style={{ marginTop: 8 }}
                >
                  CHANGED FILES (comma separated):
                </label>

                <textarea
                  id="changed-files"
                  rows={4}
                  placeholder="e.g., src/authController.js, userService.js"
                  disabled={loading}
                />

                <button
                  className="analyze-button"
                  onClick={handleFiles}
                  disabled={loading}
                >
                  {loading ? "Analyzing..." : "Analyze Impact →"}
                </button>

                {error && (
                  <div className="error-message" role="alert">
                    {error}
                  </div>
                )}

                {result && (
                  <div className="success-message">
                    Analysis completed successfully.
                    Risk score: {riskScore}/100
                  </div>
                )}
              </article>

              {/* RISK OVERVIEW */}
              <article className="panel risk-panel">
                <div className="panel-heading">
                  <div>
                    <div className="eyebrow">LATEST SCAN</div>
                    <h2>Risk overview</h2>
                  </div>
                </div>

                <button
                  className="text-link"
                  onClick={() => changePage("Impact Analysis")}
                >
                  View report →
                </button>

                <div className="risk-content">
                  <div
                    className="risk-gauge"
                    style={{
                      background: result
                        ? `conic-gradient(#a58b64 ${
                            Math.min(Math.max(riskScore, 0), 100) * 3.6
                          }deg, #e8e1d6 0deg)`
                        : undefined,
                    }}
                  >
                    <div className="gauge-inner">
                      <strong>
                        {result ? riskScore : "--"}
                      </strong>
                      <span>/ 100</span>
                    </div>
                  </div>

                  <div className="risk-summary">
                    <h3>Risk assessment</h3>
                    {result ? (
                      <div className="risk-legend">
                        <div>
                          Risk level
                          <strong>{result.riskLevel}</strong>
                        </div>
                        <div>
                          Impacted files
                          <strong>{impactedCount}</strong>
                        </div>
                        <div>
                          Total files
                          <strong>{totalFiles}</strong>
                        </div>
                      </div>
                    ) : (
                      <p>
                        Run an analysis to view actual risk results.
                      </p>
                    )}
                  </div>
                </div>
              </article>

              {/* DEPENDENCY OVERVIEW */}
              <section className="panel graph-panel">
                <div className="panel-heading">
                  <div>
                    <div className="eyebrow">PROJECT STRUCTURE</div>
                    <h2>Dependency overview</h2>
                  </div>
                </div>

                <button
                  className="text-link"
                  onClick={() => changePage("Dependency Map")}
                >
                  Explore map →
                </button>

                {result && (
                  <p>
                    {totalFiles} files analyzed · {impactedCount} impacted
                    · {dependencyCount} dependencies
                  </p>
                )}
              </section>
            </section>
          </>
        )}

        {/* DEPENDENCY MAP */}
        {activePage === "Dependency Map" && (
          <section className="page-panel">
            <div className="eyebrow">CODE STRUCTURE</div>
            <h1>Dependency Map</h1>
            <p>Explore relationships between project modules.</p>

            {result?.dependencyGraph ? (
              <div className="dependency-list">
                {Object.entries(result.dependencyGraph).map(
                  ([file, dependencies]) => (
                    <div className="history-row" key={file}>
                      <strong>{file}</strong>
                      <span>
                        {Array.isArray(dependencies) &&
                        dependencies.length
                          ? dependencies.join(", ")
                          : "No dependencies"}
                      </span>
                    </div>
                  )
                )}
              </div>
            ) : (
              <p className="graph-caption">
                Run an analysis to generate the dependency overview.
              </p>
            )}
          </section>
        )}

        {/* IMPACT ANALYSIS */}
        {activePage === "Impact Analysis" && (
          <section className="page-panel">
            <div className="eyebrow">CHANGE ASSESSMENT</div>
            <h1>Impact Analysis</h1>

            {result ? (
              <div className="impact-summary">
                <div>
                  <span>Changed files</span>
                  <strong>
                    {(result.changedFiles || []).join(", ")}
                  </strong>
                </div>
                <div>
                  <span>Risk score</span>
                  <strong>{riskScore}/100</strong>
                </div>
                <div>
                  <span>Risk level</span>
                  <strong>{result.riskLevel}</strong>
                </div>
                <div>
                  <span>Impacted files</span>
                  <strong>{impactedCount}</strong>
                </div>
                <div>
                  <span>Impacted file list</span>
                  <strong>
                    {(result.impactedFiles || []).join(", ") || "None"}
                  </strong>
                </div>
              </div>
            ) : (
              <p className="graph-caption">
                No analysis results yet. Run an analysis from the
                Overview page.
              </p>
            )}
          </section>
        )}

        {/* ANALYSIS HISTORY */}
        {activePage === "Analysis History" && (
          <section className="page-panel">
            <div className="eyebrow">PAST SCANS</div>
            <h1>Analysis History</h1>
            <p>Review your recent analysis activity.</p>

            {history.length === 0 ? (
              <div className="empty-state">
                No analyses have been run in this session yet.
              </div>
            ) : (
              <div className="history-table">
                {history.map((item, index) => (
                  <div
                    className="history-row"
                    key={`${item.date}-${index}`}
                  >
                    <div>
                      <strong>{item.file}</strong>
                      <span>{item.date}</span>
                    </div>
                    <span className="history-risk">
                      Risk: {item.risk}/100
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* FOOTER */}
        <footer className="main-footer">
          <span>ChangeLens Intelligence Platform</span>
          <span>Code change visibility, before deployment.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
