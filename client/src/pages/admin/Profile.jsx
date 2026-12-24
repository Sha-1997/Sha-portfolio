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
  Upload,
  Trash2,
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

const isDataUrl = (value) =>
  typeof value === "string" && value.startsWith("data:");

// Downscale an uploaded image to max 800x800 and return a JPEG data URL,
// so it can be stored in the database without external file storage.
const resizeImageToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      const maxSize = 800;
      const scale = Math.min(1, maxSize / img.width, maxSize / img.height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);

      const context = canvas.getContext("2d");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, 0, 0, canvas.width, canvas.height);

      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not read that image file."));
    };

    img.src = objectUrl;
  });

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.readAsDataURL(file);
  });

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

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    setError("");
    setSuccess("");

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG, or WebP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Profile image must be smaller than 5MB.");
      return;
    }

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setForm((previous) => ({ ...previous, profileImage: dataUrl }));
      setSuccess("Image ready. Click Save Profile to save it.");
    } catch (err) {
      setError(err.message || "Could not read that image file.");
    }
  };

  const handleResumeUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    setError("");
    setSuccess("");

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please choose a PDF file for your resume.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Resume PDF must be smaller than 2MB.");
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setForm((previous) => ({ ...previous, resumeUrl: dataUrl }));
      setSuccess("Resume ready. Click Save Profile to save it.");
    } catch (err) {
      setError(err.message || "Could not read that file.");
    }
  };

  const clearField = (field) => {
    setForm((previous) => ({ ...previous, [field]: "" }));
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

          <div className="profile-image-row">
            <div className="profile-image-preview">
              {form.profileImage ? (
                <img
                  key={`${form.profileImage.length}-${form.profileImage.slice(0, 64)}`}
                  src={form.profileImage}
                  alt="Profile preview"
                />
              ) : (
                <UserRound size={35} />
              )}
            </div>

            <div className="profile-upload-actions">
              <label className="profile-upload-button">
                <Upload size={15} /> Upload Profile Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  hidden
                />
              </label>

              {form.profileImage && (
                <button
                  type="button"
                  className="profile-remove-button"
                  onClick={() => clearField("profileImage")}
                >
                  <Trash2 size={15} /> Remove
                </button>
              )}
            </div>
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
                value={isDataUrl(form.profileImage) ? "" : form.profileImage}
                onChange={handleChange}
                placeholder={
                  isDataUrl(form.profileImage)
                    ? "Uploaded image saved (or paste an image URL to replace it)"
                    : "https://example.com/profile.jpg"
                }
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

          <div className="profile-upload-actions profile-resume-actions">
            <label className="profile-upload-button">
              <Upload size={15} /> Upload Resume PDF
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleResumeUpload}
                hidden
              />
            </label>

            {form.resumeUrl && (
              <button
                type="button"
                className="profile-remove-button"
                onClick={() => clearField("resumeUrl")}
              >
                <Trash2 size={15} /> Remove
              </button>
            )}
          </div>

          <div className="profile-field">
            <label>Resume URL</label>
            <input
              type="url"
              name="resumeUrl"
              value={isDataUrl(form.resumeUrl) ? "" : form.resumeUrl}
              onChange={handleChange}
              placeholder={
                isDataUrl(form.resumeUrl)
                  ? "Resume uploaded (or paste a resume URL to replace it)"
                  : "https://example.com/resume.pdf"
              }
            />
          </div>

          {form.resumeUrl && (
            <a
              href={form.resumeUrl}
              target="_blank"
              rel="noreferrer"
              {...(isDataUrl(form.resumeUrl)
                ? { download: "Muhiyadheen_Sha_Resume.pdf" }
                : {})}
              className="profile-resume-preview"
            >
              <FileText size={17} />
              {isDataUrl(form.resumeUrl) ? "Resume uploaded — Preview" : "Preview Resume"}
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