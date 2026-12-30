
import { useState, useEffect, useRef } from "react";
import API from "./api";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
  Link,
} from "react-router-dom";
import "./App.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="brand">
          <div className="brand-icon">H</div>
          <h2>HireMate</h2>
        </div>

        <h1>Welcome back</h1>
        <p className="subtitle">Your next opportunity starts here.</p>

        <form onSubmit={handleLogin}>
          <label>Email address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {error && <p className="error-message">{error}</p>}

          <button className="login-button" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="signup-text">
          Don't have an account? <Link to="/register">Create account</Link>
        </p>
      </div>
    </div>
  );
}

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await API.post("/auth/register", { name, email, password });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="brand">
          <div className="brand-icon">H</div>
          <h2>HireMate</h2>
        </div>

        <h1>Create account</h1>
        <p className="subtitle">Start preparing for your dream job.</p>

        <form onSubmit={handleRegister}>
          <label>Full name</label>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button className="login-button" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="signup-text">
          Already have an account? <Link to="/">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const navigate = useNavigate();

  const roles = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Python Developer",
    "Java Developer",
    "UI/UX Designer",
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="brand">
          <div className="brand-icon">H</div>
          <h2>HireMate</h2>
        </div>

        <div className="header-right">
          <span>Hi, {user.name || "Candidate"}</span>
          <button
            className="history-nav-button"
            onClick={() => navigate("/history")}
          >
            Interview History
          </button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="welcome-section">
          <span className="eyebrow"></span>
          <h1>Ready to crack your next interview?</h1>
          <p>
            Practice real interview questions, get instant AI feedback,
            and build the confidence to land your dream job.
          </p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>1</h3>
            <p>Choose your role</p>
          </div>
          <div className="stat-card">
            <h3>2</h3>
            <p>Practice with AI</p>
          </div>
          <div className="stat-card">
            <h3>3</h3>
            <p>Improve your skills</p>
          </div>
        </div>

        <section className="roles-section">
          <div className="section-heading">
            <div>
              <h2>Choose your interview role</h2>
              <p>Select the role you want to prepare for.</p>
            </div>
          </div>

          <div className="roles-grid">
            {roles.map((role) => (
              <button
                className="role-card"
                key={role}
                onClick={() =>
                  navigate("/interview", { state: { jobRole: role } })
                }
              >
                <span className="role-icon">✦</span>
                <span>{role}</span>
                <span className="role-arrow">→</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Interview() {
  const location = useLocation();
  const jobRole = location.state?.jobRole;

  const [question, setQuestion] = useState("");
  const [interviewId, setInterviewId] = useState(null);
  const [questionId, setQuestionId] = useState(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const startedRef = useRef(false);

  useEffect(() => {
    const startInterview = async () => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (!jobRole) {
        setError("Please select a job role first.");
        setLoading(false);
        return;
      }

      try {
        const interviewResponse = await API.post("/interviews/start", {
          job_role: jobRole,
        });

        const id = interviewResponse.data.interviewId;
        setInterviewId(id);

        const questionResponse = await API.post("/questions/generate", {
          interview_id: id,
        });

        setQuestion(questionResponse.data.question);
        setQuestionId(questionResponse.data.questionId);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to start interview.");
      } finally {
        setLoading(false);
      }
    };

    startInterview();
  }, [jobRole]);

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) return;

    setSubmitting(true);
    setError("");

    try {
      const answerResponse = await API.post("/answers/submit", {
        question_id: questionId,
        answer_text: answer,
      });

      const feedbackResponse = await API.post("/feedback/evaluate", {
        answer_id: answerResponse.data.answerId,
      });

      setFeedback(feedbackResponse.data.feedback);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to evaluate your answer."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextQuestion = async () => {
    setLoading(true);
    setError("");
    setFeedback(null);
    setAnswer("");

    try {
      const response = await API.post("/questions/generate", {
        interview_id: interviewId,
      });

      setQuestion(response.data.question);
      setQuestionId(response.data.questionId);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to generate next question."
      );
    } finally {
      setLoading(false);
    }
  };
  const navigate = useNavigate();

const handleCompleteInterview = async () => {
  try {
    await API.patch("/interviews/complete", {
      interview_id: interviewId,
    });

    navigate("/dashboard");
  } catch (err) {
    setError(
      err.response?.data?.message || "Unable to complete interview."
    );
  }
};

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="brand">
          <div className="brand-icon">H</div>
          <h2>HireMate</h2>
        </div>
        <span>{jobRole}</span>
      </header>

      <main className="interview-content">
        <span className="eyebrow">AI INTERVIEW SESSION</span>
        <h1>{jobRole} Interview</h1>
        <p className="interview-subtitle">
          Answer honestly. Learn from every question.
        </p>

        <div className="question-card">
          {loading ? (
            <h2>Generating your question...</h2>
          ) : (
            <>
              <span className="question-label">AI INTERVIEWER</span>
              <h2>{question}</h2>

              {!feedback && (
                <>
                  <textarea
                    className="answer-input"
                    placeholder="Type your answer here..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    rows={6}
                  />

                  <button
                    className="login-button"
                    onClick={handleSubmitAnswer}
                    disabled={submitting || !answer.trim()}
                  >
                    {submitting ? "Evaluating your answer..." : "Submit Answer"}
                  </button>
                </>
              )}
            </>
          )}

          {error && <p className="error-message">{error}</p>}

          {feedback && (
            <div className="feedback-section">
              <div className="score-display">
                <span>Your AI Score</span>
                <h2>{feedback.score}/10</h2>
              </div>

              <div className="feedback-item">
                <h3>Strengths</h3>
                <p>{feedback.strengths}</p>
              </div>

              <div className="feedback-item">
                <h3>Areas to improve</h3>
                <p>{feedback.weaknesses}</p>
              </div>

              <div className="feedback-item">
                <h3>Improved answer</h3>
                <p>{feedback.improved_answer}</p>
              </div>

              <button
                className="login-button"
                onClick={handleNextQuestion}
              >
                Next Question →
              </button>
              <button
  className="finish-button"
  onClick={handleCompleteInterview}
>
  Finish Interview
</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}


function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      if (!localStorage.getItem("token")) {
        navigate("/", { replace: true });
        return;
      }

      try {
        const response = await API.get("/history");
        const records = response.data.history || [];
        const grouped = {};

        records.forEach((item) => {
          const id = item.interview_id;

          if (!grouped[id]) {
            grouped[id] = {
              interview_id: id,
              job_role: item.job_role,
              created_at: item.created_at,
              status: item.status,
              scores: [],
              questions: [],
            };
          }

          if (item.question_id) {
            grouped[id].questions.push({
              question_id: item.question_id,
              question_text: item.question_text,
              question_number: item.question_number,
              answer_text: item.answer_text,
              score: item.score,
              strengths: item.strengths,
              weaknesses: item.weaknesses,
              improved_answer: item.improved_answer,
            });
          }

          if (item.score !== null && item.score !== undefined) {
            grouped[id].scores.push(Number(item.score));
          }
        });

        setHistory(Object.values(grouped));
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load interview history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [navigate]);

  return (
    <div className="history-page">
      <header className="history-header">
        <div>
          <p className="eyebrow">YOUR PROGRESS</p>
          <h1>Interview History</h1>
          <p>This is the review of please check the correction and 
            get the best results from your previous interview sessions.</p>
        </div>

        <button
          className="back-button"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </header>

      <main className="history-content">
        {loading && <p>Loading your interviews...</p>}

        {error && <p className="history-error">{error}</p>}

        {!loading && !error && history.length === 0 && (
          <div className="empty-history">
            <h2>No interviews yet!</h2>
            <p>Start your first AI interview to see your progress.</p>
            <button onClick={() => navigate("/dashboard")}>
              Start Interview
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="history-list">
            {history.map((item) => {
              const averageScore =
                item.scores.length > 0
                  ? (
                      item.scores.reduce(
                        (total, score) => total + score,
                        0
                      ) / item.scores.length
                    ).toFixed(1)
                  : "N/A";

              const isExpanded =
                expandedId === item.interview_id;

              return (
                <div
                  className="history-card"
                  key={item.interview_id}
                >
                  <div className="history-card-top">
                    <div>
                      <span className="history-label">
                        JOB ROLE
                      </span>
                      <h2>{item.job_role}</h2>
                    </div>

                    <span className="history-status">
                      {item.status || "Completed"}
                    </span>
                  </div>

                  <div className="history-details">
                    <div>
                      <span>Interview Date</span>
                      <strong>
                        {item.created_at
                          ? new Date(
                              item.created_at
                            ).toLocaleDateString()
                          : "N/A"}
                      </strong>
                    </div>

                    <div>
                      <span>Questions Answered</span>
                      <strong>{item.questions.length}</strong>
                    </div>

                    <div>
                      <span>Average Score</span>
                      <strong>{averageScore}/10</strong>
                    </div>
                  </div>

                  <button
                    className="view-details-button"
                    onClick={() =>
                      setExpandedId(
                        isExpanded ? null : item.interview_id
                      )
                    }
                  >
                    {isExpanded ? "Hide Details ↑" : "View Details ↓"}
                  </button>

                  {isExpanded && (
                    <div className="previous-answers">
                      {item.questions.map((q, index) => (
                        <div
                          className="previous-question"
                          key={q.question_id}
                        >
                          <span className="question-label">
                            QUESTION {q.question_number || index + 1}
                          </span>

                          <h3>{q.question_text}</h3>

                          <div className="feedback-item">
                            <h3>Your Answer</h3>
                            <p>{q.answer_text || "No answer submitted."}</p>
                          </div>

                          {q.score !== null && q.score !== undefined && (
                            <>
                              <div className="score-display">
                                <span>AI Evaluation Score</span>
                                <h2>{q.score}/10</h2>
                              </div>

                              <div className="feedback-item">
                                <h3>Strengths</h3>
                                <p>{q.strengths || "Not available"}</p>
                              </div>

                              <div className="feedback-item">
                                <h3>Areas to Improve</h3>
                                <p>{q.weaknesses || "Not available"}</p>
                              </div>

                              <div className="feedback-item">
                                <h3>Improved Answer</h3>
                                <p>
                                  {q.improved_answer || "Not available"}
                                </p>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
