import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  Plus,
  ClipboardList,
  Target,
  Clock,
  Trophy,
  Mic,
  FileText,
  BarChart3,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [resumeName, setResumeName] = useState("");

  const interviewHistory = [
    {
      role: "Frontend Developer",
      date: "28 Nov 2026",
      score: 85,
      status: "Completed",
    },
    {
      role: "React Developer",
      date: "25 Nov 2026",
      score: 78,
      status: "Completed",
    },
    {
      role: "Java Developer",
      date: "22 Nov 2026",
      score: 0,
      status: "Pending",
    },
  ];

  const handleNavigation = (path) => {
    setShowProfileMenu(false);
    navigate(path);
  };

  const handleResumeUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedExtensions = /\.(pdf|doc|docx)$/i;

    if (!allowedExtensions.test(file.name)) {
      alert("Please upload a PDF, DOC or DOCX file.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10 MB.");
      event.target.value = "";
      return;
    }

    setResumeName(file.name);
  };

  const handleLogout = () => {
    setShowProfileMenu(false);
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">
      {/* Common Sidebar and Hamburger */}
      <Sidebar />

      {/* Main area */}
      <main className="dashboard-main">

        {/* Top Navbar */}
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <div>
              <p className="breadcrumb">Pages / Dashboard</p>
              <h2>Dashboard</h2>
            </div>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="notification-btn"
              aria-label="Notifications"
            >
              <Bell size={18} strokeWidth={1.8} />
              <span className="notification-dot" />
            </button>

            {/* Profile dropdown */}
            <div className="profile-container">
              <button
                type="button"
                className="topbar-profile"
                onClick={() => setShowProfileMenu((prev) => !prev)}
                aria-expanded={showProfileMenu}
              >
                <div className="profile-avatar">AK</div>

                <div className="profile-details">
                  <strong>Aman Kumar</strong>
                  <span>Candidate</span>
                </div>

                <span className="profile-arrow">
                  <ChevronDown size={16} strokeWidth={2} />
                </span>
              </button>

              {showProfileMenu && (
                <div className="profile-dropdown">
                  <button
                    type="button"
                    onClick={() => handleNavigation("/profile")}
                  >
                    My Profile
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigation("/settings")}
                  >
                    Settings
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="dashboard-content">

          {/* Welcome */}
          <section className="welcome-section">
            <div>
              <p className="welcome-label">
                YOUR PERSONAL INTERVIEW SPACE
              </p>

              <h1>Welcome back, Aman! 👋</h1>

              <p>
                Ready to improve your skills and get one step closer to
                your dream job?
              </p>
            </div>

            <button
              type="button"
              className="primary-action-btn"
              onClick={() => navigate("/interview-setup")}
            >
              <Plus size={18} strokeWidth={2.2} /> Start New Interview
            </button>
          </section>

          {/* Statistics */}
          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon blue-icon">
                  <ClipboardList size={20} strokeWidth={1.8} />
                </div>
                <span className="stat-trend">+2 this week</span>
              </div>

              <p>Total Interviews</p>
              <h2>12</h2>

              <span className="stat-description">
                Practice sessions completed
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon purple-icon">
                  <Target size={20} strokeWidth={1.8} />
                </div>
                <span className="stat-trend">+5.4%</span>
              </div>

              <p>Average Score</p>

              <h2>
                82<span className="stat-unit">/100</span>
              </h2>

              <span className="stat-description">
                Your overall performance
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon orange-icon">
                  <Clock size={20} strokeWidth={1.8} />
                </div>
                <span className="stat-trend">This month</span>
              </div>

              <p>Practice Time</p>

              <h2>
                8.5<span className="stat-unit"> hrs</span>
              </h2>

              <span className="stat-description">
                Time spent practicing
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon green-icon">
                  <Trophy size={20} strokeWidth={1.8} />
                </div>
                <span className="stat-trend">Good progress</span>
              </div>

              <p>Best Interview Score</p>

              <h2>
                92<span className="stat-unit">/100</span>
              </h2>

              <span className="stat-description">
                Your personal best
              </span>
            </div>
          </section>

          {/* Main Grid */}
          <section className="dashboard-main-grid">

            {/* Quick Actions */}
            <div className="dashboard-panel quick-action-panel">
              <div className="panel-heading">
                <div>
                  <h3>Quick Actions</h3>
                  <p>Continue your preparation</p>
                </div>
              </div>

              <div className="quick-action-list">
                <button
                  type="button"
                  className="quick-action-item"
                  onClick={() => navigate("/interview-setup")}
                >
                  <div className="quick-action-icon action-blue">
                    <Mic size={20} strokeWidth={1.8} />
                  </div>

                  <div>
                    <strong>Start Mock Interview</strong>
                    <span>Practice with your AI interviewer</span>
                  </div>

                  <span className="action-arrow">
                    <ArrowRight size={18} strokeWidth={1.8} />
                  </span>
                </button>

                <label className="quick-action-item upload-action">
                  <div className="quick-action-icon action-purple">
                    <FileText size={20} strokeWidth={1.8} />
                  </div>

                  <div>
                    <strong>Upload Your Resume</strong>
                    <span>
                      {resumeName || "Upload your latest CV"}
                    </span>
                  </div>

                  <span className="action-arrow">
                    <ArrowRight size={18} strokeWidth={1.8} />
                  </span>

                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeUpload}
                    hidden
                  />
                </label>

                <button
                  type="button"
                  className="quick-action-item"
                  onClick={() => navigate("/performance")}
                >
                  <div className="quick-action-icon action-green">
                    <BarChart3 size={20} strokeWidth={1.8} />
                  </div>

                  <div>
                    <strong>View Performance</strong>
                    <span>Check your interview results</span>
                  </div>

                  <span className="action-arrow">
                    <ArrowRight size={18} strokeWidth={1.8} />
                  </span>
                </button>
              </div>
            </div>

            {/* Performance Overview */}
            <div className="dashboard-panel performance-panel">
              <div className="panel-heading">
                <div>
                  <h3>Performance Overview</h3>
                  <p>Your interview readiness</p>
                </div>

                <span className="overview-badge">
                  This month
                </span>
              </div>

              <div className="performance-score">
                <div className="score-circle">
                  <div>
                    <strong>82%</strong>
                    <span>Overall</span>
                  </div>
                </div>
              </div>

              <div className="skill-progress-list">
                <div className="skill-row">
                  <div>
                    <span>Technical Skills</span>
                    <strong>88%</strong>
                  </div>

                  <div className="progress-track">
                    <div className="progress-fill technical-fill" />
                  </div>
                </div>

                <div className="skill-row">
                  <div>
                    <span>Communication</span>
                    <strong>76%</strong>
                  </div>

                  <div className="progress-track">
                    <div className="progress-fill communication-fill" />
                  </div>
                </div>

                <div className="skill-row">
                  <div>
                    <span>Problem Solving</span>
                    <strong>82%</strong>
                  </div>

                  <div className="progress-track">
                    <div className="progress-fill problem-fill" />
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="view-report-btn"
                onClick={() => navigate("/performance")}
              >
                View Detailed Report <ArrowRight size={14} strokeWidth={2} />
              </button>
            </div>
          </section>

          {/* Recent Interviews */}
          <section className="dashboard-panel history-panel">
            <div className="panel-heading">
              <div>
                <h3>Recent Interviews</h3>
                <p>Review your previous practice sessions</p>
              </div>

              <button
                type="button"
                className="view-all-btn"
                onClick={() => navigate("/interviews")}
              >
                View All <ArrowRight size={13} strokeWidth={2} />
              </button>
            </div>

            <div className="table-wrapper">
              <table className="interview-table">
                <thead>
                  <tr>
                    <th>JOB ROLE</th>
                    <th>DATE</th>
                    <th>SCORE</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {interviewHistory.map((interview) => (
                    <tr key={interview.role}>
                      <td>
                        <div className="role-cell">
                          <div className="role-icon">
                            <Sparkles size={15} strokeWidth={1.8} />
                          </div>
                          <strong>{interview.role}</strong>
                        </div>
                      </td>

                      <td>{interview.date}</td>

                      <td>
                        {interview.score > 0
                          ? `${interview.score}/100`
                          : "—"}
                      </td>

                      <td>
                        <span
                          className={`status-badge ${
                            interview.status === "Completed"
                              ? "green"
                              : "orange"
                          }`}
                        >
                          {interview.status}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="table-action-btn"
                          onClick={() =>
                            navigate(
                              interview.status === "Completed"
                                ? "/performance"
                                : "/interview-setup"
                            )
                          }
                        >
                          {interview.status === "Completed"
                            ? "View Report"
                            : "Continue"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Bottom Section */}
          <section className="dashboard-bottom-grid">
            <div className="dashboard-panel preparation-panel">
              <div className="panel-heading">
                <div>
                  <h3>Preparation Goal</h3>
                  <p>Your weekly practice target</p>
                </div>
              </div>

              <div className="goal-info">
                <strong>3 of 5 interviews completed</strong>
                <span>60%</span>
              </div>

              <div className="goal-track">
                <div className="goal-fill" />
              </div>

              <p className="goal-message">
                Great progress! Complete 2 more interviews to reach
                your weekly goal.
              </p>
            </div>

            <div className="dashboard-panel tip-panel">
              <div className="tip-icon">
                <Sparkles size={18} strokeWidth={1.8} />
              </div>

              <span className="tip-label">
                AI PREPARATION TIP
              </span>

              <h3>Practice makes progress.</h3>

              <p>
                Give clear examples in your answers. Use the STAR method:
                Situation, Task, Action and Result.
              </p>

              <button
                type="button"
                onClick={() => navigate("/interview-setup")}
              >
                Start Practicing <ArrowRight size={14} strokeWidth={2} />
              </button>
            </div>
          </section>

          {/* Footer */}
          <footer className="dashboard-footer">
            © 2026 PrepNexa AI. Practice Smarter. Perform Better. Get Hired.
          </footer>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;