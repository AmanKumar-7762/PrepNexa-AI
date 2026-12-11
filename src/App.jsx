
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Dashboard Pages
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import MyInterviews from "./pages/MyInterviews";
import InterviewSetup from "./pages/InterviewSetup";
import Interview from "./pages/Interview";
import Resume from "./pages/Resume";
import Performance from "./pages/Performance";

// Common Layout
import DashboardLayout from "./layouts/DashboardLayout";

function ComingSoon({ title }) {
  return (
    <div className="coming-soon-page">
      <h1>{title}</h1>
      <p>This module is coming soon to PrepNexa AI.</p      >
      <a href="/dashboard">Back to Dashboard</a>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Common Dashboard Layout */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/interviews" element={<MyInterviews />} />
          <Route path="/interview-setup" element={<InterviewSetup />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/resume-analysis" element={<Resume />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route
            path="/help"
            element={<ComingSoon title="Help & Support" />}
          />
        </Route>

        {/* Invalid Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
