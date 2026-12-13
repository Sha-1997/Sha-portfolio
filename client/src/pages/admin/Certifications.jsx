import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Award,
  ExternalLink,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import api from "../../lib/api";
import "./Certifications.css";

const emptyForm = {
  name: "",
  issuingOrg: "",
  credentialId: "",
  credentialUrl: "",
  issueDate: "",
  expiryDate: "",
  noExpiry: false,
  description: "",
  sortOrder: 0,
};

function formatDate(date) {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en", {
    month: "short",
    year: "numeric",
  });
}

function toDateInput(value) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Certifications() {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCertifications();
  }, []);

  const fetchCertifications = async () => {
    try {
      setLoading(true);

      const response = await api.get("/certifications");
      console.log("Certifications API response:", response.data);

      const records = Array.isArray(response.data)
        ? response.data
        : response.data.data || response.data.certifications || [];

      setCertifications(records);
    } catch (err) {
      console.error("Fetch certifications error:", err);
      setError(
        err.response?.data?.message || "Unable to load certifications."
      );
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (certification) => {
    setEditingId(certification.id);
    setForm({
      name: certification.name || "",
      issuingOrg: certification.issuingOrg || "",
      credentialId: certification.credentialId || "",
      credentialUrl: certification.credentialUrl || "",
      issueDate: toDateInput(certification.issueDate),
      expiryDate: toDateInput(certification.expiryDate),
      noExpiry: certification.noExpiry || false,
      description: certification.description || "",
      sortOrder: certification.sortOrder ?? 0,
    });
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.issuingOrg.trim() || !form.issueDate) {
      setError("Please fill in the certification name, organization, and issue date.");
      return;
    }

    if (
      !form.noExpiry &&
      form.expiryDate &&
      form.expiryDate < form.issueDate
    ) {
      setError("Expiry date cannot be before the issue date.");
      return;
    }

    const payload = {
      ...form,
      sortOrder: Number(form.sortOrder) || 0,
      expiryDate: form.noExpiry ? null : form.expiryDate || null,
    };

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/certifications/${editingId}`, payload);
      } else {
        await api.post("/certifications", payload);
      }

      setModalOpen(false);
      setEditingId(null);
      setForm(emptyForm);

      await fetchCertifications();
    } catch (err) {
      console.error("Save certification error:", err);
      setError(
        err.response?.data?.message || "Unable to save certification."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this certification?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/certifications/${id}`);
      await fetchCertifications();
    } catch (err) {
      console.error("Delete certification error:", err);
      window.alert(
        err.response?.data?.message || "Unable to delete certification."
      );
    }
  };

  const filteredCertifications = certifications.filter((certification) => {
    const searchText = search.toLowerCase();

    return (
      certification.name?.toLowerCase().includes(searchText) ||
      certification.issuingOrg?.toLowerCase().includes(searchText) ||
      certification.credentialId?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="certifications-page">
      <div className="certifications-header">
        <div>
          <span className="certifications-eyebrow">PORTFOLIO MANAGEMENT</span>
          <h1>Certifications</h1>
          <p>Manage your professional certifications and credentials.</p>
        </div>

        <button className="cert-primary-btn" onClick={openAddModal}>
          <Plus size={18} />
          Add Certification
        </button>
      </div>

      <div className="cert-stats">
        <div className="cert-stat-card">
          <div className="cert-stat-icon">
            <Award size={21} />
          </div>
          <div>
            <span>Total Certifications</span>
            <strong>{certifications.length}</strong>
          </div>
        </div>

        <div className="cert-stat-card">
          <div className="cert-stat-icon">
            <ShieldCheck size={21} />
          </div>
          <div>
            <span>Never Expires</span>
            <strong>
              {certifications.filter((item) => item.noExpiry).length}
            </strong>
          </div>
        </div>
      </div>

      <div className="cert-content-card">
        <div className="cert-toolbar">
          <div>
            <h2>All Certifications</h2>
            <p>Your professional qualifications and achievements</p>
          </div>

          <div className="cert-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search certifications..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        {error && !modalOpen && (
          <div className="cert-error">{error}</div>
        )}

        {loading ? (
          <div className="cert-empty-state">Loading certifications...</div>
        ) : filteredCertifications.length === 0 ? (
          <div className="cert-empty-state">
            <Award size={38} />
            <h3>
              {search ? "No matching certifications" : "No certifications yet"}
            </h3>
            <p>
              {search
                ? "Try a different search term."
                : "Add your first certification to display it here."}
            </p>

            {!search && (
              <button className="cert-primary-btn" onClick={openAddModal}>
                <Plus size={17} />
                Add Certification
              </button>
            )}
          </div>
        ) : (
          <div className="cert-list">
            {filteredCertifications.map((certification) => (
              <div className="cert-item" key={certification.id}>
                <div className="cert-item-icon">
                  <Award size={23} />
                </div>

                <div className="cert-item-main">
                  <h3>{certification.name}</h3>
                  <p className="cert-organization">
                    {certification.issuingOrg}
                  </p>

                  <div className="cert-item-meta">
                    <span>
                      <CalendarDays size={14} />
                      Issued {formatDate(certification.issueDate)}
                    </span>

                    <span>
                      {certification.noExpiry
                        ? "No expiration"
                        : `Expires ${formatDate(certification.expiryDate)}`}
                    </span>

                    {certification.credentialId && (
                      <span>ID: {certification.credentialId}</span>
                    )}
                  </div>

                  {certification.description && (
                    <p className="cert-description">
                      {certification.description}
                    </p>
                  )}

                  {certification.credentialUrl && (
                    <a
                      className="cert-credential-link"
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View credential <ExternalLink size={14} />
                    </a>
                  )}
                </div>

                <div className="cert-item-actions">
                  <button
                    title="Edit certification"
                    onClick={() => openEditModal(certification)}
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    className="cert-delete-btn"
                    title="Delete certification"
                    onClick={() => handleDelete(certification.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="cert-modal-overlay" onClick={closeModal}>
          <div
            className="cert-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cert-modal-header">
              <div>
                <h2>{editingId ? "Edit Certification" : "Add Certification"}</h2>
                <p>Enter the certification details below.</p>
              </div>

              <button
                type="button"
                className="cert-close-btn"
                onClick={closeModal}
                disabled={saving}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="cert-form-grid">
                <div className="cert-form-group cert-full-width">
                  <label>Certification Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. AWS Certified Cloud Practitioner"
                    required
                  />
                </div>

                <div className="cert-form-group cert-full-width">
                  <label>Issuing Organization *</label>
                  <input
                    name="issuingOrg"
                    value={form.issuingOrg}
                    onChange={handleChange}
                    placeholder="e.g. Amazon Web Services"
                    required
                  />
                </div>

                <div className="cert-form-group">
                  <label>Credential ID</label>
                  <input
                    name="credentialId"
                    value={form.credentialId}
                    onChange={handleChange}
                    placeholder="Credential ID"
                  />
                </div>

                <div className="cert-form-group">
                  <label>Sort Order</label>
                  <input
                    type="number"
                    name="sortOrder"
                    min="0"
                    value={form.sortOrder}
                    onChange={handleChange}
                  />
                </div>

                <div className="cert-form-group">
                  <label>Issue Date *</label>
                  <input
                    type="date"
                    name="issueDate"
                    value={form.issueDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="cert-form-group">
                  <label>Expiry Date</label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={form.expiryDate}
                    onChange={handleChange}
                    disabled={form.noExpiry}
                  />
                </div>

                <div className="cert-form-group cert-full-width">
                  <label>Credential Verification URL</label>
                  <input
                    type="url"
                    name="credentialUrl"
                    value={form.credentialUrl}
                    onChange={handleChange}
                    placeholder="https://..."
                  />
                </div>

                <div className="cert-form-group cert-full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Briefly describe this certification..."
                  />
                </div>

                <label className="cert-checkbox cert-full-width">
                  <input
                    type="checkbox"
                    name="noExpiry"
                    checked={form.noExpiry}
                    onChange={handleChange}
                  />
                  This certification does not expire
                </label>
              </div>

              {error && <div className="cert-error">{error}</div>}

              <div className="cert-modal-actions">
                <button
                  type="button"
                  className="cert-cancel-btn"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="cert-primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Certification"
                      : "Save Certification"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Certifications;