
import { useEffect, useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import api from "../../lib/api";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    api
      .get("/profile")
      .then((response) => setProfile(response.data?.data || null))
      .catch(() => setProfile(null))
      .finally(() => setProfileLoading(false));
  }, []);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await api.post("/messages", formData);

      setSuccess(
        response.data?.message || "Your message has been sent successfully."
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h1>Let's Work <strong>Together</strong></h1>
          <p>
            Have a project, opportunity, or question?
            Feel free to send me a message.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Let's talk</h2>
            <p>
              I'm always interested in discussing new projects,
              creative ideas, and opportunities.
            </p>

            <div className="contact-info-item">
              <Mail size={22} />
              <div>
                <h3>Email</h3>
                <p>{profileLoading ? "Loading..." : profile?.email || "Contact me through the form"}</p>
              </div>
            </div>

            <div className="contact-info-item">
              <MapPin size={22} />
              <div>
                <h3>Location</h3>
                <p>{profileLoading ? "Loading..." : profile?.location || "Dubai, United Arab Emirates"}</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Write your message..."
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            />

            {success && (
              <p className="contact-success">{success}</p>
            )}

            {error && (
              <p className="contact-error">{error}</p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
              <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
