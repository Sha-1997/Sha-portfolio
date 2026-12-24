
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Award,
  MessageSquare,
  Eye,
  UserRound,
  LogOut,
  ExternalLink,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./AdminLayout.css";

const navigation = [
  {
    title: "MAIN",
    items: [
      { name: "Overview", path: "/admin/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "PORTFOLIO",
    items: [
      { name: "Projects", path: "/admin/projects", icon: FolderKanban },
      { name: "Skills", path: "/admin/skills", icon: Code2 },
      { name: "Experience", path: "/admin/experience", icon: BriefcaseBusiness },
      { name: "Education", path: "/admin/education", icon: GraduationCap },
      { name: "Certifications", path: "/admin/certifications", icon: Award },
    ],
  },
  {
    title: "COMMUNICATION",
    items: [
      { name: "Messages", path: "/admin/messages", icon: MessageSquare },
      { name: "Visitors", path: "/admin/visitors", icon: Eye },
      { name: "Profile", path: "/admin/profile", icon: UserRound },
    ],
  },
];

function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/admin/login", { replace: true });
    } catch {
      alert("Unable to log out. Please try again.");
    }
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">S<span>.</span></div>
          <div>
            <h2>SHA PROJECTS</h2>
            <p>ADMIN PANEL</p>
          </div>
        </div>

        <nav className="sidebar-navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.title}>
              <p className="nav-heading">{group.title}</p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/admin/dashboard"}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active" : ""}`
                    }
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="view-portfolio"
          >
            <ExternalLink size={17} />
            View Portfolio
          </a>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="topbar-label">WORKSPACE</p>
            <h3>Portfolio Management</h3>
          </div>

          <div className="admin-user">
            <div className="user-avatar">
              {admin?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>
            <div>
              <strong>{admin?.name}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default AdminLayout;
