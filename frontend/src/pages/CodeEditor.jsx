
import { useState } from "react";

function CodeEditor({ onBack }) {
  const [code, setCode] = useState(
`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello BO3!");
    }
}`
  );

  const [output, setOutput] = useState("");
  const [language, setLanguage] = useState("Java");

  const runCode = () => {
    if (!code.trim()) {
      setOutput("Please enter your code.");
      return;
    }

    setOutput(
      "Code submitted successfully!\n\nActual compilation and execution will be connected through the backend."
    );
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f5fb",
      padding: "30px",
      fontFamily: "Arial"
    }}>
      <button onClick={onBack}>← Back to Dashboard</button>

      <h1 style={{ color: "#171b3b", marginTop: "25px" }}>
        BO3 Code Editor
      </h1>

      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        marginTop: "25px"
      }}>
        <h2>Problem 1: Hello World</h2>

        <p style={{ marginTop: "12px" }}>
          Write a program to print Hello World.
        </p>

        <div style={{ marginTop: "25px" }}>
          <b>Programming Language: </b>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ padding: "10px", marginLeft: "10px" }}
          >
            <option>Java</option>
            <option>Python</option>
            <option>C</option>
            <option>C++</option>
          </select>
        </div>

        <h3 style={{ marginTop: "25px" }}>Write Your Code</h3>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck="false"
          style={{
            width: "100%",
            height: "300px",
            background: "#171b2e",
            color: "#8df5b0",
            padding: "20px",
            marginTop: "12px",
            borderRadius: "10px",
            fontSize: "15px",
            fontFamily: "monospace",
            boxSizing: "border-box"
          }}
        />

        <button onClick={runCode} style={{ marginTop: "20px" }}>
          ▶ Run Code
        </button>

        <div style={{
          background: "#171b2e",
          color: "#8df5b0",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "25px",
          minHeight: "100px"
        }}>
          <h3 style={{ color: "white" }}>Output</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {output || "Your output will appear here..."}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default CodeEditor;
