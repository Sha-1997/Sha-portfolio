import {
  Code2,
  Server,
  Database,
  Wrench,
} from "lucide-react";

import "./Skills.css";

function Skills() {
  const categories = [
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

        <div className="skills-grid">
          {categories.map((category, index) => (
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