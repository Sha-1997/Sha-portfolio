import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  ExternalLink,
  Code2,
  FolderKanban,
  Star,
} from "lucide-react";
import api from "../../lib/api";
import "./Projects.css";

const emptyForm = {
  title: "",
  shortDescription: "",
  description: "",
  imageUrl: "",
  liveUrl: "",
  githubUrl: "",
  technologies: "",
  featured: false,
  published: true,
  sortOrder: 0,
};

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/projects");

      // Supports either { projects: [...] } or a direct array response.
      const data = response.data;
      const projectList = Array.isArray(data)
        ? data
        : data.projects || data.data?.projects || [];

      setProjects(projectList);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load projects. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    const searchTerm = search.toLowerCase().trim();

    if (!searchTerm) return projects;

    return projects.filter((project) => {
      const technologies = Array.isArray(project.technologies)
        ? project.technologies.join(" ")
        : "";

      return (
        project.title?.toLowerCase().includes(searchTerm) ||
        project.shortDescription?.toLowerCase().includes(searchTerm) ||
        technologies.toLowerCase().includes(searchTerm)
      );
    });
  }, [projects, search]);

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (project) => {
    setEditingId(project.id);
    setForm({
      title: project.title || "",
      shortDescription: project.shortDescription || "",
      description: project.description || "",
      imageUrl: project.imageUrl || "",
      liveUrl: project.liveUrl || "",
      githubUrl: project.githubUrl || "",
      technologies: Array.isArray(project.technologies)
        ? project.technologies.join(", ")
        : "",
      featured: Boolean(project.featured),
      published: Boolean(project.published),
      sortOrder: project.sortOrder ?? 0,
    });
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeForm = () => {
    if (saving) return;
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!form.title.trim()) {
      setError("Please enter the project title.");
      return;
    }

    if (!form.shortDescription.trim()) {
      setError("Please enter a short description.");
      return;
    }

    if (!form.description.trim()) {
      setError("Please enter the project description.");
      return;
    }

    const payload = {
      ...form,
      title: form.title.trim(),
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      technologies: form.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      sortOrder: Number(form.sortOrder) || 0,
    };

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/projects/${editingId}`, payload);
        setSuccess("Project updated successfully.");
      } else {
        await api.post("/projects", payload);
        setSuccess("Project created successfully.");
      }

      await loadProjects();
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save the project. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      await api.delete(`/projects/${project.id}`);
      setProjects((current) =>
        current.filter((item) => item.id !== project.id)
      );
      setSuccess("Project deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete the project."
      );
    }
  };

  return (
    <div className="projects-page">
      <div className="projects-heading">
        <div>
          <span className="projects-eyebrow">PORTFOLIO CONTENT</span>
          <h1>Projects</h1>
          <p>Manage the projects displayed on your portfolio website.</p>
        </div>

        <button className="project-add-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Project
        </button>
      </div>

      <div className="projects-summary">
        <div className="projects-summary-icon">
          <FolderKanban size={22} />
        </div>
        <div>
          <span>Total Projects</span>
          <strong>{projects.length}</strong>
        </div>
      </div>

      {error && !showForm && (
        <div className="projects-alert error">{error}</div>
      )}

      {success && !showForm && (
        <div className="projects-alert success">{success}</div>
      )}

      <div className="projects-toolbar">
        <div className="projects-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search projects or technologies..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <span className="projects-count">
          {filteredProjects.length} project(s)
        </span>
      </div>

      <div className="projects-table-wrapper">
        {loading ? (
          <div className="projects-empty">Loading projects...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="projects-empty">
            <FolderKanban size={34} />
            <h3>No projects found</h3>
            <p>
              {search
                ? "Try a different search term."
                : "Add your first project to get started."}
            </p>
          </div>
        ) : (
          <table className="projects-table">
            <thead>
              <tr>
                <th>PROJECT</th>
                <th>TECHNOLOGIES</th>
                <th>STATUS</th>
                <th>FEATURED</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredProjects.map((project) => (
                <tr key={project.id}>
                  <td>
                    <div className="project-name-cell">
                      <div className="project-thumbnail">
                        {project.imageUrl ? (
                          <img src={project.imageUrl} alt="" />
                        ) : (
                          <FolderKanban size={20} />
                        )}
                      </div>
                      <div>
                        <strong>{project.title}</strong>
                        <span>{project.shortDescription}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="project-tech-list">
                      {(project.technologies || []).slice(0, 3).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                      {(project.technologies || []).length > 3 && (
                        <span>
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </td>

                  <td>
                    <span
                      className={`project-status ${
                        project.published ? "published" : "draft"
                      }`}
                    >
                      {project.published ? "Published" : "Draft"}
                    </span>
                  </td>

                  <td>
                    {project.featured ? (
                      <span className="project-featured">
                        <Star size={14} fill="currentColor" />
                        Featured
                      </span>
                    ) : (
                      <span className="project-not-featured">—</span>
                    )}
                  </td>

                  <td>
                    <div className="project-actions">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-action-link"
                          title="Open live project"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-action-link"
                          title="Open GitHub"
                        >
                          <Code2 size={16} />
                        </a>
                      )}

                      <button
                        className="project-action-btn edit"
                        onClick={() => openEditForm(project)}
                        title="Edit project"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="project-action-btn delete"
                        onClick={() => handleDelete(project)}
                        title="Delete project"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showForm && (
        <div className="project-modal-backdrop">
          <div className="project-modal">
            <div className="project-modal-header">
              <div>
                <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>
                <p>
                  {editingId
                    ? "Update your project information."
                    : "Enter the details of your new project."}
                </p>
              </div>

              <button
                className="project-modal-close"
                onClick={closeForm}
                disabled={saving}
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="project-form-grid">
                <label className="project-form-field full">
                  Project Title *
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Resume Builder"
                    required
                  />
                </label>

                <label className="project-form-field full">
                  Short Description *
                  <input
                    name="shortDescription"
                    value={form.shortDescription}
                    onChange={handleChange}
                    placeholder="A short summary of your project"
                    maxLength={255}
                    required
                  />
                </label>

                <label className="project-form-field full">
                  Full Description *
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe the project, its features and purpose..."
                    rows={5}
                    required
                  />
                </label>

                <label className="project-form-field full">
                  Technologies
                  <input
                    name="technologies"
                    value={form.technologies}
                    onChange={handleChange}
                    placeholder="React, Node.js, Express, MySQL"
                  />
                  <small>Separate each technology with a comma.</small>
                </label>

                <label className="project-form-field full">
                  Image URL
                  <input
                    name="imageUrl"
                    value={form.imageUrl}
                    onChange={handleChange}
                    placeholder="https://example.com/project-image.png"
                  />
                </label>

                <label className="project-form-field">
                  Live Project URL
                  <input
                    name="liveUrl"
                    value={form.liveUrl}
                    onChange={handleChange}
                    placeholder="https://..."
                  />
                </label>

                <label className="project-form-field">
                  GitHub URL
                  <input
                    name="githubUrl"
                    value={form.githubUrl}
                    onChange={handleChange}
                    placeholder="https://github.com/..."
                  />
                </label>

                <label className="project-form-field">
                  Display Order
                  <input
                    type="number"
                    name="sortOrder"
                    value={form.sortOrder}
                    onChange={handleChange}
                    min="0"
                  />
                </label>
              </div>

              <div className="project-form-options">
                <label>
                  <input
                    type="checkbox"
                    name="published"
                    checked={form.published}
                    onChange={handleChange}
                  />
                  Publish project
                </label>

                <label>
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                  />
                  Mark as featured
                </label>
              </div>

              {error && <div className="projects-alert error">{error}</div>}

              <div className="project-form-actions">
                <button
                  type="button"
                  className="project-cancel-btn"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="project-save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Project"
                      : "Save Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Projects;