
import { useState } from "react";
import Assessment from "./Assessment";
import CodeEditor from "./CodeEditor";
import MasteryDashboard from "./MasteryDashboard";
import Comprehension from "./Comprehension";

function StudentDashboard({ onLogout }) {
  const [page, setPage] = useState("dashboard");

  if (page === "assessment") {
    return <Assessment onBack={() => setPage("dashboard")} />;
  }

  if (page === "editor") {
    return <CodeEditor onBack={() => setPage("dashboard")} />;
  }

  if (page === "mastery") {
    return <MasteryDashboard onBack={() => setPage("dashboard")} />;
  }

  if (page === "comprehension") {
    return <Comprehension onBack={() => setPage("dashboard")} />;
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>BO3</h2>

        <p className="menu-title">STUDENT MENU</p>

        <a
          className={page === "dashboard" ? "active" : ""}
          onClick={() => setPage("dashboard")}
        >
          Dashboard
        </a>

        <a onClick={() => setPage("assessment")}>
          Assessments
        </a>

        <a onClick={() => setPage("comprehension")}>
          Comprehension
        </a>

        <a onClick={() => setPage("editor")}>
          Code Editor
        </a>

        <a onClick={() => setPage("mastery")}>
          My Progress
        </a>

        <a onClick={onLogout}>
          Logout
        </a>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Student Dashboard</h1>
            <p>
              Welcome back! Ready to improve your coding skills?
            </p>
          </div>

          <div className="profile">
            Student
          </div>
        </header>

        <section className="welcome-card">
          <div>
            <h2>Welcome to BO3!</h2>
            <p>
              Practice coding. Improve your skills. Track your progress.
            </p>
          </div>

          <span className="welcome-icon">💻</span>
        </section>

        <h2 className="section-title">
          Your Overview
        </h2>

        <section className="stats">
          <div className="stat-card purple">
            <span>🏆</span>
            <h3>Achievements</h3>
            <h2>0</h2>
            <p>Badges earned</p>
          </div>
        </section>

        <section className="assessment-section">
          <h2>Quick Access</h2>

          <div className="quick-card">
            <div>
              <h3>Programming Assessment</h3>
              <p>
                Test your programming knowledge and skills.
              </p>
            </div>

            <button onClick={() => setPage("assessment")}>
              Start Assessment
            </button>
          </div>

          <div className="quick-card">
            <div>
              <h3>Comprehension Questions</h3>
              <p>
                Answer questions to demonstrate your understanding
                of programming concepts.
              </p>
            </div>

            <button onClick={() => setPage("comprehension")}>
              Start Comprehension
            </button>
          </div>

          <div className="quick-card">
            <div>
              <h3>Practice Coding</h3>
              <p>
                Solve programming problems and improve your logic.
              </p>
            </div>

            <button onClick={() => setPage("editor")}>
              Start Coding
            </button>
          </div>

          <div className="quick-card">
            <div>
              <h3>My Learning Progress</h3>
              <p>
                View your skill progress and achievements.
              </p>
            </div>

            <button onClick={() => setPage("mastery")}>
              View Progress
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default StudentDashboard;
