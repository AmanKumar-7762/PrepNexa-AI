
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Resume.css";

function Resume() {
  const [file, setFile] = useState(null);
  const [analyzed, setAnalyzed] = useState(false);
  const [error, setError] = useState("");

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const validExtension = /\.(pdf|doc|docx)$/i.test(selectedFile.name);

    if (!allowedTypes.includes(selectedFile.type) && !validExtension) {
      setError("Please upload a PDF, DOC or DOCX file.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10 MB.");
      return;
    }

    setFile(selectedFile);
    setAnalyzed(false);
    setError("");
  };

  const handleAnalyze = () => {
    if (!file) {
      setError("Please upload your resume first.");
      return;
    }

    // Frontend demo only. Real AI analysis will be connected later.
    setAnalyzed(true);
    setError("");
  };

  const removeFile = () => {
    setFile(null);
    setAnalyzed(false);
    setError("");
  };

  const formatSize = (bytes) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="resume-page">

      {/* Sidebar */}
      <aside className="resume-sidebar">
        <Link to="/dashboard" className="resume-brand">
          <span className="resume-brand-icon">P</span>
          PrepNexa <span>AI</span>
        </Link>

        <p className="resume-menu-label">MENU</p>

        <nav className="resume-nav">
          <Link to="/dashboard">▦ Dashboard</Link>
          <Link to="/interviews">▤ My Interviews</Link>
          <Link to="/interview-setup">＋ Start Interview</Link>
          <Link to="/resume-analysis" className="active">
            ▧ Resume Analysis
          </Link>
          <Link to="/performance">▥ Performance</Link>
          
        </nav>

        <div className="resume-sidebar-bottom">
          <Link to="/profile">♙ My Profile</Link>
          <Link to="/settings">⚙ Settings</Link>
          <Link to="/login">↪ Logout</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="resume-main">

        <header className="resume-header">
          <div>
            <h1>Resume Analysis</h1>
            <p>
              Improve your resume and get ready for your dream job.
            </p>
          </div>

          <div className="resume-header-badge">
            <span>✦</span> AI Resume Assistant
          </div>
        </header>

        {/* Intro Banner */}
        <section className="resume-hero">
          <div className="resume-hero-content">
            <span className="resume-hero-tag">SMART RESUME REVIEW</span>
            <h2>Make Your Resume Stand Out</h2>
            <p>
              Upload your resume to review its structure, skills,
              projects and job readiness.
            </p>
          </div>

          <div className="resume-hero-icon">📄</div>
        </section>

        {/* Upload Section */}
        <section className="resume-upload-section">
          <div className="resume-section-heading">
            <div>
              <h2>Upload Your Resume</h2>
              <p>Choose your latest resume to get started.</p>
            </div>
          </div>

          <div className="resume-upload-box">
            <input
              type="file"
              id="resume-file"
              accept=".pdf,.doc,.docx"
              hidden
              onChange={(e) => handleFile(e.target.files[0])}
            />

            {!file ? (
              <label
                htmlFor="resume-file"
                className="resume-upload-label"
              >
                <div className="resume-upload-icon">↑</div>
                <h3>Drag and drop your resume here</h3>
                <p>or click below to browse files</p>
                <span className="resume-browse-btn">
                  Browse Files
                </span>
                <small>Supported formats: PDF, DOC, DOCX · Max 10 MB</small>
              </label>
            ) : (
              <div className="resume-selected-file">
                <div className="resume-file-icon">PDF</div>

                <div className="resume-file-details">
                  <h3>{file.name}</h3>
                  <p>{formatSize(file.size)} · Ready to analyze</p>
                </div>

                <button
                  className="resume-remove-btn"
                  onClick={removeFile}
                  type="button"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {error && <p className="resume-error">{error}</p>}

          <button
            className="resume-analyze-btn"
            onClick={handleAnalyze}
            disabled={!file}
          >
            ✦ Analyze Resume
          </button>

          <p className="resume-privacy-note">
            🔒 Your resume is only selected in this browser demo.
            It is not uploaded to a server.
          </p>
        </section>

        {/* What We Analyze */}
        <section className="resume-analysis-info">
          <div className="resume-section-heading">
            <div>
              <h2>What We Review</h2>
              <p>Important areas of your resume.</p>
            </div>
          </div>

          <div className="resume-review-grid">
            <div className="resume-review-card">
              <span className="review-icon blue">▤</span>
              <h3>Resume Structure</h3>
              <p>Layout, formatting and section organization.</p>
            </div>

            <div className="resume-review-card">
              <span className="review-icon purple">✦</span>
              <h3>Technical Skills</h3>
              <p>Programming languages, tools and technologies.</p>
            </div>

            <div className="resume-review-card">
              <span className="review-icon green">⌘</span>
              <h3>Projects</h3>
              <p>Project descriptions and practical experience.</p>
            </div>

            <div className="resume-review-card">
              <span className="review-icon orange">◎</span>
              <h3>Job Readiness</h3>
              <p>How clearly your resume presents your profile.</p>
            </div>
          </div>
        </section>

        {/* Demo Analysis Result */}
        {analyzed && (
          <section className="resume-result-section">
            <div className="resume-result-heading">
              <div>
                <span className="resume-result-label">DEMO PREVIEW</span>
                <h2>Resume Analysis Report</h2>
                <p>
                  This is a sample report layout, not an actual analysis
                  of your uploaded file.
                </p>
              </div>

              <span className="resume-demo-badge">Sample Data</span>
            </div>

            <div className="resume-score-card">
              <div className="resume-score-circle">
                <strong>78</strong>
                <span>/ 100</span>
              </div>

              <div>
                <h3>Sample Resume Score</h3>
                <p>
                  Your actual score will appear here after AI integration.
                </p>
              </div>
            </div>

            <div className="resume-result-grid">
              {[
                ["Resume Structure", "Good", 85],
                ["Technical Skills", "Good", 80],
                ["Projects", "Needs Review", 70],
                ["Job Readiness", "Good", 76],
              ].map(([name, status, score]) => (
                <div className="resume-result-item" key={name}>
                  <div className="resume-result-item-top">
                    <strong>{name}</strong>
                    <span>{status}</span>
                  </div>

                  <div className="resume-result-track">
                    <div style={{ width: `${score}%` }} />
                  </div>
                  <small>{score}% · Sample</small>
                </div>
              ))}
            </div>

            <div className="resume-suggestions">
              <h3>Improvement Suggestions</h3>
              <ul>
                <li>Add measurable results to your project descriptions.</li>
                <li>Highlight relevant technical skills for your target role.</li>
                <li>Keep formatting consistent throughout your resume.</li>
                <li>Include links to your GitHub and portfolio projects.</li>
              </ul>
            </div>
          </section>
        )}

      </main>
    </div>
  );
}

export default Resume;
