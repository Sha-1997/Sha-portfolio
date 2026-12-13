
import {
  FolderKanban,
  Code2,
  MessageSquare,
  Eye,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Projects",
    value: "0",
    description: "Portfolio projects",
    icon: FolderKanban,
  },
  {
    title: "Technical Skills",
    value: "0",
    description: "Skills added",
    icon: Code2,
  },
  {
    title: "Messages",
    value: "0",
    description: "Received messages",
    icon: MessageSquare,
  },
  {
    title: "Portfolio Views",
    value: "—",
    description: "Analytics coming soon",
    icon: Eye,
  },
];

function DashboardHome() {
  return (
    <div className="dashboard-home">
      <div className="page-heading">
        <div>
          <p className="page-eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p>Manage your portfolio content and track its activity.</p>
        </div>

        <span className="system-status">
          <span></span> System Online
        </span>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={20} />
                </div>
                <ArrowUpRight size={18} className="stat-arrow" />
              </div>

              <h2>{stat.value}</h2>
              <h4>{stat.title}</h4>
              <p>{stat.description}</p>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Activity</h3>
              <p>Your latest portfolio updates</p>
            </div>
          </div>

          <div className="empty-state">
            <div className="empty-icon">
              <FolderKanban size={25} />
            </div>
            <h4>No activity yet</h4>
            <p>Your recent updates will appear here.</p>
          </div>
        </div>

        <div className="dashboard-panel quick-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Overview</h3>
              <p>Portfolio setup progress</p>
            </div>
          </div>

          {[
            "Add your projects",
            "Update technical skills",
            "Add work experience",
            "Complete your profile",
          ].map((item, index) => (
            <div className="setup-item" key={item}>
              <span className="setup-number">0{index + 1}</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;
