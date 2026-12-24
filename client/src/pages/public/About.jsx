
import { useEffect, useState } from "react";

import {
  Code2,
  Database,
  Monitor,
  Layers,
} from "lucide-react";

import api from "../../lib/api";
import "./About.css";

function About() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/profile");
        setProfile(response.data?.data || null);
      } catch (error) {
        console.error("Unable to load profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <section className="about-section">
        <div className="about-container">
          <p>Loading...</p>
        </div>
      </section>
    );
  }

  const strengths = [
    {
      icon: <Code2 size={25} />,
      title: "Frontend Development",
      description:
        "Building responsive and user-friendly interfaces using React, JavaScript, HTML and CSS.",
    },
    {
      icon: <Database size={25} />,
      title: "Backend Development",
      description:
        "Developing APIs, server-side applications and database-driven solutions.",
    },
    {
      icon: <Monitor size={25} />,
      title: "Full Stack Solutions",
      description:
        "Connecting frontend and backend technologies to build complete web applications.",
    },
    {
      icon: <Layers size={25} />,
      title: "Problem Solving",
      description:
        "Writing maintainable code and solving practical software development challenges.",
    },
  ];

  return (
    <section className="about-section">
      <div className="about-container">

        <div className="about-heading">
          <span className="about-label">GET TO KNOW ME</span>

          <h1>
            About <span>Me</span>
          </h1>

          <p>
            A little introduction about my background, experience
            and passion for software development.
          </p>
        </div>

        <div className="about-content">

          <div className="about-text">
            <h2>
              I'm {profile?.fullName || "Muhiyadheen Sha"}
            </h2>

            <h3>
              {profile?.professionalTitle || "Full Stack Developer"}
            </h3>

            <p>
              {profile?.about ||
                "I am a software developer passionate about building modern web applications and practical digital solutions."}
            </p>

            <p>
              My development journey includes working with PHP,
              CodeIgniter, JavaScript, React, Node.js, Express
              and relational databases. I enjoy working on both
              frontend interfaces and backend functionality.
            </p>

            <p>
              I am continuously improving my technical skills,
              exploring modern technologies and building projects
              that solve real-world problems.
            </p>

            <div className="about-details">

              <div>
                <span>Location</span>
                <strong>
                  {profile?.location || "Dubai, UAE"}
                </strong>
              </div>

              <div>
                <span>Experience</span>
                <strong>4+ Years</strong>
              </div>

              <div>
                <span>Education</span>
                <strong>Master of Computer Applications</strong>
              </div>

              <div>
                <span>Specialization</span>
                <strong>
                  {profile?.professionalTitle || "Full Stack Development"}
                </strong>
              </div>

            </div>
          </div>

          <div className="about-strengths">
            <h2>What I Do</h2>

            <div className="strengths-grid">
              {strengths.map((item, index) => (
                <div className="strength-card" key={index}>
                  <div className="strength-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
