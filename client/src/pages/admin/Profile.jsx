import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Link,
  Code2,
  Globe,
  FileText,
  Save,
  Image,
} from "lucide-react";
import api from "../../lib/api";
import "./Profile.css";

const initialForm = {
  fullName: "",
  professionalTitle: "",
  profileImage: "",
  about: "",
  email: "",
  phone: "",
  location: "",
  linkedinUrl: "",
  githubUrl: "",
  websiteUrl: "",
  resumeUrl: "",
};

function Profile() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const response = await api.get("/profile");
      console.log("Profile API response:", response.data);

      const profile = response.data.data;

      if (profile) {
        setForm({
          fullName: profile.fullName || "",
          professionalTitle: profile.professionalTitle || "",
          profileImage: profile.profileImage || "",
          about: profile.about || "",
          email: profile.email || "",
          phone: profile.phone || "",
          location: profile.location || "",
          linkedinUrl: profile.linkedinUrl || "",
          githubUrl: profile.githubUrl || "",
          websiteUrl: profile.websiteUrl || "",
          resumeUrl: profile.resumeUrl || "",
        });
      }
    } catch (err) {
      console.error("Fetch profile error:", err);
      setError(
        err.response?.data?.message || "Unable to load profile information."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!form.fullName.trim() || !form.professionalTitle.trim()) {
      setError("Full name and professional title are required.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put("/profile", form);

      setForm({
        ...initialForm,
        ...response.data.data,
      });

      setSuccess(response.data.message || "Profile saved successfully.");
    } catch (err) {
      console.error("Save profile error:", err);

      setError(
        err.response?.data?.message || "Unable to save profile information."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-page-header">
        <div>
          <span className="profile-eyebrow">PORTFOLIO MANAGEMENT</span>
          <h1>Profile Settings</h1>
          <p>Manage your personal and professional portfolio information.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="profile-card">
          <div className="profile-card-heading">
            <UserRound size={20} />
            <div>
              <h2>Basic Information</h2>
              <p>Your professional identity and profile image</p>
            </div>
          </div>

          <div className="profile-image-preview">
            {form.profileImage ? (
              <img
                src={form.profileImage}
                alt="Profile preview"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <UserRound size={35} />
            )}
          </div>

          <div className="profile-form-grid">
            <div className="profile-field">
              <label>Full Name *</label>
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </div>

            <div className="profile-field">
              <label>Professional Title *</label>
              <input
                name="professionalTitle"
                value={form.professionalTitle}
                onChange={handleChange}
                placeholder="Full Stack Developer"
                required
              />
            </div>

            <div className="profile-field profile-field-full">
              <label>
                <Image size={15} /> Profile Image URL
              </label>
              <input
                type="url"
                name="profileImage"
                value={form.profileImage}
                onChange={handleChange}
                placeholder="https://example.com/profile.jpg"
              />
            </div>

            <div className="profile-field profile-field-full">
              <label>About Me</label>
              <textarea
                name="about"
                value={form.about}
                onChange={handleChange}
                rows="5"
                placeholder="Write a short professional introduction..."
              />
            </div>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-card-heading">
            <Mail size={20} />
            <div>
              <h2>Contact Information</h2>
              <p>How employers and visitors can contact you</p>
            </div>
          </div>

          <div className="profile-form-grid">
            <div className="profile-field">
              <label>
                <Mail size={15} /> Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </div>

            <div className="profile-field">
              <label>
                <Phone size={15} /> Phone Number
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+971 50 000 0000"
              />
            </div>

            <div className="profile-field profile-field-full">
              <label>
                <MapPin size={15} /> Location
              </label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Dubai, United Arab Emirates"
              />
            </div>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-card-heading">
            <Globe size={20} />
            <div>
              <h2>Social Profiles</h2>
              <p>Connect your professional and developer accounts</p>
            </div>
          </div>

          <div className="profile-form-grid">
            <div className="profile-field profile-field-full">
              <label>
                <Link size={15} /> LinkedIn URL
              </label>
              <input
                type="url"
                name="linkedinUrl"
                value={form.linkedinUrl}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/your-profile"
              />
            </div>

            <div className="profile-field profile-field-full">
              <label>
                <Code2 size={15} /> GitHub URL
              </label>
              <input
                type="url"
                name="githubUrl"
                value={form.githubUrl}
                onChange={handleChange}
                placeholder="https://github.com/your-username"
              />
            </div>

            <div className="profile-field profile-field-full">
              <label>
                <Globe size={15} /> Personal Website
              </label>
              <input
                type="url"
                name="websiteUrl"
                value={form.websiteUrl}
                onChange={handleChange}
                placeholder="https://yourwebsite.com"
              />
            </div>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-card-heading">
            <FileText size={20} />
            <div>
              <h2>Resume</h2>
              <p>Provide a link to your downloadable resume PDF</p>
            </div>
          </div>

          <div className="profile-field">
            <label>Resume URL</label>
            <input
              type="url"
              name="resumeUrl"
              value={form.resumeUrl}
              onChange={handleChange}
              placeholder="https://example.com/resume.pdf"
            />
          </div>

          {form.resumeUrl && (
            <a
              href={form.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="profile-resume-preview"
            >
              <FileText size={17} />
              Preview Resume
            </a>
          )}
        </div>

        {error && <div className="profile-message profile-error">{error}</div>}

        {success && (
          <div className="profile-message profile-success">{success}</div>
        )}

        <div className="profile-save-area">
          <button type="submit" disabled={saving}>
            <Save size={17} />
            {saving ? "Saving Profile..." : "Save Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;