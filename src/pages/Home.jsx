
import { useState } from "react";
import "./Home.css";

const roles = [
  ["Frontend Developer", "HTML, CSS, JavaScript, React", "💻"],
  ["Backend Developer", "APIs, Node.js, databases", "⚙️"],
  ["Full Stack Developer", "Frontend and backend", "🌐"],
  ["Java Developer", "Java, OOP and projects", "☕"],
  ["Python Developer", "Python and problem solving", "🐍"],
  ["Data Analyst", "SQL, data and insights", "📊"],
  ["HR / Non-Technical", "Behavioral and HR questions", "🤝"],
  ["Other Role", "Choose your own job title", "＋"],
];

function Home() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("prepnexa-theme") === "dark"
  );

  const [resume, setResume] = useState(null);
  const [selectedRole, setSelectedRole] = useState("Frontend Developer");
  const [level, setLevel] = useState("Beginner");
  const [interviewType, setInterviewType] = useState("Technical");
  const [language, setLanguage] = useState("English");
  const [duration, setDuration] = useState("20 minutes");
  const [questions, setQuestions] = useState("10");

  const changeTheme = () => {
    const nextTheme = !darkMode;
    setDarkMode(nextTheme);
    localStorage.setItem("prepnexa-theme", nextTheme ? "dark" : "light");
  };

  const handleResume = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select a PDF or DOCX file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Resume size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setResume(file);
  };

  const startPreparation = () => {
    if (!resume) {
      alert("Please upload your resume first.");
      document.getElementById("resume-upload")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }

    alert(
      `Your setup is ready!\nRole: ${selectedRole}\nLevel: ${level}\nType: ${interviewType}\nLanguage: ${language}\nDuration: ${duration}\nQuestions: ${questions}\n\nActual AI interview will be enabled after backend integration.`
    );
  };

  return (
    <div className={`homepage ${darkMode ? "dark-mode" : ""}`}>

      {/* 1. NAVBAR */}
      <header className="navbar">
        <a className="brand" href="#home">
          PrepNexa <span>AI</span>
        </a>

        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#job-roles">Choose Your Job Role</a>
          <a href="#how-it-works">How It Works</a>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={changeTheme}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <a href="/login" className="login-btn">
            Login
          </a>

          <a href="/register" className="register-btn">
            Sign Up
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <h1>
            Practice Smarter.
            <br />
            <span>Perform Better.</span> Get Hired.
          </h1>

          <h2>
            Your Personal AI-Powered Interview Preparation
            &amp; Candidate Assessment Platform.
          </h2>

          <p>
            Realistic mock interviews tailored to your CV and target job role,
            with honest scores and instant feedback after every answer.
          </p>

          <div className="hero-buttons">
            <a href="#interview-setup" className="btn-primary">
              ▶ Start Mock Interview
            </a>

            <a href="#features" className="btn-outline">
              Explore Features
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>AI</strong>
              <span>Powered Practice</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Practice Anytime</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Personalized Journey</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LARGE CV UPLOAD CTA */}
      <section className="cv-section section" id="resume-upload">
        <div className="cv-card">
          <span className="eyebrow">AI RESUME ANALYSIS</span>

          <h2>Start with Your Resume</h2>
          <h3>Upload your CV. Get interview-ready.</h3>

          <p>
            Upload your resume to prepare for personalized interview
            questions based on your skills, projects and target job role.
          </p>

          <label className="upload-box">
            <span className="upload-icon">📄</span>

            <strong>
              {resume ? resume.name : "Drag & Drop Your Resume Here"}
            </strong>

            <span>Choose PDF or DOCX file · Maximum 5 MB</span>
            <span className="choose-file">Browse Files</span>

            <input
              type="file"
              accept=".pdf,.docx"
              onChange={handleResume}
            />
          </label>

          <button
            className="btn-primary"
            onClick={() => {
              if (!resume) {
                alert("Please select your resume first.");
                return;
              }

              document.getElementById("job-roles")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Upload CV &amp; Start Preparation →
          </button>

          <small className="muted">
            Your file is selected locally in this frontend prototype.
          </small>
        </div>
      </section>

      {/* 4. WHY CHOOSE PREPNEXA AI */}
      <section className="section" id="features">
        <div className="section-heading">
          <h2>Why Choose PrepNexa AI?</h2>
          <p>
            Everything you need to prepare confidently for your next interview.
          </p>
        </div>

        <div className="feature-grid">
          {[
            ["🤖", "AI-Powered Interviews", "Practice with questions designed around your selected job role."],
            ["🎯", "Personalized Preparation", "Prepare according to your skills, experience and career goals."],
            ["📄", "Resume-Based Practice", "Use your CV as the foundation for personalized preparation."],
            ["📊", "Honest Performance Scores", "Understand your performance with structured assessment."],
            ["💡", "Instant Feedback", "Discover strengths and areas where you can improve."],
            ["🚀", "Build Confidence", "Practice regularly and become interview-ready."],
          ].map((item) => (
            <article className="feature-card" key={item[1]}>
              <div className="feature-icon">{item[0]}</div>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. CHOOSE YOUR JOB ROLE */}
      <section className="section role-section" id="job-roles">
        <div className="section-heading">
          <h2>Choose Your Job Role</h2>
          <p>Select the role you want to prepare for.</p>
        </div>

        <div className="role-grid">
          {roles.map((role) => (
            <button
              key={role[0]}
              className={`role-card ${selectedRole === role[0] ? "selected" : ""}`}
              onClick={() => setSelectedRole(role[0])}
            >
              <span className="role-icon">{role[2]}</span>
              <strong>{role[0]}</strong>
              <small>{role[1]}</small>

              {selectedRole === role[0] && (
                <span className="selected-label">✓ Selected</span>
              )}
            </button>
          ))}
        </div>

        <p className="selection-note">
          Selected role: <strong>{selectedRole}</strong>
        </p>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="section" id="how-it-works">
        <div className="section-heading">
          <h2>How It Works</h2>
          <p>Four simple steps to improve your interview performance.</p>
        </div>

        <div className="steps-grid">
          {[
            ["01", "Upload Your Resume", "Add your CV and share your professional profile."],
            ["02", "Choose Your Job Role", "Select your target role and experience level."],
            ["03", "Start Mock Interview", "Answer questions and practice your interview skills."],
            ["04", "Review Your Report", "Understand your score and work on your improvements."],
          ].map((step) => (
            <article className="step-card" key={step[0]}>
              <span className="step-number">{step[0]}</span>
              <h3>{step[1]}</h3>
              <p>{step[2]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 7. AI MOCK INTERVIEW SETUP */}
      <section className="section setup-section" id="interview-setup">
        <div className="section-heading">
          <h2>AI Mock Interview Setup</h2>
          <p>Customize your practice session before you begin.</p>
        </div>

        <div className="setup-layout">
          <div className="setup-card">
            <h3>Configure Your Interview</h3>

            <label>Selected Job Role</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              {roles.map((role) => (
                <option key={role[0]} value={role[0]}>
                  {role[0]}
                </option>
              ))}
            </select>

            <label>Experience Level</label>
            <div className="option-row">
              {["Beginner", "Intermediate", "Advanced"].map((item) => (
                <button
                  key={item}
                  className={`option-btn ${level === item ? "active" : ""}`}
                  onClick={() => setLevel(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <label>Interview Type</label>
            <div className="option-row">
              {["Technical", "Coding", "HR", "Mixed"].map((item) => (
                <button
                  key={item}
                  className={`option-btn ${interviewType === item ? "active" : ""}`}
                  onClick={() => setInterviewType(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <label>Interview Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Hinglish</option>
            </select>

            <label>Interview Duration</label>
            <div className="option-row">
              {["10 minutes", "20 minutes", "30 minutes", "45 minutes"].map((item) => (
                <button
                  key={item}
                  className={`option-btn ${duration === item ? "active" : ""}`}
                  onClick={() => setDuration(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <label>Questions per Interview</label>
            <select
              value={questions}
              onChange={(e) => setQuestions(e.target.value)}
            >
              {["5", "10", "15", "20", "30"].map((item) => (
                <option key={item} value={item}>
                  {item} Questions
                </option>
              ))}
            </select>

            <button
              className="btn-primary setup-start"
              onClick={startPreparation}
            >
              Review My Setup →
            </button>
          </div>

          <aside className="session-card">
            <h3>Your Session</h3>
            <div className="session-avatar">AI</div>

            <h2>{selectedRole}</h2>
            <p>{interviewType} Interview · {level} Level</p>

            <div className="session-detail">
              <span>Language</span>
              <strong>{language}</strong>
            </div>

            <div className="session-detail">
              <span>Duration</span>
              <strong>{duration}</strong>
            </div>

            <div className="session-detail">
              <span>Questions</span>
              <strong>{questions}</strong>
            </div>

            <div className="session-detail">
              <span>Resume</span>
              <strong>{resume ? "Added" : "Not added"}</strong>
            </div>

            <p className="muted">
              AI question generation will be connected through the backend.
            </p>
          </aside>
        </div>
      </section>

      {/* 8. AI PERFORMANCE REPORT */}
      <section className="section report-section" id="performance-report">
        <div className="section-heading">
          <h2>AI Performance Report</h2>
          <p>
            Understand your strengths and discover where you can improve.
          </p>
        </div>

        <div className="report-grid">
          <article className="report-card score-card">
            <span>Sample Performance Score</span>
            <strong>85<span>/100</span></strong>
            <small>Illustrative sample score</small>
          </article>

          {[
            ["🎯", "Technical Knowledge", "Strong understanding of core concepts."],
            ["💬", "Communication", "Improve clarity and answer structure."],
            ["🧠", "Problem Solving", "Practice more real-world problems."],
            ["📈", "Improvement Plan", "Follow personalized practice recommendations."],
          ].map((item) => (
            <article className="report-card" key={item[1]}>
              <span className="report-icon">{item[0]}</span>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </article>
          ))}
        </div>

        <p className="muted report-note">
          This is a sample report layout. Actual scores will be generated
          after AI evaluation is integrated.
        </p>
      </section>

      {/* 9. FAQ COMPLETELY REMOVED */}

      {/* 10. FINAL CTA */}
      <section className="final-cta">
        <h2>Ready to Ace Your Next Interview?</h2>
        <p>Practice smarter. Perform better. Get hired.</p>
        <a href="#interview-setup" className="btn-primary">
          Start Your Preparation →
        </a>
      </section>

      {/* 11. FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-about">
            <a href="#home" className="brand">
              PrepNexa <span>AI</span>
            </a>

            <p>
              Your personal AI-powered interview preparation and candidate
              assessment platform. Build confidence, improve your skills
              and prepare for your dream career.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="#features">Features</a>
            <a href="#job-roles">Choose Your Job Role</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <div>
            <h3>Explore</h3>
            <a href="#resume-upload">Resume Analysis</a>
            <a href="#interview-setup">AI Mock Interview</a>
            <a href="#performance-report">Performance Report</a>
          </div>

          <div>
            <h3>Legal</h3>
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms &amp; Conditions</a>
          </div>
        </div>

        <div className="footer-bottom" id="footer">
          © 2026 PrepNexa AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;
