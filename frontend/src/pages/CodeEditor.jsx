
import { useState } from "react";
import Editor from "@monaco-editor/react";

function CodeEditor({ onBack }) {
  const [language, setLanguage] = useState("java");

  const [code, setCode] = useState(
`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello BO3!");
    }
}`
  );

  const [output, setOutput] = useState("");

  const runCode = () => {
    if (!code.trim()) {
      setOutput("Please enter your code.");
      return;
    }

    setOutput(
      "Code submitted successfully!\n\nActual compilation and execution will be connected through the backend."
    );
  };

  const handleLanguageChange = (e) => {
    const selectedLanguage = e.target.value;
    setLanguage(selectedLanguage);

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

    setCode(templates[selectedLanguage]);
    setOutput("");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f5fb",
      padding: "30px",
      fontFamily: "Arial"
    }}>
      <button onClick={onBack}>
        ← Back to Dashboard
      </button>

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

        <div style={{
          marginTop: "12px",
          borderRadius: "10px",
          overflow: "hidden",
          border: "1px solid #30364d"
        }}>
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

        <button
          onClick={runCode}
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            background: "#252b50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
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
