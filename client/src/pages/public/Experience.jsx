
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
} from "lucide-react";

import "./Experience.css";

function Experience() {
  const experiences = [
    {
      role: "Full Stack Developer",
      company: "JovianeX Technologies",
      location: "Dubai, UAE",
      period: "2026",
      type: "Project Experience",
      current: false,
      description:
        "Worked on developing an AI-powered job portal using modern full-stack technologies.",
      responsibilities: [
        "Developed frontend interfaces using React.",
        "Built backend APIs using Node.js and Express.js.",
        "Worked with SQL databases and API integrations.",
        "Used Docker for application development and deployment workflows.",
      ],
      technologies: ["React.js", "Node.js", "Express.js", "SQL", "Docker"],
    },
    {
      role: "Computer Programmer",
      company: "Excellence Code Marketing LLC",
      location: "UAE",
      period: "March 2024 – January 2026",
      type: "Full-time",
      current: false,
      description:
        "Developed and maintained web applications, customized existing systems and implemented database-driven features.",
      responsibilities: [
        "Developed web applications using PHP and CodeIgniter 3.",
        "Worked with MySQL databases and SQL queries.",
        "Implemented frontend functionality using JavaScript and jQuery.",
        "Customized WordPress websites and existing applications.",
        "Worked on booking and management system enhancements.",
      ],
      technologies: ["PHP", "CodeIgniter", "MySQL", "JavaScript", "jQuery", "WordPress"],
    },
    {
      role: "Software Developer",
      company: "National Informatics Centre (NIC)",
      location: "India",
      period: "August 2022 – January 2024",
      type: "Professional Experience",
      current: false,
      description:
        "Worked on software development and application-related technical tasks.",
      responsibilities: [
        "Supported application development and maintenance.",
        "Worked with programming and database technologies.",
        "Assisted with troubleshooting and technical improvements.",
      ],
      technologies: ["Web Development", "SQL", "Programming"],
    },
    {
      role: "Junior Developer",
      company: "Lapiz",
      location: "India",
      period: "January 2021 – June 2022",
      type: "Professional Experience",
      current: false,
      description:
        "Started my professional development journey working on software and web-related tasks.",
      responsibilities: [
        "Assisted with software development activities.",
        "Worked on application maintenance and debugging.",
        "Developed practical programming and problem-solving skills.",
      ],
      technologies: ["Programming", "Web Development", "SQL"],
    },
  ];

  return (
    <section className="experience-section">
      <div className="experience-container">
        <div className="experience-heading">
          <span>MY CAREER JOURNEY</span>
          <h1>Work <strong>Experience</strong></h1>
          <p>
            My professional journey and experience in software development.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((item, index) => (
            <article className="experience-card" key={index}>
              <div className="timeline-marker">
                <BriefcaseBusiness size={19} />
              </div>

              <div className="experience-card-content">
                <div className="experience-top">
                  <div>
                    <span className="experience-type">{item.type}</span>
                    <h2>{item.role}</h2>
                    <h3>{item.company}</h3>
                  </div>

                  <span className="experience-status">
                    {item.current ? "Current" : "Completed"}
                  </span>
                </div>

                <div className="experience-meta">
                  <span>
                    <CalendarDays size={15} />
                    {item.period}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {item.location}
                  </span>
                </div>

                <p className="experience-description">
                  {item.description}
                </p>

                <ul className="experience-responsibilities">
                  {item.responsibilities.map((responsibility, i) => (
                    <li key={i}>{responsibility}</li>
                  ))}
                </ul>

                <div className="experience-technologies">
                  {item.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
