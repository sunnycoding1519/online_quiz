import { useEffect, useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Programming Language",
      "Database",
      "Operating System",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Which language is used for styling?",
    options: ["CSS", "Java", "Python", "C++"],
    answer: "CSS",
  },
  {
    question: "Which language adds interactivity?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: "JavaScript",
  },
];

function App() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  const quizInfo = {
    title: "Frontend Development Assessment",
    subtitle:
      "Evaluate your HTML, CSS and JavaScript fundamentals.",
    totalQuestions: questions.length,
    duration: "15 Minutes",
    passing: "70%",
    difficulty: "Intermediate",
  };

  useEffect(() => {
    if (!started || showResult) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, started, showResult]);

  const handleNext = () => {
    if (selected === questions[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }

    setSelected("");

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1);
      setTimeLeft(15);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setStarted(false);
    setCurrentQuestion(0);
    setScore(0);
    setSelected("");
    setShowResult(false);
    setTimeLeft(15);
  };

  const percentage = Math.round(
    (score / questions.length) * 100
  );

  // Landing Screen
  if (!started) {
    return (
      <div className="container">
        <div className="landing-card">

          <div className="badge">
            Professional Assessment
          </div>

          <h1>{quizInfo.title}</h1>

          <p>{quizInfo.subtitle}</p>

          <div className="stats">

            <div className="stat-card">
              <h2>📝</h2>
              <h3>{quizInfo.totalQuestions}</h3>
              <span>Questions</span>
            </div>

            <div className="stat-card">
              <h2>⏱️</h2>
              <h3>{quizInfo.duration}</h3>
              <span>Duration</span>
            </div>

            <div className="stat-card">
              <h2>🎯</h2>
              <h3>{quizInfo.passing}</h3>
              <span>Passing Score</span>
            </div>

            <div className="stat-card">
              <h2>📊</h2>
              <h3>{quizInfo.difficulty}</h3>
              <span>Difficulty</span>
            </div>

          </div>

          <div className="instructions">
            <h3>Instructions</h3>

            <ul>
              <li>Each question carries 1 mark.</li>
              <li>No negative marking.</li>
              <li>Timer cannot be paused.</li>
              <li>Do not refresh the browser.</li>
              <li>Select the best answer.</li>
            </ul>
          </div>

          <button
            className="start-btn"
            onClick={() => setStarted(true)}
          >
            Start Assessment →
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="quiz-card">

        {!showResult ? (
          <>
            <div className="quiz-header">

              <div>
                <h2>Frontend Development Assessment</h2>
                <p>
                  HTML • CSS • JavaScript
                </p>
              </div>

              <div className="candidate-badge">
                Active Test
              </div>

            </div>

            <div className="top-bar">
              <h3>
                Question {currentQuestion + 1} of{" "}
                {questions.length}
              </h3>

              <div className="timer">
                {timeLeft}s
              </div>
            </div>

            <div className="progress">
              <div
                className="progress-fill"
                style={{
                  width: `${
                    ((currentQuestion + 1) /
                      questions.length) *
                    100
                  }%`,
                }}
              />
            </div>

            <h2 className="question">
              {questions[currentQuestion].question}
            </h2>

            <div className="options">
              {questions[currentQuestion].options.map(
                (option, index) => (
                  <div
                    key={index}
                    className={`option ${
                      selected === option
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      setSelected(option)
                    }
                  >
                    {option}
                  </div>
                )
              )}
            </div>

            <button
              className="next-btn"
              disabled={!selected}
              onClick={handleNext}
            >
              Next Question →
            </button>
          </>
        ) : (
          <div className="result">

            <h1>🏆 Assessment Completed</h1>

            <div className="score-circle">
              {percentage}%
            </div>

            <h2>
              Score: {score}/{questions.length}
            </h2>

            <div className="result-stats">
              <div>
                <strong>{score}</strong>
                <span>Correct</span>
              </div>

              <div>
                <strong>
                  {questions.length - score}
                </strong>
                <span>Wrong</span>
              </div>

              <div>
                <strong>{percentage}%</strong>
                <span>Accuracy</span>
              </div>
            </div>

            <button
              onClick={restartQuiz}
              className="start-btn"
            >
              Retake Assessment
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

export default App;