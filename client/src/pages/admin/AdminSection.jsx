
import { useLocation } from "react-router-dom";

const sectionDetails = {
  projects: {
    title: "Projects",
    description: "Create, edit and manage your portfolio projects.",
  },
  skills: {
    title: "Technical Skills",
    description: "Manage your programming languages, frameworks and tools.",
  },
  experience: {
    title: "Experience",
    description: "Manage your professional work experience.",
  },
  education: {
    title: "Education",
    description: "Manage your academic qualifications.",
  },
  certifications: {
    title: "Certifications",
    description: "Manage your professional certifications.",
  },
  messages: {
    title: "Messages",
    description: "View and manage messages received through your portfolio.",
  },
  profile: {
    title: "Profile",
    description: "Manage your personal and professional information.",
  },
};

function AdminSection() {
  const location = useLocation();
  const section = location.pathname.split("/").pop();
  const details = sectionDetails[section];

  return (
    <div className="dashboard-home">
      <div className="page-heading">
        <div>
          <p className="page-eyebrow">PORTFOLIO MANAGEMENT</p>
          <h1>{details?.title || "Management"}</h1>
          <p>{details?.description}</p>
        </div>
      </div>

      <div className="dashboard-panel coming-soon">
        <h3>Management module</h3>
        <p>
          This section will be connected to the backend and MySQL database.
        </p>
      </div>
    </div>
  );
}

export default AdminSection;
