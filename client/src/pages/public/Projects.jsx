import { useEffect, useState } from "react";
import { Code2, ExternalLink } from "lucide-react";

import api from "../../lib/api";
import { card, chip, container, PageHeader, Reveal } from "../../components/public/ui";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get("/projects/public");
        const data = response.data?.projects;
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
          setLoading(false);
        }
        // No database projects yet: keep showing Loading.
      } catch (err) {
        console.error("Unable to load projects:", err);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section className={`${container} py-16 sm:py-20`}>
      <PageHeader
        label="MY RECENT WORK"
        title="Featured"
        highlight="Projects"
        description="A selection of applications and solutions I have worked on."
      />

      {loading ? (
        <p className="mt-14 text-center text-slate-400">Loading projects...</p>
      ) : (
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const technologies = Array.isArray(project.technologies)
              ? project.technologies
              : [];
            return (
              <Reveal key={project.id} delay={(index % 3) * 80}>
                <article className={`${card} flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1`}>
                  <div className="relative">
                    {project.imageUrl ? (
                      <img src={project.imageUrl} alt={project.title} className="h-44 w-full object-cover" />
                    ) : (
                      <div className="flex h-44 w-full items-center justify-center bg-[radial-gradient(420px_200px_at_20%_0%,rgba(45,212,191,0.35),transparent_60%),radial-gradient(380px_220px_at_90%_110%,rgba(34,211,238,0.28),transparent_60%),linear-gradient(135deg,#0d2138,#071224)] text-teal-200/90">
                        <Code2 size={52} />
                      </div>
                    )}
                    {project.featured && (
                      <span className="btn-glow absolute left-4 top-4 rounded-full bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-400 px-3 py-1 text-xs font-bold text-[#04211d]">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-lg font-bold leading-snug text-white">
                      {project.title}
                    </h2>
                    {project.shortDescription && (
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                        {project.shortDescription}
                      </p>
                    )}
                    {technologies.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {technologies.map((technology) => (
                          <span key={technology} className={chip}>
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}
                    {(project.githubUrl || project.liveUrl) && (
                      <div className="mt-6 flex flex-wrap gap-5 border-t border-solid border-white/[0.07] pt-5">
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 transition-colors hover:text-teal-300">
                            <Code2 size={16} />
                            Source Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 transition-colors hover:text-teal-200">
                            <ExternalLink size={16} />
                            Live Demo
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Projects;
