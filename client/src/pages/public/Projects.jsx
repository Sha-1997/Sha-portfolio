
import { useEffect, useState } from "react";
import { ExternalLink,  Code2 } from "lucide-react";
import api from "../../lib/api";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get("/projects/public");
        const data = response.data?.projects;
        setProjects(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Unable to load projects. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section className="public-projects-section">
      <div className="public-projects-container">
        <div className="public-projects-heading">
          <span>MY RECENT WORK</span>
          <h1>Featured <strong>Projects</strong></h1>
          <p>
            A selection of applications and solutions I have worked on.
          </p>
        </div>

        {loading && <p className="projects-message">Loading projects...</p>}

        {!loading && error && (
          <p className="projects-message">{error}</p>
        )}

        {!loading && !error && projects.length === 0 && (
          <div className="projects-empty">
            <Code2 size={45} />
            <h2>Projects coming soon</h2>
            <p>
              I'm preparing my project portfolio. Please check back soon.
            </p>
          </div>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="public-projects-grid">
            {projects.map((project) => {
              const technologies = Array.isArray(project.technologies)
                ? project.technologies
                : [];

              return (
                <article className="public-project-card" key={project.id}>
                  <div className="public-project-image">
                    {project.imageUrl ? (
                      <img src={project.imageUrl} alt={project.title} />
                    ) : (
                      <div className="project-image-placeholder">
                        <Code2 size={55} />
                      </div>
                    )}

                    {project.featured && (
                      <span className="project-featured">Featured</span>
                    )}
                  </div>

                  <div className="public-project-content">
                    <h2>{project.title}</h2>

                    <p>{project.shortDescription}</p>

                    <div className="public-project-technologies">
                      {technologies.map((technology, index) => (
                        <span key={index}>{technology}</span>
                      ))}
                    </div>

                    <div className="public-project-links">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Code2 size={17} />
                          Source Code
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink size={17} />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
