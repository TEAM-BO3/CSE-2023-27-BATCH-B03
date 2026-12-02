
function MasteryDashboard({ onBack }) {
  const skills = [
    { name: "Java", progress: 70, color: "#8b70e8" },
    { name: "Data Structures", progress: 45, color: "#3998ec" },
    { name: "SQL", progress: 80, color: "#36bd8a" },
    { name: "Problem Solving", progress: 55, color: "#f2a541" }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f5fb",
      padding: "35px",
      fontFamily: "Arial"
    }}>
      <button onClick={onBack}>← Back to Dashboard</button>

      <h1 style={{ margin: "25px 0 10px", color: "#171b3b" }}>
        My Learning Progress
      </h1>
      <p style={{ color: "#777", marginBottom: "30px" }}>
        Track your programming skills and achievements.
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "20px"
      }}>
        <div style={cardStyle}>
          <h3>Overall Progress</h3>
          <h1 style={{ color: "#8b70e8" }}>63%</h1>
        </div>

        <div style={cardStyle}>
          <h3>Problems Solved</h3>
          <h1 style={{ color: "#3998ec" }}>25</h1>
        </div>

        <div style={cardStyle}>
          <h3>Achievements</h3>
          <h1 style={{ color: "#36bd8a" }}>5</h1>
        </div>
      </div>

      <h2 style={{ margin: "35px 0 20px" }}>Skill Progress</h2>

      {skills.map(skill => (
        <div key={skill.name} style={cardStyle}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "12px"
          }}>
            <strong>{skill.name}</strong>
            <strong style={{ color: skill.color }}>{skill.progress}%</strong>
          </div>

          <div style={{
            height: "12px",
            background: "#e5e7ef",
            borderRadius: "20px",
            overflow: "hidden"
          }}>
            <div style={{
              width: `${skill.progress}%`,
              height: "100%",
              background: skill.color,
              borderRadius: "20px"
            }} />
          </div>
        </div>
      ))}

      <h2 style={{ margin: "30px 0 20px" }}>Achievements</h2>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        <div style={achievementStyle}>🏆 Java Beginner</div>
        <div style={achievementStyle}>⭐ Problem Solver</div>
        <div style={achievementStyle}>🎯 SQL Learner</div>
        <div style={achievementStyle}>💻 Coding Practice</div>
        <div style={achievementStyle}>🌟 Consistent Learner</div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "22px",
  borderRadius: "13px",
  marginBottom: "18px",
  boxShadow: "0 3px 15px #00000008"
};

const achievementStyle = {
  background: "#e8e8ff",
  color: "#5558dc",
  padding: "18px",
  borderRadius: "10px",
  fontWeight: "bold"
};

export default MasteryDashboard;
