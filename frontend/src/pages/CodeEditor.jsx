
import { useState } from "react";
import Editor from "@monaco-editor/react";

function CodeEditor({ onBack }) {
  const templates = {
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello BO3!");
    }
}`,
    python: `print("Hello BO3!")`,
    c: `#include <stdio.h>

int main() {
    printf("Hello BO3!");
    return 0;
}`,
    cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello BO3!";
    return 0;
}`
  };

  const [language, setLanguage] = useState("java");
  const [code, setCode] = useState(templates.java);
  const [output, setOutput] = useState("");
  const [submissionStatus, setSubmissionStatus] = useState("Not submitted");
  const [testResults, setTestResults] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleLanguageChange = (e) => {
    const selectedLanguage = e.target.value;

    setLanguage(selectedLanguage);
    setCode(templates[selectedLanguage]);
    setOutput("");
    setTestResults([]);
    setSubmissionStatus("Not submitted");
    setIsSubmitted(false);
  };

  const runCode = () => {
    if (!code.trim()) {
      setOutput("Please enter your code before running.");
      setSubmissionStatus("Invalid submission");
      setTestResults([]);
      setIsSubmitted(false);
      return;
    }

    setOutput(
      "Your code has been prepared for execution.\n\nActual compilation and execution require the BO3 backend API."
    );

    setSubmissionStatus("Waiting for backend execution");
    setTestResults([]);
    setIsSubmitted(false);
  };

  const submitCode = () => {
    if (!code.trim()) {
      setOutput("Please enter your code before submitting.");
      setSubmissionStatus("Invalid submission");
      return;
    }

    setSubmissionStatus("Submitted - backend evaluation pending");
    setOutput(
      "Your code submission is ready.\n\nConnect the backend API to compile the code and evaluate test cases."
    );

    setTestResults([]);
    setIsSubmitted(true);
  };

  const pageStyle = {
    minHeight: "100vh",
    background: "#f3f5fb",
    padding: "30px",
    fontFamily: "Arial, sans-serif"
  };

  const cardStyle = {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    marginTop: "25px"
  };

  const buttonStyle = {
    padding: "12px 25px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    color: "white",
    fontWeight: "bold"
  };

  return (
    <div style={pageStyle}>
      <button
        onClick={onBack}
        style={{
          ...buttonStyle,
          background: "#555",
          padding: "10px 18px"
        }}
      >
        ← Back to Dashboard
      </button>

      <h1 style={{ color: "#171b3b", marginTop: "25px" }}>
        BO3 Code Editor
      </h1>

      <div style={cardStyle}>
        <h2>Problem 1: Hello World</h2>

        <p>Write a program to print Hello World.</p>

        <div style={{ marginTop: "20px" }}>
          <b>Programming Language: </b>

          <select
            value={language}
            onChange={handleLanguageChange}
            style={{ padding: "10px", marginLeft: "10px" }}
          >
            <option value="java">Java</option>
            <option value="python">Python</option>
            <option value="c">C</option>
            <option value="cpp">C++</option>
          </select>
        </div>

        <h3 style={{ marginTop: "25px" }}>
          Write Your Code
        </h3>

        <div
          style={{
            marginTop: "12px",
            borderRadius: "10px",
            overflow: "hidden",
            border: "1px solid #30364d"
          }}
        >
          <Editor
            height="400px"
            language={language}
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              fontSize: 15,
              minimap: { enabled: true },
              automaticLayout: true,
              scrollBeyondLastLine: false,
              wordWrap: "on",
              tabSize: 4
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginTop: "20px"
          }}
        >
          <button
            onClick={runCode}
            style={{
              ...buttonStyle,
              background: "#252b50"
            }}
          >
            ▶ Run Code
          </button>

          <button
            onClick={submitCode}
            style={{
              ...buttonStyle,
              background: "#168653"
            }}
          >
            Submit Code
          </button>
        </div>

        <div
          style={{
            background: "#f0f2fa",
            padding: "18px",
            borderRadius: "10px",
            marginTop: "25px"
          }}
        >
          <h3>Submission Status</h3>
          <p>
            <b>{submissionStatus}</b>
          </p>
        </div>

        <div
          style={{
            background: "#171b2e",
            color: "#8df5b0",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "20px",
            minHeight: "120px"
          }}
        >
          <h3 style={{ color: "white" }}>Output</h3>

          <pre style={{ whiteSpace: "pre-wrap" }}>
            {output || "Your output will appear here..."}
          </pre>
        </div>

        <div
          style={{
            background: "white",
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "25px"
          }}
        >
          <h3>Test Case Results</h3>

          {testResults.length === 0 ? (
            <p style={{ color: "#777" }}>
              {isSubmitted
                ? "Test cases are waiting for backend evaluation."
                : "No test results available yet. Run or submit your code."}
            </p>
          ) : (
            testResults.map((test, index) => (
              <div
                key={index}
                style={{
                  padding: "12px",
                  marginTop: "10px",
                  background: "#f3f5fb",
                  borderRadius: "6px"
                }}
              >
                <b>{test.name}</b>
                <span style={{ marginLeft: "15px" }}>
                  {test.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default CodeEditor;
