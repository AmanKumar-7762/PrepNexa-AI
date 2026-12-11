import { Link } from "react-router-dom";
import {
  Plus,
  Info,
  ClipboardList,
  Target,
  Trophy,
  Clock,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import "./Performance.css";

const skillScores = [
  { name: "Technical Knowledge", score: 82 },
  { name: "Communication", score: 76 },
  { name: "Problem Solving", score: 68 },
  { name: "Confidence", score: 85 },
];

const interviewHistory = [
  {
    role: "Frontend Developer",
    date: "Demo: 05 Dec 2026",
    type: "Technical",
    score: 85,
    status: "Completed",
  },
  {
    role: "Full Stack Developer",
    date: "Demo: 02 Dec 2026",
    type: "Mixed",
    score: 78,
    status: "Completed",
  },
  {
    role: "Java Developer",
    date: "Demo: 28 Nov 2026",
    type: "Technical",
    score: 72,
    status: "Completed",
  },
];

function Performance() {
  const overallScore = 78;

  return (
    <div className="performance-page">
      {/* Common Sidebar and Hamburger */}
      <Sidebar />

      {/* Main Content */}
      <main className="performance-main">
        <header className="performance-header">
          <div>
            <h1>Performance Report</h1>
            <p>Track your progress and improve your interview skills.</p>
          </div>

          <Link to="/interview-setup" className="performance-start-btn">
            <Plus size={16} strokeWidth={2.2} /> Start New Interview
          </Link>
        </header>

        {/* Demo Notice */}
        <div className="performance-demo-notice">
          <span>
            <Info size={18} strokeWidth={1.8} />
          </span>
          <p>
            You are viewing sample performance data. Your actual report
            will be generated after AI interview evaluation is connected.
          </p>
        </div>

        {/* Statistics */}
        <section className="performance-stats-grid">
          <div className="performance-stat-card">
            <div className="performance-stat-top">
              <span>Total Interviews</span>
              <span className="performance-stat-icon blue">
                <ClipboardList size={19} strokeWidth={1.8} />
              </span>
            </div>
            <h2>12</h2>
            <p>Sample completed interviews</p>
          </div>

          <div className="performance-stat-card">
            <div className="performance-stat-top">
              <span>Average Score</span>
              <span className="performance-stat-icon purple">
                <Target size={19} strokeWidth={1.8} />
              </span>
            </div>
            <h2>78%</h2>
            <p>Sample average performance</p>
          </div>

          <div className="performance-stat-card">
            <div className="performance-stat-top">
              <span>Best Score</span>
              <span className="performance-stat-icon green">
                <Trophy size={19} strokeWidth={1.8} />
              </span>
            </div>
            <h2>92%</h2>
            <p>Sample highest interview score</p>
          </div>

          <div className="performance-stat-card">
            <div className="performance-stat-top">
              <span>Practice Hours</span>
              <span className="performance-stat-icon orange">
                <Clock size={19} strokeWidth={1.8} />
              </span>
            </div>
            <h2>18.5</h2>
            <p>Sample practice time</p>
          </div>
        </section>

        {/* Overall Performance */}
        <section className="performance-overview-card">
          <div className="performance-section-heading">
            <div>
              <h2>Overall Performance</h2>
              <p>Your sample interview performance summary.</p>
            </div>
            <span className="performance-period">All Time</span>
          </div>

          <div className="performance-overview-content">
            <div className="performance-score-visual">
              <div
                className="performance-score-ring"
                style={{
                  background: `conic-gradient(#2563eb ${overallScore * 3.6}deg, #e8edf5 0deg)`,
                }}
              >
                <div className="performance-score-inner">
                  <strong>{overallScore}</strong>
                  <span>out of 100</span>
                </div>
              </div>
              <span className="performance-score-caption">
                Sample Overall Score
              </span>
            </div>

            <div className="performance-overview-text">
              <span className="performance-level">GOOD PERFORMANCE</span>
              <h3>Keep improving your interview skills!</h3>
              <p>
                Your sample score indicates a good foundation. Focus on
                problem-solving and communication to improve further.
              </p>

              <div className="performance-mini-stats">
                <div>
                  <strong>4</strong>
                  <span>Skills reviewed</span>
                </div>
                <div>
                  <strong>3</strong>
                  <span>Sample reports</span>
                </div>
                <div>
                  <strong>78%</strong>
                  <span>Average score</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skill Analysis */}
        <section className="performance-skills-card">
          <div className="performance-section-heading">
            <div>
              <h2>Skill-wise Analysis</h2>
              <p>Sample breakdown of your interview skills.</p>
            </div>
          </div>

          <div className="performance-skills-list">
            {skillScores.map((skill) => (
              <div className="performance-skill-row" key={skill.name}>
                <div className="performance-skill-info">
                  <strong>{skill.name}</strong>
                  <span>{skill.score}%</span>
                </div>

                <div className="performance-skill-track">
                  <div
                    className="performance-skill-fill"
                    style={{ width: `${skill.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Strengths and Improvements */}
        <section className="performance-feedback-grid">
          <div className="performance-feedback-card">
            <div className="performance-feedback-title">
              <span className="feedback-icon strength-icon">
                <CheckCircle2 size={19} strokeWidth={1.8} />
              </span>
              <h2>Your Strengths</h2>
            </div>

            <ul>
              <li>Good technical knowledge foundation.</li>
              <li>Strong confidence while answering.</li>
              <li>Clear understanding of core concepts.</li>
              <li>Good approach to explaining solutions.</li>
            </ul>
          </div>

          <div className="performance-feedback-card">
            <div className="performance-feedback-title">
              <span className="feedback-icon improve-icon">
                <TrendingUp size={19} strokeWidth={1.8} />
              </span>
              <h2>Areas to Improve</h2>
            </div>

            <ul>
              <li>Practice more problem-solving questions.</li>
              <li>Improve answer structure and clarity.</li>
              <li>Use examples to explain technical concepts.</li>
              <li>Practice time management during interviews.</li>
            </ul>
          </div>
        </section>

        {/* Interview History */}
        <section className="performance-history-card">
          <div className="performance-section-heading">
            <div>
              <h2>Recent Interview Reports</h2>
              <p>Your sample interview history.</p>
            </div>

            <Link to="/interviews" className="performance-view-all">
              View All
            </Link>
          </div>

          <div className="performance-table-wrapper">
            <table className="performance-table">
              <thead>
                <tr>
                  <th>Interview Role</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Score</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {interviewHistory.map((item) => (
                  <tr key={`${item.role}-${item.date}`}>
                    <td className="performance-role-cell">{item.role}</td>
                    <td>{item.date}</td>
                    <td>{item.type}</td>
                    <td>
                      <strong className="performance-table-score">
                        {item.score}%
                      </strong>
                    </td>
                    <td>
                      <span className="performance-completed">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Final CTA */}
        <section className="performance-cta">
          <div>
            <h2>Ready to improve your score?</h2>
            <p>Practice regularly and track your progress with PrepNexa AI.</p>
          </div>

          <Link to="/interview-setup">
            Practice Now <ArrowRight size={15} strokeWidth={2} />
          </Link>
        </section>
      </main>
    </div>
  );
}

export default Performance;
