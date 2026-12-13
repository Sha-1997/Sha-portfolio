
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Building2,
} from "lucide-react";
import api from "../../lib/api";
import "./Experience.css";

const initialForm = {
  jobTitle: "",
  company: "",
  employmentType: "Full-time",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
  sortOrder: 0,
};

function formatDate(date) {
  if (!date) return "Present";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function toDateInput(date) {
  if (!date) return "";
  return new Date(date).toISOString().split("T")[0];
}

function Experience() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

 const fetchExperiences = async () => {
  try {
    setLoading(true);

    const response = await api.get("/experience");

    console.log("Experience API response:", response.data);

    const records =
      Array.isArray(response.data)
        ? response.data
        : response.data.experiences ||
          response.data.data ||
          [];

    setExperiences(records);
  } catch (err) {
    console.error("Experience fetch error:", err);

    setError(
      err.response?.data?.message ||
      "Failed to load experience records."
    );
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchExperiences();
  }, []);

  const filteredExperiences = useMemo(() => {
    const term = search.toLowerCase();

    return experiences.filter((item) =>
      `${item.jobTitle} ${item.company} ${item.location || ""}`
        .toLowerCase()
        .includes(term)
    );
  }, [experiences, search]);

  const currentCount = experiences.filter((item) => item.current).length;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "current" && checked ? { endDate: "" } : {}),
    }));
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      jobTitle: item.jobTitle || "",
      company: item.company || "",
      employmentType: item.employmentType || "Full-time",
      location: item.location || "",
      startDate: toDateInput(item.startDate),
      endDate: toDateInput(item.endDate),
      current: item.current || false,
      description: item.description || "",
      sortOrder: item.sortOrder ?? 0,
    });
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.jobTitle.trim() || !form.company.trim() ||
        !form.startDate || !form.description.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (!form.current && form.endDate && form.endDate < form.startDate) {
      setError("End date cannot be earlier than start date.");
      return;
    }

    const payload = {
      ...form,
      jobTitle: form.jobTitle.trim(),
      company: form.company.trim(),
      description: form.description.trim(),
      employmentType: form.employmentType || null,
      location: form.location.trim() || null,
      endDate: form.current || !form.endDate ? null : form.endDate,
      sortOrder: Number(form.sortOrder) || 0,
    };

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/experience/${editingId}`, payload);
      } else {
        await api.post("/experience", payload);
      }

      setModalOpen(false);
      setForm(initialForm);
      setEditingId(null);
      await fetchExperiences();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save experience."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this experience?")) {
      return;
    }

    try {
      await api.delete(`/experience/${id}`);
      await fetchExperiences();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete experience."
      );
    }
  };

  return (
    <div className="experience-page">
      <div className="experience-header">
        <div>
          <h1>Experience</h1>
          <p>Manage your professional work history.</p>
        </div>

        <button className="experience-add-btn" onClick={openAddModal}>
          <Plus size={18} />
          Add Experience
        </button>
      </div>

      <div className="experience-stats">
        <div className="experience-stat-card">
          <div className="experience-stat-icon">
            <BriefcaseBusiness size={21} />
          </div>
          <div>
            <span>Total Experience</span>
            <h2>{experiences.length}</h2>
          </div>
        </div>

        <div className="experience-stat-card">
          <div className="experience-stat-icon">
            <Building2 size={21} />
          </div>
          <div>
            <span>Current Positions</span>
            <h2>{currentCount}</h2>
          </div>
        </div>
      </div>

      <div className="experience-toolbar">
        <div className="experience-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search job title, company or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span className="experience-count">
          {filteredExperiences.length} records
        </span>
      </div>

      {error && !modalOpen && (
        <div className="experience-error">{error}</div>
      )}

      <div className="experience-list">
        {loading ? (
          <div className="experience-empty">Loading experience...</div>
        ) : filteredExperiences.length === 0 ? (
          <div className="experience-empty">
            <BriefcaseBusiness size={35} />
            <h3>No experience found</h3>
            <p>Add your professional experience to get started.</p>
          </div>
        ) : (
          filteredExperiences.map((item) => (
            <div className="experience-card" key={item.id}>
              <div className="experience-card-main">
                <div className="experience-company-icon">
                  <BriefcaseBusiness size={22} />
                </div>

                <div className="experience-details">
                  <div className="experience-title-row">
                    <h3>{item.jobTitle}</h3>
                    {item.current && (
                      <span className="experience-current-badge">
                        Current
                      </span>
                    )}
                  </div>

                  <h4>{item.company}</h4>

                  <div className="experience-meta">
                    {item.employmentType && (
                      <span>{item.employmentType}</span>
                    )}

                    {item.location && (
                      <span>
                        <MapPin size={14} />
                        {item.location}
                      </span>
                    )}

                    <span>
                      <CalendarDays size={14} />
                      {formatDate(item.startDate)} –{" "}
                      {item.current ? "Present" : formatDate(item.endDate)}
                    </span>
                  </div>

                  <p className="experience-description">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="experience-card-actions">
                <button
                  className="experience-edit-btn"
                  onClick={() => openEditModal(item)}
                  title="Edit experience"
                >
                  <Pencil size={17} />
                </button>

                <button
                  className="experience-delete-btn"
                  onClick={() => handleDelete(item.id)}
                  title="Delete experience"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {modalOpen && (
        <div
          className="experience-modal-overlay"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="experience-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="experience-modal-header">
              <div>
                <h2>{editingId ? "Edit Experience" : "Add Experience"}</h2>
                <p>Enter your professional experience details.</p>
              </div>

              <button
                className="experience-close-btn"
                onClick={() => setModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {error && <div className="experience-error">{error}</div>}

              <div className="experience-form-grid">
                <div className="experience-field">
                  <label>Job Title *</label>
                  <input
                    name="jobTitle"
                    value={form.jobTitle}
                    onChange={handleChange}
                    placeholder="Full Stack Developer"
                    required
                  />
                </div>

                <div className="experience-field">
                  <label>Company *</label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Company name"
                    required
                  />
                </div>

                <div className="experience-field">
                  <label>Employment Type</label>
                  <select
                    name="employmentType"
                    value={form.employmentType}
                    onChange={handleChange}
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Freelance</option>
                    <option>Internship</option>
                    <option>Self-employed</option>
                  </select>
                </div>

                <div className="experience-field">
                  <label>Location</label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Dubai, UAE"
                  />
                </div>

                <div className="experience-field">
                  <label>Start Date *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="experience-field">
                  <label>End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                    disabled={form.current}
                    min={form.startDate || undefined}
                  />
                </div>

                <div className="experience-field">
                  <label>Display Order</label>
                  <input
                    type="number"
                    name="sortOrder"
                    min="0"
                    value={form.sortOrder}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <label className="experience-current-checkbox">
                <input
                  type="checkbox"
                  name="current"
                  checked={form.current}
                  onChange={handleChange}
                />
                I currently work here
              </label>

              <div className="experience-field experience-description-field">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your responsibilities, achievements and technologies used..."
                  rows="5"
                  required
                />
              </div>

              <div className="experience-modal-actions">
                <button
                  type="button"
                  className="experience-cancel-btn"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="experience-save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Experience"
                    : "Save Experience"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Experience;
