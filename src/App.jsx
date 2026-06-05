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
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color", "foreground"],
    answer: "color"
  },
  {
    question: "Which CSS property is used to make text bold?",
    options: ["font-style", "font-weight", "text-bold", "weight"],
    answer: "font-weight"
  },
  {
    question: "Which language is used to make web pages interactive?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: "JavaScript"
  },
  {
    question: "How do you declare a variable in JavaScript?",
    options: ["variable x", "v x", "let x", "int x"],
    answer: "let x"
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "#", "<!-- -->", "**"],
    answer: "//"
  },
  {
    question: "Which method displays data in the browser console?",
    options: [
      "console.print()",
      "console.log()",
      "print()",
      "display()"
    ],
    answer: "console.log()"
  },
  {
    question: "Which React hook is used for state management?",
    options: [
      "useFetch",
      "useState",
      "useRoute",
      "useData"
    ],
    answer: "useState"
  },
  {
    question: "Which company developed React?",
    options: [
      "Google",
      "Microsoft",
      "Facebook",
      "Amazon"
    ],
    answer: "Facebook"
  },
  {
    question: "What is JSX?",
    options: [
      "Java Syntax XML",
      "JavaScript XML",
      "JSON XML",
      "Java Extended"
    ],
    answer: "JavaScript XML"
  },
  {
    question: "Which hook is used for side effects in React?",
    options: [
      "useMemo",
      "useEffect",
      "useRef",
      "useRoute"
    ],
    answer: "useEffect"
  },
  {
    question: "Which command creates a Vite React project?",
    options: [
      "npm create vite@latest",
      "npm start react",
      "react new app",
      "vite install"
    ],
    answer: "npm create vite@latest"
  },
  {
    question: "Which CSS layout system is one-dimensional?",
    options: [
      "Grid",
      "Flexbox",
      "Table",
      "Float"
    ],
    answer: "Flexbox"
  },
  {
    question: "Which CSS property adds space inside an element?",
    options: [
      "margin",
      "padding",
      "spacing",
      "gap"
    ],
    answer: "padding"
  },
  {
    question: "Which JavaScript keyword creates a constant variable?",
    options: [
      "var",
      "let",
      "const",
      "static"
    ],
    answer: "const"
  },
  {
    question: "What is the default port of a Vite development server?",
    options: [
      "3000",
      "8080",
      "5173",
      "5000"
    ],
    answer: "5173"
  },
  {
    question: "Which HTML element is used for the largest heading?",
    options: [
      "<h6>",
      "<head>",
      "<h1>",
      "<title>"
    ],
    answer: "<h1>"
  },
  {
    question: "Which React hook is used to reference DOM elements?",
    options: [
      "useEffect",
      "useRef",
      "useState",
      "useDom"
    ],
    answer: "useRef"
  },
  {
    question: "Which CSS property is used to round corners?",
    options: [
      "corner-radius",
      "border-radius",
      "round",
      "radius"
    ],
    answer: "border-radius"
  }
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