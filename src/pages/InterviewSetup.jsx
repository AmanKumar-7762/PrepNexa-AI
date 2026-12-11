
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./InterviewSetup.css";

function InterviewSetup() {
  const navigate = useNavigate();

  const [role, setRole] = useState("Frontend Developer");
  const [experience, setExperience] = useState("Fresher");
  const [difficulty, setDifficulty] = useState("Medium");
  const [interviewType, setInterviewType] = useState("Technical");
  const [questionCount, setQuestionCount] = useState("10");

  const handleStart = (e) => {
    e.preventDefault();

    navigate("/interview", {
      state: {
        role,
        experience,
        difficulty,
        interviewType,
        questionCount: Number(questionCount),
      },
    });
  };

  return (
    <div className="setup-page">
      <aside className="setup-sidebar">
        <Link to="/dashboard" className="setup-brand">
          <span className="setup-brand-icon">P</span>
          PrepNexa <span>AI</span>
        </Link>

        

        <nav className="setup-nav">
          <Link to="/dashboard">▦ Dashboard</Link>
          <Link to="/interviews">▤ My Interviews</Link>
          <Link to="/interview-setup" className="active">
            ＋ Start Interview
          </Link>
          <Link to="/resume-analysis">▧ Resume Analysis</Link>
          <Link to="/performance">▥ Performance</Link>
          
        </nav>

        <div className="setup-bottom">
          <Link to="/profile">♙ My Profile</Link>
          <Link to="/settings">⚙ Settings</Link>
          <Link to="/login">↪ Logout</Link>
        </div>
      </aside>

      <main className="setup-main">
        <div className="setup-header">
          <div>
            <h1>Start New Interview</h1>
            <p>
              Customize your interview and prepare yourself for success.
            </p>
          </div>
        </div>

        <div className="setup-content">
          <div className="setup-intro">
            <div className="setup-ai-icon">✦</div>
            <div>
              <h2>AI Mock Interview</h2>
              <p>
                Practice realistic interview questions based on your
                selected job role.
              </p>
            </div>
          </div>

          <form className="setup-form" onSubmit={handleStart}>
            <h2>Interview Configuration</h2>
            <p className="setup-description">
              Select your preferences to personalize your interview.
            </p>

            <div className="setup-grid">
              <div className="setup-field">
                <label>Choose Job Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Full Stack Developer</option>
                  <option>React Developer</option>
                  <option>Node.js Developer</option>
                  <option>Java Developer</option>
                  <option>Python Developer</option>
                  <option>Software Engineer</option>
                  <option>Data Analyst</option>
                  <option>Machine Learning Engineer</option>
                </select>
              </div>

              <div className="setup-field">
                <label>Experience Level</label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                >
                  <option>Fresher</option>
                  <option>0-1 Years</option>
                  <option>1-3 Years</option>
                  <option>3-5 Years</option>
                  <option>5+ Years</option>
                </select>
              </div>

              <div className="setup-field">
                <label>Difficulty Level</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>

              <div className="setup-field">
                <label>Interview Type</label>
                <select
                  value={interviewType}
                  onChange={(e) => setInterviewType(e.target.value)}
                >
                  <option>Technical</option>
                  <option>HR</option>
                  <option>HR + Technical</option>
                  <option>Behavioral</option>
                </select>
              </div>

              <div className="setup-field full-width">
                <label>Number of Questions</label>
                <select
                  value={questionCount}
                  onChange={(e) => setQuestionCount(e.target.value)}
                >
                  <option value="5">5 Questions</option>
                  <option value="10">10 Questions</option>
                  <option value="15">15 Questions</option>
                  <option value="20">20 Questions</option>
                </select>
              </div>
            </div>

            <div className="setup-note">
              <span>✦</span>
              <p>
                Your interview will be customized according to your
                selected job role and experience.
              </p>
            </div>

            <button type="submit" className="setup-start-btn">
              Start Interview <span>→</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default InterviewSetup;
