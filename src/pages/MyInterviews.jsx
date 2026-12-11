import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  ClipboardList,
  CheckCircle2,
  Clock,
  Star,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import "./MyInterviews.css";

const interviewData = [
  {
    id: 1,
    role: "Frontend Developer",
    type: "Technical",
    date: "30 Nov 2026",
    duration: "25 min",
    score: 85,
    status: "Completed",
  },
  {
    id: 2,
    role: "Full Stack Developer",
    type: "Technical",
    date: "28 Nov 2026",
    duration: "30 min",
    score: 78,
    status: "Completed",
  },
  {
    id: 3,
    role: "Python Developer",
    type: "HR + Technical",
    date: "26 Nov 2026",
    duration: "20 min",
    score: null,
    status: "In Progress",
  },
  {
    id: 4,
    role: "Java Developer",
    type: "Technical",
    date: "24 Nov 2026",
    duration: "35 min",
    score: 92,
    status: "Completed",
  },
];

function MyInterviews() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredInterviews = interviewData.filter((interview) => {
    const matchesFilter =
      filter === "All" || interview.status === filter;

    const matchesSearch = interview.role
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const completed = interviewData.filter(
    (item) => item.status === "Completed"
  ).length;

  const inProgress = interviewData.filter(
    (item) => item.status === "In Progress"
  ).length;

  const averageScore = Math.round(
    interviewData
      .filter((item) => item.score !== null)
      .reduce((sum, item) => sum + item.score, 0) / completed
  );

  return (
    <div className="my-interviews-page">
      {/* Common Sidebar and Hamburger */}
      <Sidebar />

      <main className="interviews-main">
        <header className="interviews-header">
          <div>
            <h1>My Interviews</h1>
            <p>Track your interview practice and progress.</p>
          </div>

          <button
            className="new-interview-btn"
            onClick={() => navigate("/interview-setup")}
          >
            <Plus size={18} strokeWidth={2.2} /> Start New Interview
          </button>
        </header>

        <section className="interview-stats">
          <div className="interview-stat-card">
            <div className="stat-icon blue">
              <ClipboardList size={22} strokeWidth={1.8} />
            </div>
            <div>
              <p>Total Interviews</p>
              <h2>{interviewData.length}</h2>
            </div>
          </div>

          <div className="interview-stat-card">
            <div className="stat-icon green">
              <CheckCircle2 size={22} strokeWidth={1.8} />
            </div>
            <div>
              <p>Completed</p>
              <h2>{completed}</h2>
            </div>
          </div>

          <div className="interview-stat-card">
            <div className="stat-icon orange">
              <Clock size={22} strokeWidth={1.8} />
            </div>
            <div>
              <p>In Progress</p>
              <h2>{inProgress}</h2>
            </div>
          </div>

          <div className="interview-stat-card">
            <div className="stat-icon purple">
              <Star size={22} strokeWidth={1.8} />
            </div>
            <div>
              <p>Average Score</p>
              <h2>{averageScore}%</h2>
            </div>
          </div>
        </section>

        <section className="interview-history">
          <div className="history-heading">
            <div>
              <h2>Interview History</h2>
              <p>View and manage your practice sessions.</p>
            </div>
          </div>

          <div className="interview-controls">
            <input
              type="text"
              placeholder="Search by job role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="filter-buttons">
              {["All", "Completed", "In Progress"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "selected" : ""}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="interview-list">
            {filteredInterviews.length > 0 ? (
              filteredInterviews.map((interview) => (
                <div className="interview-card" key={interview.id}>
                  <div className="interview-card-left">
                    <div className="role-icon">
                      <Briefcase size={21} strokeWidth={1.8} />
                    </div>

                    <div>
                      <h3>{interview.role}</h3>
                      <p>
                        {interview.type} &nbsp; • &nbsp;
                        {interview.date}
                      </p>
                      <span className="duration">
                        Duration: {interview.duration}
                      </span>
                    </div>
                  </div>

                  <div className="interview-card-right">
                    {interview.score !== null && (
                      <div className="interview-score">
                        <strong>{interview.score}%</strong>
                        <span>Score</span>
                      </div>
                    )}

                    <span
                      className={`interview-status ${
                        interview.status === "Completed"
                          ? "completed"
                          : "progress"
                      }`}
                    >
                      {interview.status}
                    </span>

                    <button
                      className="view-interview-btn"
                      onClick={() =>
                        navigate(
                          interview.status === "Completed"
                            ? "/performance"
                            : "/interview"
                        )
                      }
                    >
                      {interview.status === "Completed"
                        ? "View Report"
                        : "Continue"}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-interviews">
                <h3>No interviews found</h3>
                <p>Try another search or filter.</p>
              </div>
            )}
          </div>
        </section>

        <section className="interview-cta">
          <div>
            <h2>Ready for your next interview?</h2>
            <p>Practice more and improve your interview performance.</p>
          </div>

          <button onClick={() => navigate("/interview-setup")}>
            Start Practicing <ArrowRight size={16} strokeWidth={2} />
          </button>
        </section>
      </main>
    </div>
  );
}

export default MyInterviews;
