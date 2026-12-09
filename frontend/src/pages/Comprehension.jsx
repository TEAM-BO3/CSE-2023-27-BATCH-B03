
import { useState } from "react";

function Comprehension({ onBack }) {
  const questions = [
    {
      question: "What is the purpose of the main() method in Java?",
      options: [
        "To create a class",
        "To start program execution",
        "To print output",
        "To import packages"
      ],
      answer: "To start program execution"
    },
    {
      question: "Which statement prints Hello BO3! in Java?",
      options: [
        'System.out.println("Hello BO3!");',
        'print("Hello BO3!");',
        'Console.WriteLine("Hello BO3!");',
        'echo("Hello BO3!");'
      ],
      answer: 'System.out.println("Hello BO3!");'
    },
    {
      question: "What does the keyword public mean in Java?",
      options: [
        "The method can be accessed from anywhere",
        "The method cannot be accessed",
        "The method runs only once",
        "The method returns an integer"
      ],
      answer: "The method can be accessed from anywhere"
    },
    {
      question: "Which symbol is used to end a Java statement?",
      options: [".", ":", ";", ","],
      answer: ";"
    },
    {
      question: "What is the role of System.out in Java?",
      options: [
        "To take user input",
        "To display output",
        "To create objects",
        "To declare variables"
      ],
      answer: "To display output"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const question = questions[currentQuestion];

  const score = questions.filter(
    (q, index) => answers[index] === q.answer
  ).length;

  const selectAnswer = (option) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: option
    }));
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f5fb",
      padding: "30px 15px",
      fontFamily: "Arial, sans-serif",
      color: "#252b50"
    }}>

      <button
        onClick={onBack}
        style={{
          padding: "12px 20px",
          background: "#252b50",
          color: "#ffffff",
          border: "none",
          borderRadius: "7px",
          cursor: "pointer",
          fontSize: "15px"
        }}
      >
        ← Back to Dashboard
      </button>

      <div style={{
        maxWidth: "850px",
        margin: "30px auto",
        background: "#ffffff",
        padding: "30px",
        borderRadius: "14px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
      }}>

        <h1 style={{
          color: "#252b50",
          fontSize: "28px",
          marginBottom: "10px"
        }}>
          BO3 Comprehension Assessment
        </h1>

        <p style={{ color: "#666666" }}>
          Answer the following questions about Java programming concepts.
        </p>

        {!submitted ? (
          <>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "30px"
            }}>
              <strong>
                Question {currentQuestion + 1} of {questions.length}
              </strong>

              <strong>
                {Object.keys(answers).length} Answered
              </strong>
            </div>

            <div style={{
              width: "100%",
              height: "9px",
              background: "#e5e7eb",
              borderRadius: "10px",
              marginTop: "12px"
            }}>
              <div style={{
                height: "9px",
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                background: "#7561d8",
                borderRadius: "10px",
                transition: "width 0.3s"
              }} />
            </div>

            <h2 style={{
              marginTop: "30px",
              marginBottom: "20px",
              fontSize: "21px",
              color: "#252b50"
            }}>
              {question.question}
            </h2>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "14px",
              marginTop: "20px"
            }}>
              {question.options.map((option, index) => {
                const selected = answers[currentQuestion] === option;

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => selectAnswer(option)}
                    style={{
                      display: "block",
                      width: "100%",
                      minHeight: "55px",
                      padding: "16px",
                      textAlign: "left",
                      borderRadius: "9px",
                      border: selected
                        ? "2px solid #7561d8"
                        : "1px solid #cccccc",
                      background: selected ? "#eeeaff" : "#ffffff",
                      color: "#222222",
                      cursor: "pointer",
                      fontSize: "16px",
                      fontWeight: selected ? "bold" : "normal",
                      boxSizing: "border-box"
                    }}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                    {selected ? "  ✓" : ""}
                  </button>
                );
              })}
            </div>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "12px",
              marginTop: "30px",
              flexWrap: "wrap"
            }}>
              <button
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion(currentQuestion - 1)}
                style={{
                  padding: "12px 22px",
                  background: currentQuestion === 0 ? "#eeeeee" : "#dddddd",
                  color: "#222222",
                  border: "none",
                  borderRadius: "7px",
                  cursor: currentQuestion === 0 ? "not-allowed" : "pointer"
                }}
              >
                Previous
              </button>

              {currentQuestion < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentQuestion(currentQuestion + 1)}
                  style={{
                    padding: "12px 22px",
                    background: "#7561d8",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "7px",
                    cursor: "pointer"
                  }}
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={() => setSubmitted(true)}
                  disabled={Object.keys(answers).length !== questions.length}
                  style={{
                    padding: "12px 22px",
                    background: Object.keys(answers).length === questions.length
                      ? "#168653"
                      : "#aaaaaa",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "7px",
                    cursor: Object.keys(answers).length === questions.length
                      ? "pointer"
                      : "not-allowed"
                  }}
                >
                  Submit Answers
                </button>
              )}
            </div>
          </>
        ) : (
          <div style={{
            textAlign: "center",
            padding: "40px 10px"
          }}>
            <h2 style={{ color: "#168653" }}>
              Assessment Submitted!
            </h2>

            <h1 style={{
              fontSize: "45px",
              color: "#252b50"
            }}>
              {score} / {questions.length}
            </h1>

            <p style={{ color: "#555555" }}>
              You have successfully submitted your answers.
            </p>

            <p style={{ color: "#777777" }}>
              This is a sample frontend assessment. Backend evaluation
              and LLM-generated questions will be integrated later.
            </p>

            <button
              onClick={resetQuiz}
              style={{
                padding: "13px 25px",
                background: "#7561d8",
                color: "#ffffff",
                border: "none",
                borderRadius: "7px",
                cursor: "pointer",
                marginTop: "15px"
              }}
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Comprehension;
