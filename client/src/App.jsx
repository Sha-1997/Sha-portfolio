
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./layouts/AdminLayout";
import DashboardHome from "./pages/admin/DashboardHome";
import Projects from "./pages/admin/Projects";
import Skills from "./pages/admin/Skills";
import Experience from "./pages/admin/Experience";
import Education from "./pages/admin/Education";
import Certifications from "./pages/admin/Certifications";
import Profile from "./pages/admin/Profile";
import Messages from "./pages/admin/Messages";
import Visitors from "./pages/admin/Visitors";
import VisitTracker from "./components/VisitTracker";

import PublicLayout from "./layouts/PublicLayout";
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import PublicSkills from "./pages/public/Skills";
import PublicExperience from "./pages/public/Experience";
import PublicEducation from "./pages/public/Education";
import PublicProjects from "./pages/public/Projects";
import Contact from "./pages/public/Contact";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <VisitTracker />
        <Routes>
          {/* Public portfolio website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<PublicSkills />} />
            <Route path="/experience" element={<PublicExperience />} />
            <Route path="/education" element={<PublicEducation />} />
            <Route path="/projects" element={<PublicProjects />} />
            <Route path="/contact" element={<Contact />} />
        </Route>

            {/* Admin login */}
          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />

          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route
                index
                element={<Navigate to="/admin/dashboard" replace />}
              />

              <Route
                path="dashboard"
                element={<DashboardHome />}
              />

              <Route path="projects" element={<Projects />} />
              <Route path="skills" element={<Skills />} />
              <Route path="experience" element={<Experience />} />
              <Route path="education" element={<Education />} />
              <Route path="certifications" element={<Certifications />} />
              <Route path="profile" element={<Profile />} />
              <Route path="messages" element={<Messages />} />
              <Route path="visitors" element={<Visitors />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
