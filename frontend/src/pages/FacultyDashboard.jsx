
import { useState } from "react";

function FacultyDashboard({ onLogout }) {
  const [assessmentName, setAssessmentName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const students = [
    { id: 1, name: "Student One", roll: "101", score: 85 },
    { id: 2, name: "Student Two", roll: "102", score: 72 },
    { id: 3, name: "Student Three", roll: "103", score: 90 }
  ];

  function createAssessment(e) {
    e.preventDefault();

    if (!assessmentName || !subject) {
      setMessage("Please fill in all fields.");
      return;
    }

    setMessage("Assessment created successfully!");
    setAssessmentName("");
    setSubject("");
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>BO3</h2>
        <p className="menu-title">FACULTY MENU</p>
        <a className="active">Dashboard</a>
        <a href="#create">Create Assessment</a>
        <a href="#students">Students</a>
        <a onClick={onLogout}>Logout</a>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Faculty Dashboard</h1>
            <p>Manage assessments and monitor student performance.</p>
          </div>
          <div className="profile">Faculty</div>
        </header>

        <section className="welcome-card">
          <div>
            <h2>Welcome, Faculty!</h2>
            <p>Create assessments and help students improve their skills.</p>
          </div>
          <span className="welcome-icon">👩‍🏫</span>
        </section>

        <section className="stats">
          <div className="stat-card purple">
            <span>👨‍🎓</span>
            <h3>Total Students</h3>
            <h2>3</h2>
            <p>Registered students (sample)</p>
          </div>

          <div className="stat-card blue">
            <span>📝</span>
            <h3>Assessments</h3>
            <h2>0</h2>
            <p>Created in this demo</p>
          </div>

          <div className="stat-card green">
            <span>📊</span>
            <h3>Average Score</h3>
            <h2>82%</h2>
            <p>Sample student scores</p>
          </div>
        </section>

        <section className="assessment-section" id="create">
          <h2>Create Assessment</h2>

          <form onSubmit={createAssessment} className="quick-card"
            style={{ display: "block" }}>
            <label>Assessment Name</label>
            <input
              value={assessmentName}
              onChange={e => setAssessmentName(e.target.value)}
              placeholder="Enter assessment name"
              style={inputStyle}
            />

            <label>Subject</label>
            <input
              value={subject}
              onChange={e => setSubject(e.target.value)}
              placeholder="Enter subject"
              style={inputStyle}
            />

            <button type="submit">Create Assessment</button>
            {message && <p style={{ marginTop: "15px" }}>{message}</p>}
          </form>
        </section>

        <section className="assessment-section" id="students">
          <h2>Student Performance</h2>

          <div className="quick-card" style={{ display: "block", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={cellStyle}>Name</th>
                  <th style={cellStyle}>Roll Number</th>
                  <th style={cellStyle}>Score</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td style={cellStyle}>{student.name}</td>
                    <td style={cellStyle}>{student.roll}</td>
                    <td style={{ ...cellStyle, color: "#269c72" }}>
                      {student.score}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "10px 0 20px",
  border: "1px solid #ccc",
  borderRadius: "7px"
};

const cellStyle = {
  padding: "14px",
  borderBottom: "1px solid #eee",
  textAlign: "left"
};

export default FacultyDashboard;
