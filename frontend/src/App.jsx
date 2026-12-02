
import { useState } from "react";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";

function App() {
  const [userRole, setUserRole] = useState("");

  if (!userRole) {
    return <Login onLogin={setUserRole} />;
  }

  if (userRole === "Faculty") {
    return <FacultyDashboard onLogout={() => setUserRole("")} />;
  }

  return <StudentDashboard onLogout={() => setUserRole("")} />;
}

export default App;
