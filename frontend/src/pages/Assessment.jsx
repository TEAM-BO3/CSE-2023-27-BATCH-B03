
import { useState } from "react";

function Assessment({ onBack }) {
  const questions = [
    {
      question: "Which keyword is used to create a class in Java?",
      options: ["function", "class", "struct", "define"],
      answer: "class",
    },
    {
      question: "Which data type stores whole numbers in Java?",
      options: ["String", "float", "int", "boolean"],
      answer: "int",
    },
    {
      question: "Which method is the starting point of a Java program?",
      options: ["start()", "run()", "main()", "execute()"],
      answer: "main()",
    },
    {
      question: "Which keyword is used to inherit a class in Java?",
      options: ["implements", "extends", "inherits", "super"],
      answer: "extends",
    },
    {
      question: "Which symbol is used to end a statement in Java?",
      options: [".", ":", ";", ","],
      answer: ";",
    },
  ];

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.filter(
    (q, index) => answers[index] === q.answer
  ).length;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f5fb",
        padding: "35px",
        fontFamily: "Arial",
      }}
    >
      <button onClick={onBack}>← Back to Dashboard</button>

      <h1 style={{ color: "#171b3b", marginTop: "25px" }}>
        Programming Assessment
      </h1>

      <p>Test your Java programming knowledge.</p>
      <p><strong>Total Questions: {questions.length}</strong></p>

      {questions.map((q, index) => (
        <div
          key={index}
          style={{
            background: "white",
            padding: "25px",
            marginTop: "22px",
            borderRadius: "12px",
            boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
          }}
        >
          <h3>{index + 1}. {q.question}</h3>

          {q.options.map((option) => (
            <label
              key={option}
              style={{
                display: "block",
                margin: "15px 0",
                cursor: submitted ? "default" : "pointer",
              }}
            >
              <input
                type="radio"
                name={`question-${index}`}
                disabled={submitted}
                checked={answers[index] === option}
                onChange={() =>
                  setAnswers({
                    ...answers,
                    [index]: option,
                  })
                }
              />
              {" "}{option}
            </label>
          ))}
        </div>
      ))}

      {!submitted ? (
        <button
          onClick={() => setSubmitted(true)}
          disabled={Object.keys(answers).length !== questions.length}
          style={{ marginTop: "25px", padding: "12px 22px" }}
        >
          Submit Assessment
        </button>
      ) : (
        <div
          style={{
            background: "white",
            padding: "25px",
            marginTop: "25px",
            borderRadius: "12px",
          }}
        >
          <h2>Your Result</h2>
          <h1>{score} / {questions.length}</h1>

          <p>
            {score === questions.length
              ? "Excellent work!"
              : "Good effort! Keep practising."}
          </p>

          <button
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

export default Assessment;
