import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Code2,
  Star,
  Layers,
} from "lucide-react";

import api from "../../lib/api";
import "./Skills.css";

const emptyForm = {
  name: "",
  category: "Frontend",
  level: 80,
  sortOrder: 0,
  featured: false,
};

const categories = [
  "Frontend",
  "Backend",
  "Database",
  "Programming Languages",
  "Tools & Technologies",
  "Cloud & DevOps",
  "Other",
];

function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadSkills = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/skills");

      setSkills(
        Array.isArray(response.data)
          ? response.data
          : response.data.skills || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load skills."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesSearch =
        skill.name.toLowerCase().includes(search.toLowerCase()) ||
        skill.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "All" ||
        skill.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [skills, search, categoryFilter]);

  const availableCategories = useMemo(
    () => [...new Set(skills.map((skill) => skill.category))].sort(),
    [skills]
  );

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (skill) => {
    setEditingId(skill.id);

    setForm({
      name: skill.name,
      category: skill.category,
      level: skill.level,
      sortOrder: skill.sortOrder,
      featured: skill.featured,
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
    const { name, value, checked, type } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!form.name.trim()) {
      setError("Please enter a skill name.");
      return;
    }

    if (!form.category.trim()) {
      setError("Please select a category.");
      return;
    }

    const payload = {
      ...form,
      name: form.name.trim(),
      category: form.category.trim(),
      level: Number(form.level),
      sortOrder: Number(form.sortOrder),
    };

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/skills/${editingId}`, payload);
        setSuccess("Skill updated successfully.");
      } else {
        await api.post("/skills", payload);
        setSuccess("Skill added successfully.");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);

      await loadSkills();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save skill."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (skill) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${skill.name}?`
    );

    if (!confirmed) return;

    try {
      setError("");
      await api.delete(`/skills/${skill.id}`);

      setSkills((previous) =>
        previous.filter((item) => item.id !== skill.id)
      );

      setSuccess("Skill deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete skill."
      );
    }
  };

  return (
    <div className="skills-page">
      <div className="skills-heading">
        <div>
          <span className="skills-eyebrow">PORTFOLIO CONTENT</span>
          <h1>Skills</h1>
          <p>Manage your technical skills and proficiency levels.</p>
        </div>

        <button className="skill-add-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Skill
        </button>
      </div>

      <div className="skills-stats">
        <div className="skills-stat-card">
          <div className="skills-stat-icon">
            <Code2 size={22} />
          </div>
          <div>
            <span>Total Skills</span>
            <strong>{skills.length}</strong>
          </div>
        </div>

        <div className="skills-stat-card">
          <div className="skills-stat-icon">
            <Layers size={22} />
          </div>
          <div>
            <span>Categories</span>
            <strong>{availableCategories.length}</strong>
          </div>
        </div>

        <div className="skills-stat-card">
          <div className="skills-stat-icon">
            <Star size={22} />
          </div>
          <div>
            <span>Featured Skills</span>
            <strong>
              {skills.filter((skill) => skill.featured).length}
            </strong>
          </div>
        </div>
      </div>

      {error && !showForm && (
        <div className="skills-alert error">{error}</div>
      )}

      {success && !showForm && (
        <div className="skills-alert success">{success}</div>
      )}

      <div className="skills-toolbar">
        <div className="skills-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search skills..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          <option value="All">All Categories</option>
          {availableCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="skills-empty">Loading skills...</div>
      ) : filteredSkills.length === 0 ? (
        <div className="skills-empty">
          <Code2 size={35} />
          <h3>No skills found</h3>
          <p>Add your first skill or change your search.</p>
        </div>
      ) : (
        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <div className="skill-card" key={skill.id}>
              <div className="skill-card-header">
                <div className="skill-icon">
                  <Code2 size={20} />
                </div>

                <div className="skill-card-actions">
                  <button
                    onClick={() => openEditForm(skill)}
                    title="Edit skill"
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    className="delete"
                    onClick={() => handleDelete(skill)}
                    title="Delete skill"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div className="skill-card-title">
                <h3>{skill.name}</h3>

                {skill.featured && (
                  <Star
                    size={15}
                    fill="currentColor"
                    className="skill-star"
                  />
                )}
              </div>

              <span className="skill-category">
                {skill.category}
              </span>

              <div className="skill-level-info">
                <span>Proficiency</span>
                <strong>{skill.level}%</strong>
              </div>

              <div className="skill-progress-admin">
                <div
                  className="skill-progress-fill-admin"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <span className="skill-order">
                Display order: {skill.sortOrder}
              </span>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="skill-modal-backdrop">
          <div className="skill-modal">
            <div className="skill-modal-header">
              <div>
                <h2>{editingId ? "Edit Skill" : "Add New Skill"}</h2>
                <p>Enter your technical skill information.</p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                className="skill-close-btn"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="skill-form-grid">
                <label className="skill-form-field full">
                  Skill Name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. React.js"
                    maxLength={100}
                    required
                  />
                </label>

                <label className="skill-form-field full">
                  Category *
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="skill-form-field full">
                  Proficiency Level: {form.level}%
                  <input
                    type="range"
                    name="level"
                    min="0"
                    max="100"
                    value={form.level}
                    onChange={handleChange}
                  />
                </label>

                <label className="skill-form-field full">
                  Display Order
                  <input
                    type="number"
                    name="sortOrder"
                    min="0"
                    value={form.sortOrder}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="skill-form-options">
                <label>
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                  />
                  Mark as featured skill
                </label>
              </div>

              {error && (
                <div className="skills-alert error">{error}</div>
              )}

              <div className="skill-form-actions">
                <button
                  type="button"
                  className="skill-cancel-btn"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="skill-save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Skill"
                      : "Save Skill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Skills;