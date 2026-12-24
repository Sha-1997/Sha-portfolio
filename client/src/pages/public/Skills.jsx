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
            group.skills.push({ name: skill.name, level: skill.level ?? 0 });
          }
          setCategories(grouped);
          setLoading(false);
        }
        // No database skills yet: keep showing Loading.
      })
      .catch((error) => console.error("Unable to load skills:", error));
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