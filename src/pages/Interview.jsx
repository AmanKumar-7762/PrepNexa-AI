
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Interview.css";

const questionBank = [
  {
    category: "Introduction",
    question: "Tell me about yourself and your technical background.",
  },
  {
    category: "Technical",
    question: "What is the difference between HTML, CSS and JavaScript?",
  },
  {
    category: "Technical",
    question: "Explain the difference between let, const and var in JavaScript.",
  },
  {
    category: "Technical",
    question: "What is React and why do developers use it?",
  },
  {
    category: "Technical",
    question: "What are React components and props?",
  },
  {
    category: "Technical",
    question: "Explain the difference between frontend and backend development.",
  },
  {
    category: "Technical",
    question: "What is an API and how does REST API work?",
  },
  {
    category: "Technical",
    question: "What is the difference between SQL and MongoDB?",
  },
  {
    category: "Project",
    question: "Explain one of your projects and the challenges you faced.",
  },
  {
    category: "HR",
    question: "Why should we hire you for this position?",
  },
  {
    category: "HR",
    question: "What are your strengths and weaknesses?",
  },
  {
    category: "HR",
    question: "Where do you see yourself in the next five years?",
  },
  {
    category: "Technical",
    question: "How do you debug and troubleshoot a programming error?",
  },
  {
    category: "Behavioral",
    question: "Describe a situation where you worked in a team.",
  },
  {
    category: "HR",
    question: "Do you have any questions for the interviewer?",
  },
  {
    category: "Technical",
    question: "What is object-oriented programming? Explain its main concepts.",
  },
  {
    category: "Technical",
    question: "What is the difference between == and === in JavaScript?",
  },
  {
    category: "Technical",
    question: "What is database normalization?",
  },
  {
    category: "Project",
    question: "How would you improve your project in the future?",
  },
  {
    category: "HR",
    question: "How do you handle pressure and tight deadlines?",
  },
];

function Interview() {
  const location = useLocation();
  const navigate = useNavigate();

  const config = location.state || {
    role: "Frontend Developer",
    experience: "Fresher",
    difficulty: "Medium",
    interviewType: "Technical",
    questionCount: 10,
  };

  const questions = questionBank.slice(
    0,
    Math.min(config.questionCount || 10, questionBank.length)
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];
  const answeredCount = Object.values(answers).filter(
    (answer) => answer.trim() !== ""
  ).length;

  const handleAnswer = (value) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: value,
    }));
  };

  const handleFinish = () => {
    setFinished(true);
  };

  if (finished) {
    return (
      <div className="interview-finished-page">
        <div className="finished-card">
          <div className="finished-icon">✓</div>
          <h1>Interview Completed!</h1>
          <p>
            Great job! You have completed your mock interview for{" "}
            <strong>{config.role}</strong>.
          </p>

          <div className="finished-stats">
            <div>
              <strong>{questions.length}</strong>
              <span>Total Questions</span>
            </div>
            <div>
              <strong>{answeredCount}</strong>
              <span>Answered</span>
            </div>
          </div>

          <p className="demo-note">
            Your answers have not been evaluated by AI yet. AI scoring
            will be integrated in a later step.
          </p>

          <button onClick={() => navigate("/interviews")}>
            Go to My Interviews
          </button>

          <Link to="/dashboard">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="live-interview-page">
      <header className="live-interview-header">
        <Link to="/dashboard" className="live-brand">
          <span>P</span> PrepNexa <b>AI</b>
        </Link>

        <div className="live-interview-role">
          <span>{config.role}</span>
          <small>{config.experience} • {config.difficulty}</small>
        </div>

        <button
          className="exit-interview"
          onClick={() => navigate("/dashboard")}
        >
          Exit Interview
        </button>
      </header>

      <main className="live-interview-content">
        <div className="live-title">
          <div>
            <h1>AI Mock Interview</h1>
            <p>Read each question carefully and give your best answer.</p>
          </div>
          <span className="live-badge">● Live Practice</span>
        </div>

        <div className="question-progress-card">
          <div className="question-progress-info">
            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
          </div>

          <div className="question-progress-track">
            <div
              className="question-progress-fill"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="question-card">
          <div className="question-card-top">
            <span className="question-number">
              QUESTION {String(currentQuestion + 1).padStart(2, "0")}
            </span>
            <span className="question-category">{question.category}</span>
          </div>

          <h2>{question.question}</h2>

          <div className="answer-section">
            <label htmlFor="interview-answer">Your Answer</label>
            <textarea
              id="interview-answer"
              placeholder="Type your answer here. Explain your thoughts clearly..."
              value={answers[currentQuestion] || ""}
              onChange={(e) => handleAnswer(e.target.value)}
              rows={9}
            />
            <span className="answer-hint">
              Your answer is saved locally while this interview page is open.
            </span>
          </div>

          <div className="question-navigation">
            <button
              className="previous-question"
              disabled={currentQuestion === 0}
              onClick={() => setCurrentQuestion((previous) => previous - 1)}
            >
              ← Previous
            </button>

            {currentQuestion < questions.length - 1 ? (
              <button
                className="next-question"
                onClick={() => setCurrentQuestion((previous) => previous + 1)}
              >
                Next Question →
              </button>
            ) : (
              <button
                className="finish-interview"
                onClick={handleFinish}
              >
                Finish Interview ✓
              </button>
            )}
          </div>
        </div>

        <div className="interview-bottom-info">
          <span>Answered: {answeredCount}/{questions.length}</span>
          <span>Interview Type: {config.interviewType}</span>
        </div>
      </main>
    </div>
  );
}

export default Interview;
