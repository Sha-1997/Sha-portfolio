import { useEffect, useState } from "react";
import {
  Code2,
  Server,
  Database,
  Wrench,
} from "lucide-react";

import api from "../../lib/api";
import "./Skills.css";

const categoryIcon = (title) => {
  const t = title.toLowerCase();
  if (t.includes("back") || t.includes("server")) return <Server size={25} />;
  if (t.includes("data")) return <Database size={25} />;
  if (t.includes("tool") || t.includes("platform")) return <Wrench size={25} />;
  return <Code2 size={25} />;
};

function Skills() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Shown only if the API fails or no skills are added in the admin panel yet.
  const fallbackCategories = [
    {
      title: "Frontend Development",
      icon: <Code2 size={25} />,
      skills: [
        { name: "HTML5", level: 90 },
        { name: "CSS3", level: 85 },
        { name: "JavaScript", level: 85 },
        { name: "React.js", level: 80 },
        { name: "Bootstrap", level: 85 },
      ],
    },
    {
      title: "Backend Development",
      icon: <Server size={25} />,
      skills: [
        { name: "Node.js", level: 80 },
        { name: "Express.js", level: 80 },
        { name: "PHP", level: 85 },
        { name: "CodeIgniter", level: 85 },
        { name: "REST APIs", level: 80 },
      ],
    },
    {
      title: "Database Management",
      icon: <Database size={25} />,
      skills: [
        { name: "MySQL", level: 85 },
        { name: "SQL", level: 85 },
        { name: "Prisma ORM", level: 75 },
      ],
    },
    {
      title: "Tools & Platforms",
      icon: <Wrench size={25} />,
      skills: [
        { name: "Git & GitHub", level: 80 },
        { name: "Docker", level: 70 },
        { name: "AWS", level: 65 },
        { name: "Postman", level: 80 },
        { name: "VS Code", level: 90 },
      ],
    },
  ];

  useEffect(() => {
    api
      .get("/skills/public")
      .then((response) => {
        const records = response.data?.skills;
        if (Array.isArray(records) && records.length > 0) {
          const grouped = [];
          for (const skill of records) {
            const title = skill.category || "Skills";
            let group = grouped.find((g) => g.title === title);
            if (!group) {
              group = { title, icon: categoryIcon(title), skills: [] };
              grouped.push(group);
            }
            group.skills.push({ name: skill.name, level: skill.level ?? 80 });
          }
          setCategories(grouped);
        } else {
          setCategories(fallbackCategories);
        }
      })
      .catch(() => setCategories(fallbackCategories))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="skills-section">
      <div className="skills-container">
        <div className="skills-heading">
          <span>MY TECHNICAL EXPERTISE</span>
          <h1>My <strong>Skills</strong></h1>
          <p>
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        {loading && <p>Loading skills...</p>}
        <div className="skills-grid">
          {!loading && categories.map((category, index) => (
            <div className="skills-card" key={index}>
              <div className="skills-card-heading">
                <div className="skills-icon">
                  {category.icon}
                </div>
                <h2>{category.title}</h2>
              </div>

              {category.skills.map((skill) => (
                <div className="skill-item" key={skill.name}>
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>

                  <div className="skill-track">
                    <div
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;