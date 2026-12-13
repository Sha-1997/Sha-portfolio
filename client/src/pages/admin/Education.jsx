
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  GraduationCap,
  MapPin,
  CalendarDays,
  Award,
} from "lucide-react";
import api from "../../lib/api";
import "./Education.css";

const initialForm = {
  institution: "",
  degree: "",
  fieldOfStudy: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  grade: "",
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

function Education() {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchEducation = async () => {
    try {
      setLoading(true);

      const response = await api.get("/education");
      console.log("Education API response:", response.data);

      const records = Array.isArray(response.data)
        ? response.data
        : response.data.data || response.data.education || [];

      setEducation(records);
    } catch (err) {
      console.error("Fetch education error:", err);
      setError(
        err.response?.data?.message || "Failed to load education records."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEducation();
  }, []);

  const filteredEducation = useMemo(() => {
    const term = search.toLowerCase();

    return education.filter((item) =>
      `${item.institution} ${item.degree} ${item.fieldOfStudy || ""} ${item.location || ""}`
        .toLowerCase()
        .includes(term)
    );
  }, [education, search]);

  const currentCount = education.filter((item) => item.current).length;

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
      institution: item.institution || "",
      degree: item.degree || "",
      fieldOfStudy: item.fieldOfStudy || "",
      location: item.location || "",
      startDate: toDateInput(item.startDate),
      endDate: toDateInput(item.endDate),
      current: item.current || false,
      grade: item.grade || "",
      description: item.description || "",
      sortOrder: item.sortOrder ?? 0,
    });

    setError("");
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.institution.trim() ||
      !form.degree.trim() ||
      !form.startDate
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!form.current && form.endDate && form.endDate < form.startDate) {
      setError("End date cannot be earlier than start date.");
      return;
    }

    const payload = {
      ...form,
      institution: form.institution.trim(),
      degree: form.degree.trim(),
      fieldOfStudy: form.fieldOfStudy.trim() || null,
      location: form.location.trim() || null,
      grade: form.grade.trim() || null,
      description: form.description.trim() || null,
      endDate: form.current || !form.endDate ? null : form.endDate,
      sortOrder: Number(form.sortOrder) || 0,
    };

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/education/${editingId}`, payload);
      } else {
        await api.post("/education", payload);
      }

      setModalOpen(false);
      setForm(initialForm);
      setEditingId(null);

      await fetchEducation();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save education record."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this education record?")) {
      return;
    }

    try {
      await api.delete(`/education/${id}`);
      await fetchEducation();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete education record."
      );
    }
  };

  return (
    <div className="education-page">
      <div className="education-header">
        <div>
          <h1>Education</h1>
          <p>Manage your academic qualifications and education history.</p>
        </div>

        <button className="education-add-btn" onClick={openAddModal}>
          <Plus size={18} />
          Add Education
        </button>
      </div>

      <div className="education-stats">
        <div className="education-stat-card">
          <div className="education-stat-icon">
            <GraduationCap size={22} />
          </div>
          <div>
            <span>Total Qualifications</span>
            <h2>{education.length}</h2>
          </div>
        </div>

        <div className="education-stat-card">
          <div className="education-stat-icon">
            <Award size={22} />
          </div>
          <div>
            <span>Currently Studying</span>
            <h2>{currentCount}</h2>
          </div>
        </div>
      </div>

      <div className="education-toolbar">
        <div className="education-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search institution, degree or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span className="education-count">
          {filteredEducation.length} records
        </span>
      </div>

      {error && !modalOpen && (
        <div className="education-error">{error}</div>
      )}

      <div className="education-list">
        {loading ? (
          <div className="education-empty">Loading education...</div>
        ) : filteredEducation.length === 0 ? (
          <div className="education-empty">
            <GraduationCap size={38} />
            <h3>No education records found</h3>
            <p>Add your academic qualifications to get started.</p>
          </div>
        ) : (
          filteredEducation.map((item) => (
            <div className="education-card" key={item.id}>
              <div className="education-card-main">
                <div className="education-institution-icon">
                  <GraduationCap size={23} />
                </div>

                <div className="education-details">
                  <div className="education-title-row">
                    <h3>{item.degree}</h3>

                    {item.current && (
                      <span className="education-current-badge">
                        Currently Studying
                      </span>
                    )}
                  </div>

                  <h4>{item.institution}</h4>

                  {item.fieldOfStudy && (
                    <p className="education-field-study">
                      {item.fieldOfStudy}
                    </p>
                  )}

                  <div className="education-meta">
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

                    {item.grade && (
                      <span>
                        <Award size={14} />
                        {item.grade}
                      </span>
                    )}
                  </div>

                  {item.description && (
                    <p className="education-description">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="education-card-actions">
                <button
                  className="education-edit-btn"
                  onClick={() => openEditModal(item)}
                  title="Edit education"
                >
                  <Pencil size={17} />
                </button>

                <button
                  className="education-delete-btn"
                  onClick={() => handleDelete(item.id)}
                  title="Delete education"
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
          className="education-modal-overlay"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="education-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="education-modal-header">
              <div>
                <h2>{editingId ? "Edit Education" : "Add Education"}</h2>
                <p>Enter your academic qualification details.</p>
              </div>

              <button
                className="education-close-btn"
                onClick={() => setModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {error && <div className="education-error">{error}</div>}

              <div className="education-form-grid">
                <div className="education-field">
                  <label>Institution *</label>
                  <input
                    name="institution"
                    value={form.institution}
                    onChange={handleChange}
                    placeholder="Mahatma Gandhi University"
                    required
                  />
                </div>

                <div className="education-field">
                  <label>Degree *</label>
                  <input
                    name="degree"
                    value={form.degree}
                    onChange={handleChange}
                    placeholder="Bachelor of Computer Applications"
                    required
                  />
                </div>

                <div className="education-field">
                  <label>Field of Study</label>
                  <input
                    name="fieldOfStudy"
                    value={form.fieldOfStudy}
                    onChange={handleChange}
                    placeholder="Computer Applications"
                  />
                </div>

                <div className="education-field">
                  <label>Location</label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Kerala, India"
                  />
                </div>

                <div className="education-field">
                  <label>Start Date *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="education-field">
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

                <div className="education-field">
                  <label>Grade / CGPA</label>
                  <input
                    name="grade"
                    value={form.grade}
                    onChange={handleChange}
                    placeholder="First Class / 8.5 CGPA"
                  />
                </div>

                <div className="education-field">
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

              <label className="education-current-checkbox">
                <input
                  type="checkbox"
                  name="current"
                  checked={form.current}
                  onChange={handleChange}
                />
                I am currently studying here
              </label>

              <div className="education-field education-description-field">
                <label>Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your studies, achievements or relevant coursework..."
                  rows="4"
                />
              </div>

              <div className="education-modal-actions">
                <button
                  type="button"
                  className="education-cancel-btn"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="education-save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Education"
                    : "Save Education"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Education;
